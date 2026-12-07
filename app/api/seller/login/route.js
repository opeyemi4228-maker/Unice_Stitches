import { NextResponse } from "next/server";
import {
  SESSION_COOKIE,
  SESSION_MAX_AGE,
  createSessionToken,
  isStudioLoginConfigured,
  sessionCookieOptions,
  verifyCredentials,
} from "@/lib/sellerAuth";

export const dynamic = "force-dynamic";

// Simple per-IP limit on failed attempts: 5 per 15 minutes.
const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILS = 5;
const failures = globalThis.__studioLoginFailures || (globalThis.__studioLoginFailures = new Map());

const clientIp = (request) =>
  request.headers.get("x-forwarded-for")?.split(",")[0].trim() || request.headers.get("x-real-ip") || "local";

const fail = (message, status) => NextResponse.json({ success: false, message }, { status });

export async function POST(request) {
  if (!isStudioLoginConfigured()) {
    return fail("Studio sign-in isn't set up on this server yet.", 503);
  }

  const ip = clientIp(request);
  const now = Date.now();
  const record = failures.get(ip);
  if (record && now - record.first < WINDOW_MS && record.count >= MAX_FAILS) {
    return fail("Too many attempts. Please wait 15 minutes and try again.", 429);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return fail("Enter your username and password.", 400);
  }

  if (!verifyCredentials(body?.username, body?.password)) {
    const fresh = !record || now - record.first >= WINDOW_MS;
    failures.set(ip, fresh ? { first: now, count: 1 } : { ...record, count: record.count + 1 });
    return fail("That username and password don't match.", 401);
  }

  failures.delete(ip);
  const response = NextResponse.json({ success: true });
  response.cookies.set(SESSION_COOKIE, createSessionToken(), { ...sessionCookieOptions, maxAge: SESSION_MAX_AGE });
  return response;
}
