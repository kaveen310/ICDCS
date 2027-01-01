import { NextRequest, NextResponse } from "next/server";
import {
  createServiceClient,
  isSupabaseServerConfigured,
} from "@/lib/supabase/server";
import { sanitizeText } from "@/lib/security";
import { getAdminSessionFromRequest } from "@/lib/adminAuth";

export async function GET(request: NextRequest) {
  if (!isSupabaseServerConfigured()) {
    const localSession = getAdminSessionFromRequest(request);
    if (!localSession) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({
      applications: [],
      mode: "development-fallback",
      message: "Configure Supabase environment variables to view database records.",
    });
  }

  const authHeader = request.headers.get("authorization");
  if (!authHeader?.startsWith("Bearer ")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const token = authHeader.replace("Bearer ", "");
  const supabase = createServiceClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser(token);

  if (authError || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data: admin } = await supabase
    .from("admin_users")
    .select("id, role, is_active")
    .eq("id", user.id)
    .single();

  if (!admin || !admin.is_active) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { data, error } = await supabase
    .from("membership_applications")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ applications: data });
}

export async function PATCH(request: NextRequest) {
  if (!isSupabaseServerConfigured()) {
    return NextResponse.json(
      { error: "Database not configured." },
      { status: 503 }
    );
  }

  const authHeader = request.headers.get("authorization");
  if (!authHeader?.startsWith("Bearer ")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const token = authHeader.replace("Bearer ", "");
  const supabase = createServiceClient();
  const {
    data: { user },
  } = await supabase.auth.getUser(token);

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data: admin } = await supabase
    .from("admin_users")
    .select("id, role, is_active")
    .eq("id", user.id)
    .single();

  if (!admin || !admin.is_active) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json();
  const id = sanitizeText(body.id, 64);
  const status = sanitizeText(body.status, 30);
  const adminNotes = sanitizeText(body.adminNotes, 2000);

  if (!id || !["pending", "under_review", "approved", "rejected"].includes(status)) {
    return NextResponse.json({ error: "Invalid parameters" }, { status: 400 });
  }

  const { error } = await supabase
    .from("membership_applications")
    .update({
      status,
      admin_notes: adminNotes,
      reviewed_by: admin.id,
      reviewed_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  await supabase.from("admin_activity_logs").insert({
    admin_id: admin.id,
    action: `update_application_status:${status}`,
    target_table: "membership_applications",
    target_id: id,
    details: { status },
  });

  return NextResponse.json({ success: true });
}
