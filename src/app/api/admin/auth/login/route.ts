import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit, hashIp, sanitizeText } from "@/lib/security";
import {
  ADMIN_COOKIE_NAME,
  createAdminSessionToken,
  isLocalAdminAuthConfigured,
  SESSION_MAX_AGE_SECONDS,
  verifyAdminCredentials,
} from "@/lib/adminAuth";

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get("x-forwarded-for") || "local";
    // Strict brute-force protection: max 5 attempts per minute per IP
    const rate = checkRateLimit(`admin-login:${hashIp(ip)}`, 5, 60000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many login attempts. Please wait 1 minute and try again." },
        { status: 429 }
      );
    }

    if (!isLocalAdminAuthConfigured()) {
      return NextResponse.json(
        {
          error:
            "Admin credentials are not configured yet. Set ADMIN_USERNAME and ADMIN_PASSWORD_HASH in .env.local (run: node scripts/hash-admin-password.mjs \"YourPassword\").",
        },
        { status: 503 }
      );
    }

    const body = await request.json();
    const username = sanitizeText(body.username, 120);
    const password = typeof body.password === "string" ? body.password.slice(0, 200) : "";

    if (!username || !password) {
      return NextResponse.json(
        { error: "Please enter both username and password." },
        { status: 400 }
      );
    }

    if (!verifyAdminCredentials(username, password)) {
      return NextResponse.json(
        { error: "Invalid username or password." },
        { status: 401 }
      );
    }

    const token = createAdminSessionToken(username);
    const response = NextResponse.json({
      success: true,
      username,
    });

    const isHttps =
      request.headers.get("x-forwarded-proto") === "https" ||
      request.nextUrl.protocol === "https:";

    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: isHttps,
      path: "/",
      maxAge: SESSION_MAX_AGE_SECONDS,
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: "Invalid login request." },
      { status: 400 }
    );
  }
}
