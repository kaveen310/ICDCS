import crypto from "crypto";
import { NextRequest } from "next/server";

export const ADMIN_COOKIE_NAME = "icdcs_admin_session";
const SESSION_DURATION_MS = 8 * 60 * 60 * 1000; // 8 hours

// Ephemeral fallback secret stored on globalThis so dev route bundles share it if ADMIN_SESSION_SECRET is unset
const globalForAuth = globalThis as typeof globalThis & {
  __icdcsAdminSecret?: string;
};

function getSessionSecret(): string {
  if (process.env.ADMIN_SESSION_SECRET) {
    return process.env.ADMIN_SESSION_SECRET;
  }
  if (!globalForAuth.__icdcsAdminSecret) {
    globalForAuth.__icdcsAdminSecret = crypto.randomBytes(32).toString("hex");
  }
  return globalForAuth.__icdcsAdminSecret;
}

export function isLocalAdminAuthConfigured(): boolean {
  return Boolean(
    process.env.ADMIN_USERNAME &&
      (process.env.ADMIN_PASSWORD_HASH || process.env.ADMIN_PASSWORD)
  );
}

/**
 * Generates a salted scrypt hash in the format: scrypt:<saltHex>:<hashHex>
 */
export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `scrypt:${salt}:${derived}`;
}

function timingSafeStringEqual(a: string, b: string): boolean {
  const aBuf = Buffer.from(a);
  const bBuf = Buffer.from(b);
  if (aBuf.length !== bBuf.length) {
    // Perform dummy comparison to keep timing uniform
    crypto.timingSafeEqual(aBuf, aBuf);
    return false;
  }
  return crypto.timingSafeEqual(aBuf, bBuf);
}

export function verifyAdminCredentials(username: string, password: string): boolean {
  const expectedUser = process.env.ADMIN_USERNAME;
  if (!expectedUser || !username || !password) return false;

  const userOk = timingSafeStringEqual(username.trim(), expectedUser.trim());

  const storedHash = process.env.ADMIN_PASSWORD_HASH;
  let passOk = false;

  if (storedHash && storedHash.startsWith("scrypt:")) {
    const parts = storedHash.split(":");
    if (parts.length === 3) {
      const [, salt, hashHex] = parts;
      if (salt && hashHex) {
        const derived = crypto.scryptSync(password, salt, 64).toString("hex");
        passOk = timingSafeStringEqual(derived, hashHex);
      }
    }
  } else if (process.env.ADMIN_PASSWORD) {
    passOk = timingSafeStringEqual(password, process.env.ADMIN_PASSWORD);
  }

  return userOk && passOk;
}

interface SessionPayload {
  sub: string;
  role: "super_admin";
  exp: number;
}

export function createAdminSessionToken(username: string): string {
  const payload: SessionPayload = {
    sub: username,
    role: "super_admin",
    exp: Date.now() + SESSION_DURATION_MS,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifyAdminSessionToken(token: string | undefined): SessionPayload | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;

  const expectedSig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(encoded)
    .digest("base64url");

  if (!timingSafeStringEqual(sig, expectedSig)) return null;

  try {
    const payload = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as SessionPayload;
    if (!payload.sub || !payload.exp || Date.now() > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}

export function getAdminSessionFromRequest(request: NextRequest): SessionPayload | null {
  const cookie = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminSessionToken(cookie);
}

export const SESSION_MAX_AGE_SECONDS = Math.floor(SESSION_DURATION_MS / 1000);
