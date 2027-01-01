"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Upload, ArrowLeft, ArrowRight, AlertCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useSiteData } from "@/context/SiteDataContext";
import { PROVINCE_LIST, SRI_LANKA_PROVINCES } from "@/data/sriLankaDivisions";

const DRAFT_KEY = "icdcs_membership_draft_v1";

const FORM_LABELS = {
  en: {
    fullName: "Full Name *",
    fullNamePh: "Enter your full legal name",
    dob: "Date of Birth *",
    gender: "Gender (Optional)",
    preferNot: "Prefer not to say",
    male: "Male",
    female: "Female",
    other: "Other",
    nationality: "Nationality *",
    nic: "NIC / Passport Number (Optional)",
    nicPh: "e.g. 199512345678 or N1234567",
    phone: "Contact Number *",
    phonePh: "+94 7X XXX XXXX",
    email: "Email Address *",
    emailPh: "name@example.com",
    address: "Residential Address *",
    addressPh: "Street address, town",
    province: "Province *",
    district: "District *",
    dsDivision: "Divisional Secretariat Division *",
    dsPh: "e.g. Colombo",
    gnDivision: "Grama Niladhari Division",
    gnPh: "Optional GN division",
    postalCode: "Postal Code",
    postalPh: "e.g. 00300",
    occupation: "Occupation *",
    occupationPh: "e.g. Civil Engineer, Entrepreneur, Artisan",
    orgName: "Business / Organization Name",
    orgPh: "Optional",
    industryField: "Industry or Professional Field *",
    industryPh: "e.g. Construction, Manufacturing, Trade",
    education: "Educational Qualifications",
    educationPh: "Highest qualification or trade certification",
    skills: "Work Experience & Relevant Skills",
    skillsPh: "Briefly describe your experience and skills",
    category: "Membership Category *",
    reason: "Reason for Joining *",
    reasonPh: "How would you like to participate in ICDCS?",
    additional: "Additional Information",
    additionalPh: "Any other details you wish to share",
    uploadTitle: "Optional Supporting Documents (PDF, JPG, JPEG, PNG — Max 5MB each)",
    c1: "I confirm that all submitted information is accurate and truthful. *",
    c2: "I agree to the ICDCS Privacy Policy. *",
    c3: "I agree to the relevant ICDCS membership conditions and bylaws. *",
    c4: "I consent to ICDCS contacting me regarding this application. *",
    errStep0: "Please complete Full Name, Date of Birth, Contact Number, and a valid Email.",
    errStep1: "Please complete Residential Address and Divisional Secretariat Division.",
    errStep2: "Please complete Occupation and Industry / Professional Field.",
    errStep3: "Please explain your Reason for Joining.",
    errStep5: "Please accept all four declaration and consent checkboxes before submitting.",
  },
  si: {
    fullName: "සම්පූර්ණ නම *",
    fullNamePh: "ඔබගේ සම්පූර්ණ නම ඇතුළත් කරන්න",
    dob: "උපන් දිනය *",
    gender: "ස්ත්‍රී/පුරුෂ භාවය (විකල්ප)",
    preferNot: "සඳහන් නොකිරීමට කැමතියි",
    male: "පුරුෂ",
    female: "ස්ත්‍රී",
    other: "වෙනත්",
    nationality: "ජාතිකත්වය *",
    nic: "ජාතික හැඳුනුම්පත් / විදේශ ගමන් බලපත්‍ර අංකය",
    nicPh: "උදා: 199512345678",
    phone: "දුරකථන අංකය *",
    phonePh: "+94 7X XXX XXXX",
    email: "විද්‍යුත් තැපැල් ලිපිනය *",
    emailPh: "name@example.com",
    address: "පදිංචි ලිපිනය *",
    addressPh: "වීදි ලිපිනය, නගරය",
    province: "පළාත *",
    district: "දිස්ත්‍රික්කය *",
    dsDivision: "ප්‍රාදේශීය ලේකම් කොට්ඨාසය *",
    dsPh: "උදා: කොළඹ",
    gnDivision: "ග්‍රාම නිලධාරී වසම",
    gnPh: "විකල්ප",
    postalCode: "තැපැල් අංකය",
    postalPh: "උදා: 00300",
    occupation: "වෘත්තිය *",
    occupationPh: "උදා: ඉංජිනේරු, ව්‍යවසායක, ශිල්පී",
    orgName: "ව්‍යාපාරයේ / ආයතනයේ නම",
    orgPh: "විකල්ප",
    industryField: "කර්මාන්ත හෝ වෘත්තීය ක්ෂේත්‍රය *",
    industryPh: "උදා: ඉදිකිරීම්, නිෂ්පාදන, වෙළඳාම",
    education: "අධ්‍යාපන සුදුසුකම්",
    educationPh: "ඉහළම සුදුසුකම හෝ වෘත්තීය සහතිකය",
    skills: "සේවා පළපුරුද්ද සහ අදාළ කුසලතා",
    skillsPh: "ඔබගේ පළපුරුද්ද කෙටියෙන් සඳහන් කරන්න",
    category: "සාමාජිකත්ව වර්ගය *",
    reason: "සාමාජිකත්වය ලබා ගැනීමේ අරමුණ *",
    reasonPh: "ICDCS සමඟ සහභාගී වීමට බලාපොරොත්තු වන ආකාරය",
    additional: "අතිරේක තොරතුරු",
    additionalPh: "බෙදා ගැනීමට කැමති වෙනත් තොරතුරු",
    uploadTitle: "උපකාරක ලේඛන (PDF, JPG, JPEG, PNG — උපරිම 5MB)",
    c1: "ඉදිරිපත් කරන ලද සියලුම තොරතුරු නිවැරදි හා සත්‍ය බව මම තහවුරු කරමි. *",
    c2: "ICDCS රහස්‍යතා ප්‍රතිපත්තියට මම එකඟ වෙමි. *",
    c3: "අදාළ සාමාජිකත්ව කොන්දේසි සහ ව්‍යවස්ථාවට මම එකඟ වෙමි. *",
    c4: "මෙම අයදුම්පත සම්බන්ධයෙන් ICDCS මා සම්බන්ධ කර ගැනීමට මම එකඟ වෙමි. *",
    errStep0: "කරුණාකර සම්පූර්ණ නම, උපන් දිනය, දුරකථන අංකය සහ වලංගු විද්‍යුත් තැපෑල සම්පූර්ණ කරන්න.",
    errStep1: "කරුණාකර පදිංචි ලිපිනය සහ ප්‍රාදේශීය ලේකම් කොට්ඨාසය සම්පූර්ණ කරන්න.",
    errStep2: "කරුණාකර වෘත්තිය සහ කර්මාන්ත ක්ෂේත්‍රය සම්පූර්ණ කරන්න.",
    errStep3: "කරුණාකර සාමාජිකත්වය ලබා ගැනීමේ අරමුණ සඳහන් කරන්න.",
    errStep5: "කරුණාකර ඉදිරිපත් කිරීමට පෙර සියලුම එකඟතා කොටු තෝරන්න.",
  },
  ta: {
    fullName: "முழுப் பெயர் *",
    fullNamePh: "உங்கள் முழுப் பெயரை உள்ளிடவும்",
    dob: "பிறந்த திகதி *",
    gender: "பாலினம் (விருப்பத்திற்குரியது)",
    preferNot: "குறிப்பிட விரும்பவில்லை",
    male: "ஆண்",
    female: "பெண்",
    other: "மற்றவை",
    nationality: "தேசிய இனம் *",
    nic: "தேசிய அடையாள அட்டை / கடவுச்சீட்டு எண்",
    nicPh: "உதாரணம்: 199512345678",
    phone: "தொடர்பு எண் *",
    phonePh: "+94 7X XXX XXXX",
    email: "மின்னஞ்சல் முகவரி *",
    emailPh: "name@example.com",
    address: "வசிப்பிட முகவரி *",
    addressPh: "தெரு முகவரி, நகரம்",
    province: "மாகாணம் *",
    district: "மாவட்டம் *",
    dsDivision: "பிரதேச செயலாளர் பிரிவு *",
    dsPh: "உதாரணம்: கொழும்பு",
    gnDivision: "கிராம நிலதாரி பிரிவு",
    gnPh: "விருப்பத்திற்குரியது",
    postalCode: "அஞ்சல் குறியீடு",
    postalPh: "உதாரணம்: 00300",
    occupation: "தொழில் *",
    occupationPh: "உதாரணம்: பொறியியலாளர், தொழில்முனைவோர்",
    orgName: "நிறுவனத்தின் பெயர்",
    orgPh: "விருப்பத்திற்குரியது",
    industryField: "தொழில்துறை அல்லது தொழில்முறை துறை *",
    industryPh: "உதாரணம்: கட்டுமானம், உற்பத்தி, வணிகம்",
    education: "கல்வித் தகுதிகள்",
    educationPh: "உயர்ந்த தகுதி அல்லது சான்றிதழ்",
    skills: "பணி அனுபவம் & திறன்கள்",
    skillsPh: "உங்கள் அனுபவத்தைச் சுருக்கமாகக் குறிப்பிடவும்",
    category: "உறுப்புரிமை வகை *",
    reason: "இணைவதற்கான காரணம் *",
    reasonPh: "ICDCS இல் எவ்வாறு பங்கேற்க விரும்புகிறீர்கள்?",
    additional: "மேலதிக விவரங்கள்",
    additionalPh: "பகிர விரும்பும் பிற தகவல்கள்",
    uploadTitle: "ஆதார ஆவணங்கள் (PDF, JPG, JPEG, PNG — அதிகபட்சம் 5MB)",
    c1: "சமர்ப்பிக்கப்பட்ட அனைத்துத் தகவல்களும் உண்மையானவை மற்றும் துல்லியமானவை என்பதை உறுதிப்படுத்துகிறேன். *",
    c2: "ICDCS தனியுரிமைக் கொள்கையை நான் ஏற்றுக்கொள்கிறேன். *",
    c3: "ICDCS உறுப்புரிமை விதிமுறைகள் மற்றும் சட்டங்களுக்கு நான் உடன்படுகிறேன். *",
    c4: "இந்த விண்ணப்பம் குறித்து ICDCS என்னைத் தொடர்பு கொள்ள சம்மதிக்கிறேன். *",
    errStep0: "முழுப் பெயர், பிறந்த திகதி, தொடர்பு எண் மற்றும் செல்லுபடியாகும் மின்னஞ்சலை உள்ளிடவும்.",
    errStep1: "வசிப்பிட முகவரி மற்றும் பிரதேச செயலாளர் பிரிவை உள்ளிடவும்.",
    errStep2: "தொழில் மற்றும் தொழில்துறை துறையை உள்ளிடவும்.",
    errStep3: "இணைவதற்கான காரணத்தை உள்ளிடவும்.",
    errStep5: "சமர்ப்பிப்பதற்கு முன் அனைத்து சம்மதப் பெட்டிகளையும் தேர்வு செய்யவும்.",
  },
};

const MEMBERSHIP_CATEGORIES = [
  "Individual Applicant",
  "Entrepreneur",
  "Business / Industry Participant",
  "Construction Professional",
  "Cooperative Organization",
  "Other",
];

const INITIAL_FORM = {
  fullName: "",
  dateOfBirth: "",
  gender: "",
  nationality: "Sri Lankan",
  nicPassport: "",
  contactNumber: "",
  email: "",
  residentialAddress: "",
  province: "Western Province",
  district: "Colombo",
  dsDivision: "",
  gnDivision: "",
  postalCode: "",
  occupation: "",
  organizationName: "",
  industryField: "",
  educationalQualifications: "",
  workExperience: "",
  relevantSkills: "",
  areasOfInterest: [] as string[],
  membershipCategory: "Individual Applicant",
  reasonForJoining: "",
  additionalInfo: "",
  documentNames: [] as string[],
  consentAccuracy: false,
  consentPrivacy: false,
  consentTerms: false,
  consentContact: false,
};

export default function MembershipPage() {
  const { locale, t } = useLanguage();
  const { addLocalApplication } = useSiteData();
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [fileError, setFileError] = useState("");
  const [referenceNumber, setReferenceNumber] = useState<string | null>(null);
  const [form, setForm] = useState(INITIAL_FORM);

  const labels = FORM_LABELS[locale];
  const districts = SRI_LANKA_PROVINCES[form.province] || [];

  // Load saved draft
  useEffect(() => {
    try {
      const draft = localStorage.getItem(DRAFT_KEY);
      if (draft) {
        const parsed = JSON.parse(draft);
        setForm((prev) => ({ ...prev, ...parsed, consentAccuracy: false, consentPrivacy: false, consentTerms: false, consentContact: false }));
      }
    } catch {
      // ignore
    }
  }, []);

  // Auto-save draft
  useEffect(() => {
    if (referenceNumber) return;
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(form));
    } catch {
      // ignore
    }
  }, [form, referenceNumber]);

  const validateStep = (targetStep: number): boolean => {
    setError("");
    if (targetStep === 0) {
      if (
        !form.fullName.trim() ||
        !form.dateOfBirth ||
        !form.contactNumber.trim() ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
      ) {
        setError(labels.errStep0);
        return false;
      }
    } else if (targetStep === 1) {
      if (!form.residentialAddress.trim() || !form.dsDivision.trim()) {
        setError(labels.errStep1);
        return false;
      }
    } else if (targetStep === 2) {
      if (!form.occupation.trim() || !form.industryField.trim()) {
        setError(labels.errStep2);
        return false;
      }
    } else if (targetStep === 3) {
      if (!form.reasonForJoining.trim()) {
        setError(labels.errStep3);
        return false;
      }
    } else if (targetStep === 5) {
      if (
        !form.consentAccuracy ||
        !form.consentPrivacy ||
        !form.consentTerms ||
        !form.consentContact
      ) {
        setError(labels.errStep5);
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((s) => Math.min(5, s + 1));
      window.scrollTo({ top: 120, behavior: "smooth" });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError("");
    const allowed = new Set(["application/pdf", "image/jpeg", "image/png"]);
    const files = Array.from(e.target.files || []);
    const rejected: string[] = [];
    const accepted: string[] = [];

    for (const f of files) {
      if (!allowed.has(f.type)) {
        rejected.push(`${f.name} (unsupported type)`);
      } else if (f.size > 5 * 1024 * 1024) {
        rejected.push(`${f.name} (exceeds 5MB)`);
      } else {
        accepted.push(f.name);
      }
    }

    if (rejected.length > 0) {
      setFileError(`Skipped: ${rejected.join(", ")}`);
    }
    setForm((prev) => ({
      ...prev,
      documentNames: accepted,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(5)) return;
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/membership", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Submission failed. Please check your inputs.");
        setSubmitting(false);
        return;
      }

      if (data.mode === "development-fallback") {
        addLocalApplication({
          id: `app-${Date.now()}`,
          reference_number: data.referenceNumber,
          full_name: form.fullName,
          email: form.email,
          contact_number: form.contactNumber,
          nic_passport: form.nicPassport,
          membership_category: form.membershipCategory,
          province: form.province,
          district: form.district,
          ds_division: form.dsDivision,
          occupation: form.occupation,
          industry_field: form.industryField,
          reason_for_joining: form.reasonForJoining,
          status: "pending",
          created_at: new Date().toISOString(),
        });
      }

      localStorage.removeItem(DRAFT_KEY);
      setReferenceNumber(data.referenceNumber);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (referenceNumber) {
    return (
      <div className="max-w-2xl mx-auto py-20 px-4">
        <div className="bg-emerald-50 border border-emerald-200 rounded-3xl p-8 text-center space-y-4 shadow-md">
          <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
          <h1 className="text-2xl font-bold text-icdcs-navy">
            {t.membershipForm.successTitle}
          </h1>
          <p className="text-slate-700 leading-relaxed">
            {t.membershipForm.successMessage}
          </p>
          <div className="inline-block bg-white border border-emerald-200 rounded-xl px-6 py-3 mt-2">
            <div className="text-xs text-slate-500 uppercase font-semibold">
              {t.membershipForm.refLabel}
            </div>
            <div className="text-xl font-bold text-icdcs-navy tracking-wider mt-0.5">
              {referenceNumber}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50/85 min-h-screen pb-20">
      <section className="bg-gradient-to-br from-icdcs-navy-dark via-icdcs-navy to-icdcs-navy-light text-white py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h1 className="text-3xl sm:text-4xl font-bold">{t.membershipForm.title}</h1>
          <p className="text-slate-200 mt-2">{t.membershipForm.subtitle}</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 -mt-6">
        {/* Progress Indicator */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm mb-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {t.membershipForm.steps.map((label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => idx < step && setStep(idx)}
                className={`text-left p-2.5 rounded-xl border text-xs transition-all ${
                  idx === step
                    ? "bg-icdcs-navy text-white border-icdcs-navy font-semibold shadow-sm"
                    : idx < step
                    ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                    : "bg-slate-50 text-slate-500 border-slate-200"
                }`}
              >
                <div className="opacity-75">0{idx + 1}</div>
                <div className="truncate mt-0.5">{label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Form Card */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6"
          noValidate
        >
          {step === 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {labels.fullName}
                </label>
                <input
                  type="text"
                  placeholder={labels.fullNamePh}
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-icdcs-navy outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {labels.dob}
                </label>
                <input
                  type="date"
                  max={new Date().toISOString().split("T")[0]}
                  value={form.dateOfBirth}
                  onChange={(e) => setForm({ ...form, dateOfBirth: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-icdcs-navy outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {labels.gender}
                </label>
                <select
                  value={form.gender}
                  onChange={(e) => setForm({ ...form, gender: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-white"
                >
                  <option value="">{labels.preferNot}</option>
                  <option value="Male">{labels.male}</option>
                  <option value="Female">{labels.female}</option>
                  <option value="Other">{labels.other}</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {labels.nationality}
                </label>
                <input
                  type="text"
                  value={form.nationality}
                  onChange={(e) => setForm({ ...form, nationality: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {labels.nic}
                </label>
                <input
                  type="text"
                  placeholder={labels.nicPh}
                  value={form.nicPassport}
                  onChange={(e) => setForm({ ...form, nicPassport: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {labels.phone}
                </label>
                <input
                  type="tel"
                  placeholder={labels.phonePh}
                  value={form.contactNumber}
                  onChange={(e) => setForm({ ...form, contactNumber: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {labels.email}
                </label>
                <input
                  type="email"
                  placeholder={labels.emailPh}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300"
                />
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {labels.address}
                </label>
                <input
                  type="text"
                  placeholder={labels.addressPh}
                  value={form.residentialAddress}
                  onChange={(e) =>
                    setForm({ ...form, residentialAddress: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {labels.province}
                </label>
                <select
                  value={form.province}
                  onChange={(e) => {
                    const nextProv = e.target.value;
                    setForm({
                      ...form,
                      province: nextProv,
                      district: SRI_LANKA_PROVINCES[nextProv]?.[0] || "",
                    });
                  }}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-white"
                >
                  {PROVINCE_LIST.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {labels.district}
                </label>
                <select
                  value={form.district}
                  onChange={(e) => setForm({ ...form, district: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-white"
                >
                  {districts.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {labels.dsDivision}
                </label>
                <input
                  type="text"
                  placeholder={labels.dsPh}
                  value={form.dsDivision}
                  onChange={(e) => setForm({ ...form, dsDivision: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {labels.gnDivision}
                </label>
                <input
                  type="text"
                  placeholder={labels.gnPh}
                  value={form.gnDivision}
                  onChange={(e) => setForm({ ...form, gnDivision: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {labels.postalCode}
                </label>
                <input
                  type="text"
                  placeholder={labels.postalPh}
                  value={form.postalCode}
                  onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300"
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {labels.occupation}
                </label>
                <input
                  type="text"
                  placeholder={labels.occupationPh}
                  value={form.occupation}
                  onChange={(e) => setForm({ ...form, occupation: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {labels.orgName}
                </label>
                <input
                  type="text"
                  placeholder={labels.orgPh}
                  value={form.organizationName}
                  onChange={(e) => setForm({ ...form, organizationName: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {labels.industryField}
                </label>
                <input
                  type="text"
                  placeholder={labels.industryPh}
                  value={form.industryField}
                  onChange={(e) => setForm({ ...form, industryField: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {labels.education}
                </label>
                <input
                  type="text"
                  placeholder={labels.educationPh}
                  value={form.educationalQualifications}
                  onChange={(e) =>
                    setForm({ ...form, educationalQualifications: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {labels.skills}
                </label>
                <textarea
                  rows={3}
                  placeholder={labels.skillsPh}
                  value={form.relevantSkills}
                  onChange={(e) => setForm({ ...form, relevantSkills: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300"
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {labels.category}
                </label>
                <select
                  value={form.membershipCategory}
                  onChange={(e) =>
                    setForm({ ...form, membershipCategory: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-white"
                >
                  {MEMBERSHIP_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {labels.reason}
                </label>
                <textarea
                  rows={4}
                  placeholder={labels.reasonPh}
                  value={form.reasonForJoining}
                  onChange={(e) => setForm({ ...form, reasonForJoining: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {labels.additional}
                </label>
                <textarea
                  rows={3}
                  placeholder={labels.additionalPh}
                  value={form.additionalInfo}
                  onChange={(e) => setForm({ ...form, additionalInfo: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300"
                />
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <div className="border-2 border-dashed border-slate-300 rounded-2xl p-8 text-center">
                <Upload className="w-8 h-8 text-icdcs-navy mx-auto mb-2" />
                <p className="text-sm font-medium text-slate-700">
                  {labels.uploadTitle}
                </p>
                <input
                  type="file"
                  multiple
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleFileChange}
                  className="mt-4 text-xs sm:text-sm w-full max-w-xs mx-auto block"
                />
                {fileError && (
                  <p className="mt-3 text-xs text-red-600 font-medium">{fileError}</p>
                )}
                {form.documentNames.length > 0 && (
                  <ul className="mt-4 text-xs text-emerald-700 space-y-1">
                    {form.documentNames.map((n) => (
                      <li key={n}>Selected: {n}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-5">
              <div className="bg-slate-50 rounded-xl p-4 text-xs text-slate-600 grid grid-cols-1 sm:grid-cols-2 gap-2 border border-slate-200">
                <div><strong>Name:</strong> {form.fullName}</div>
                <div><strong>Email:</strong> {form.email}</div>
                <div><strong>Phone:</strong> {form.contactNumber}</div>
                <div><strong>District:</strong> {form.district} ({form.province})</div>
                <div><strong>Category:</strong> {form.membershipCategory}</div>
                <div><strong>Occupation:</strong> {form.occupation}</div>
              </div>

              <div className="space-y-3 text-sm text-slate-700">
                <label className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={form.consentAccuracy}
                    onChange={(e) =>
                      setForm({ ...form, consentAccuracy: e.target.checked })
                    }
                    className="mt-1"
                  />
                  <span>{labels.c1}</span>
                </label>
                <label className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={form.consentPrivacy}
                    onChange={(e) =>
                      setForm({ ...form, consentPrivacy: e.target.checked })
                    }
                    className="mt-1"
                  />
                  <span>{labels.c2}</span>
                </label>
                <label className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={form.consentTerms}
                    onChange={(e) =>
                      setForm({ ...form, consentTerms: e.target.checked })
                    }
                    className="mt-1"
                  />
                  <span>{labels.c3}</span>
                </label>
                <label className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={form.consentContact}
                    onChange={(e) =>
                      setForm({ ...form, consentContact: e.target.checked })
                    }
                    className="mt-1"
                  />
                  <span>{labels.c4}</span>
                </label>
              </div>
            </div>
          )}

          {error && (
            <div className="flex items-center gap-2 text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-slate-200">
            <button
              type="button"
              disabled={step === 0}
              onClick={() => {
                setError("");
                setStep((s) => Math.max(0, s - 1));
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-medium disabled:opacity-40"
            >
              <ArrowLeft className="w-4 h-4" />
              {t.membershipForm.prev}
            </button>

            {step < 5 ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-icdcs-navy text-white font-semibold hover:bg-icdcs-navy-light transition-colors"
              >
                {t.membershipForm.next}
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-icdcs-burgundy text-white font-semibold disabled:opacity-60 hover:bg-icdcs-burgundy-light transition-colors"
              >
                {submitting ? t.membershipForm.submitting : t.membershipForm.submit}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
