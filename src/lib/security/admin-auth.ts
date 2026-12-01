import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export const ADMIN_SESSION_COOKIE = "inv_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7;

function getConfiguredPassword(): string {
  return process.env.ADMIN_PASSWORD?.trim() ?? "";
}

function getSigningSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET?.trim() ||
    getConfiguredPassword() ||
    "dev-fallback-secret"
  );
}

export function isAdminPasswordConfigured(): boolean {
  return getConfiguredPassword().length > 0;
}

export function verifyAdminPassword(candidate: string): boolean {
  const expected = getConfiguredPassword();
  if (!expected) return true;

  const a = createHash("sha256").update(candidate.trim()).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b);
}

function signTimestamp(expMs: number): string {
  return createHmac("sha256", getSigningSecret())
    .update(String(expMs))
    .digest("hex");
}

export function createAdminSessionToken(): string {
  const expMs = Date.now() + SESSION_TTL_MS;
  return `${expMs}.${signTimestamp(expMs)}`;
}

export function verifyAdminSessionToken(token?: string): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;

  const expMs = Number(parts[0]);
  if (!Number.isFinite(expMs) || expMs < Date.now()) return false;

  const expectedSig = signTimestamp(expMs);
  const actualBuf = Buffer.from(parts[1], "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (actualBuf.length !== expectedBuf.length) return false;

  return timingSafeEqual(actualBuf, expectedBuf);
}

export async function isAdminAuthorizedRequest(): Promise<boolean> {
  if (!isAdminPasswordConfigured()) return true;
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  return verifyAdminSessionToken(token);
}

export async function requireAdminApiAccess(): Promise<NextResponse | null> {
  if (await isAdminAuthorizedRequest()) {
    return null;
  }
  return NextResponse.json(
    {
      error: "Ingresa la contraseña de administración para continuar.",
      requiresAuth: true,
    },
    { status: 401 },
  );
}
