import { NextRequest, NextResponse } from "next/server";
import {
  getAdminSessionFromRequest,
  isLocalAdminAuthConfigured,
} from "@/lib/adminAuth";
import { isSupabaseServerConfigured } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const supabaseConfigured = isSupabaseServerConfigured();
  const localAuthConfigured = isLocalAdminAuthConfigured();

  const session = getAdminSessionFromRequest(request);
  if (session) {
    return NextResponse.json({
      authenticated: true,
      username: session.sub,
      mode: "local-auth",
      supabaseConfigured,
      localAuthConfigured,
    });
  }

  return NextResponse.json({
    authenticated: false,
    mode: supabaseConfigured
      ? "supabase"
      : localAuthConfigured
      ? "local-auth"
      : "unconfigured",
    supabaseConfigured,
    localAuthConfigured,
  });
}
