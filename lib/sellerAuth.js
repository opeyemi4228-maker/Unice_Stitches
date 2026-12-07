import "server-only";
import { createHmac, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

// Studio (seller) sign-in, independent of Clerk.
// Configure with SELLER_USERNAME, SELLER_PASSWORD_HASH and SELLER_SESSION_SECRET.
// Generate them with: npm run seller:password

export const SESSION_COOKIE = "us_studio";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

const config = () => ({
  username: (process.env.SELLER_USERNAME || "").trim().toLowerCase(),
  passwordHash: (process.env.SELLER_PASSWORD_HASH || "").trim(),
  secret: (process.env.SELLER_SESSION_SECRET || "").trim(),
});

export const isStudioLoginConfigured = () => {
  const { username, passwordHash, secret } = config();
  return Boolean(username && passwordHash.startsWith("scrypt:") && secret.length >= 32);
};

const safeEqual = (a, b) => {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
};

function passwordMatches(password, stored) {
  const [scheme, salt, hash] = stored.split(":");
  if (scheme !== "scrypt" || !salt || !hash) return false;
  const expected = Buffer.from(hash, "base64url");
  const actual = scryptSync(String(password), salt, expected.length);
  return timingSafeEqual(actual, expected);
}

export function verifyCredentials(username, password) {
  if (!isStudioLoginConfigured()) return false;
  const cfg = config();
  // Always run the hash so a wrong username takes as long as a wrong password.
  const passwordOk = passwordMatches(password, cfg.passwordHash);
  const usernameOk = safeEqual(String(username || "").trim().toLowerCase(), cfg.username);
  return passwordOk && usernameOk;
}

const sign = (payload, secret) => createHmac("sha256", secret).update(payload).digest("base64url");

export function createSessionToken() {
  const { secret, passwordHash } = config();
  // Including part of the password hash means changing the password signs everyone out.
  const payload = Buffer.from(
    JSON.stringify({ exp: Date.now() + SESSION_MAX_AGE * 1000, v: passwordHash.slice(-12) })
  ).toString("base64url");
  return `${payload}.${sign(payload, secret)}`;
}

export function isValidSessionToken(token) {
  if (!token || !isStudioLoginConfigured()) return false;
  const { secret, passwordHash } = config();
  const [payload, signature] = String(token).split(".");
  if (!payload || !signature || !safeEqual(signature, sign(payload, secret))) return false;
  try {
    const { exp, v } = JSON.parse(Buffer.from(payload, "base64url").toString());
    return typeof exp === "number" && exp > Date.now() && v === passwordHash.slice(-12);
  } catch {
    return false;
  }
}

export async function hasStudioSession() {
  const store = await cookies();
  return isValidSessionToken(store.get(SESSION_COOKIE)?.value);
}

export const sessionCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
};
