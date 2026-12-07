import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { hasStudioSession } from "@/lib/sellerAuth";

export const ok = (data = {}, status = 200) =>
  NextResponse.json({ success: true, ...data }, { status });

export const fail = (message, status = 400) =>
  NextResponse.json({ success: false, message }, { status });

export class HttpError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}

export async function requireUser() {
  const { userId } = await auth();
  if (!userId) throw new HttpError("Please sign in to continue.", 401);
  return userId;
}

// Studio routes use their own sign-in (see lib/sellerAuth.js), not Clerk.
export async function requireSeller() {
  if (!(await hasStudioSession())) throw new HttpError("Please sign in to the studio.", 401);
  return "studio";
}

// Wraps a route handler so thrown errors become clean JSON responses.
export function handler(fn) {
  return async (...args) => {
    try {
      return await fn(...args);
    } catch (error) {
      if (error instanceof HttpError) return fail(error.message, error.status);
      if (error?.name === "ValidationError") return fail("Some details are missing or invalid.", 422);
      console.error(error);
      return fail("Something went wrong. Please try again.", 500);
    }
  };
}

export const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || "").trim());

export const clean = (value, max = 2000) => String(value ?? "").trim().slice(0, max);
