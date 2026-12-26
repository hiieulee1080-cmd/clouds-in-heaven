import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "cih_admin_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

function signature(timestamp: string): string {
  const secret = process.env.CIH_ADMIN_SESSION_SECRET;
  if (!secret) throw new Error("CIH_ADMIN_SESSION_SECRET is not configured");
  return createHmac("sha256", secret).update(timestamp).digest("hex");
}

export function validCredentials(candidate: string): boolean {
  const expected = process.env.CIH_ADMIN_PASSWORD;
  if (!expected || !candidate || candidate.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(candidate), Buffer.from(expected));
}

export async function issueSession(): Promise<void> {
  const timestamp = String(Date.now());
  (await cookies()).set(COOKIE_NAME, timestamp + "." + signature(timestamp), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
}

export async function clearSession(): Promise<void> {
  (await cookies()).delete(COOKIE_NAME);
}

export async function isAdmin(): Promise<boolean> {
  try {
    const value = (await cookies()).get(COOKIE_NAME)?.value || "";
    const [timestamp, supplied] = value.split(".");
    if (!timestamp || !supplied || !process.env.CIH_ADMIN_SESSION_SECRET) return false;
    const age = Date.now() - Number(timestamp);
    if (!Number.isFinite(age) || age < 0 || age > SESSION_MAX_AGE_SECONDS * 1000) return false;
    const expected = signature(timestamp);
    if (supplied.length !== expected.length) return false;
    return timingSafeEqual(Buffer.from(supplied), Buffer.from(expected));
  } catch {
    return false;
  }
}
