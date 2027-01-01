import { NextRequest, NextResponse } from "next/server";
import {
  checkRateLimit,
  hashIp,
  isValidEmail,
  sanitizeText,
} from "@/lib/security";
import {
  createServiceClient,
  isSupabaseServerConfigured,
} from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get("x-forwarded-for") || "unknown";
    const ipHash = hashIp(ip);
    const rate = checkRateLimit(`contact:${ipHash}`, 15, 60000);

    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Honeypot spam check
    if (body.website && String(body.website).trim() !== "") {
      return NextResponse.json({ success: true }, { status: 200 });
    }

    const name = sanitizeText(body.name, 150);
    const email = sanitizeText(body.email, 150);
    const contactNumber = sanitizeText(body.contactNumber, 30);
    const subject = sanitizeText(body.subject, 200);
    const message = sanitizeText(body.message, 3000);

    if (!name || !email || !isValidEmail(email) || !subject || !message) {
      return NextResponse.json(
        { error: "Please fill in all required fields with a valid email." },
        { status: 400 }
      );
    }

    if (isSupabaseServerConfigured()) {
      const supabase = createServiceClient();
      const { error } = await supabase.from("contact_messages").insert({
        name,
        email,
        contact_number: contactNumber || null,
        subject,
        message,
        ip_hash: ipHash,
      });

      if (error) {
        console.error("Supabase contact insert error:", error);
        return NextResponse.json(
          { error: "Failed to send message." },
          { status: 500 }
        );
      }
    }

    return NextResponse.json(
      {
        success: true,
        mode: isSupabaseServerConfigured() ? "database" : "development-fallback",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
