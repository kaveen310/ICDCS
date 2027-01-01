import { NextRequest, NextResponse } from "next/server";
import {
  checkRateLimit,
  generateApplicationReference,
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
    const rate = checkRateLimit(`membership:${hashIp(ip)}`, 10, 60000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Required fields validation
    const fullName = sanitizeText(body.fullName, 200);
    const dateOfBirth = sanitizeText(body.dateOfBirth, 20);
    const nationality = sanitizeText(body.nationality || "Sri Lankan", 100);
    const contactNumber = sanitizeText(body.contactNumber, 30);
    const email = sanitizeText(body.email, 150);
    const residentialAddress = sanitizeText(body.residentialAddress, 500);
    const province = sanitizeText(body.province, 100);
    const district = sanitizeText(body.district, 100);
    const dsDivision = sanitizeText(body.dsDivision, 150);
    const occupation = sanitizeText(body.occupation, 150);
    const industryField = sanitizeText(body.industryField, 150);
    const membershipCategory = sanitizeText(body.membershipCategory, 100);
    const reasonForJoining = sanitizeText(body.reasonForJoining, 2000);

    if (
      !fullName ||
      !dateOfBirth ||
      !/^\d{4}-\d{2}-\d{2}$/.test(dateOfBirth) ||
      !contactNumber ||
      !email ||
      !isValidEmail(email) ||
      !residentialAddress ||
      !province ||
      !district ||
      !dsDivision ||
      !occupation ||
      !industryField ||
      !membershipCategory ||
      !reasonForJoining
    ) {
      return NextResponse.json(
        { error: "Please complete all required fields with valid information." },
        { status: 400 }
      );
    }

    if (
      !body.consentAccuracy ||
      !body.consentPrivacy ||
      !body.consentTerms ||
      !body.consentContact
    ) {
      return NextResponse.json(
        { error: "All declaration and consent checkboxes must be accepted." },
        { status: 400 }
      );
    }

    const referenceNumber = generateApplicationReference();

    const record = {
      reference_number: referenceNumber,
      status: "pending",
      full_name: fullName,
      date_of_birth: dateOfBirth,
      gender: sanitizeText(body.gender, 50) || null,
      nationality,
      nic_passport: sanitizeText(body.nicPassport, 50) || null,
      contact_number: contactNumber,
      email,
      residential_address: residentialAddress,
      province,
      district,
      ds_division: dsDivision,
      gn_division: sanitizeText(body.gnDivision, 150) || null,
      postal_code: sanitizeText(body.postalCode, 20) || null,
      occupation,
      organization_name: sanitizeText(body.organizationName, 200) || null,
      industry_field: industryField,
      educational_qualifications:
        sanitizeText(body.educationalQualifications, 500) || null,
      work_experience: sanitizeText(body.workExperience, 1000) || null,
      relevant_skills: sanitizeText(body.relevantSkills, 1000) || null,
      areas_of_interest: Array.isArray(body.areasOfInterest)
        ? body.areasOfInterest.map((item: unknown) => sanitizeText(item, 100))
        : [],
      membership_category: membershipCategory,
      reason_for_joining: reasonForJoining,
      additional_info: sanitizeText(body.additionalInfo, 2000) || null,
      document_paths: Array.isArray(body.documentNames)
        ? body.documentNames.map((n: unknown) => sanitizeText(n, 255))
        : [],
      consent_accuracy: true,
      consent_privacy: true,
      consent_terms: true,
      consent_contact: true,
    };

    if (isSupabaseServerConfigured()) {
      const supabase = createServiceClient();
      const { error } = await supabase
        .from("membership_applications")
        .insert(record);

      if (error) {
        console.error("Supabase membership insert error:", error);
        return NextResponse.json(
          { error: "Failed to store application. Please try again." },
          { status: 500 }
        );
      }
    }

    return NextResponse.json(
      {
        success: true,
        referenceNumber,
        mode: isSupabaseServerConfigured() ? "database" : "development-fallback",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Membership API error:", err);
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
