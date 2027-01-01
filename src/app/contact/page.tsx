"use client";

import React, { useState } from "react";
import { Mail, MapPin, Phone, Clock, CheckCircle2, Compass } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useSiteData } from "@/context/SiteDataContext";

const PROVINCE_MAPS: Record<string, { bbox: string; hub: string; note: string }> = {
  "Western Province": {
    bbox: "79.80%2C6.84%2C79.96%2C6.98",
    hub: "Colombo Head Coordination Hub",
    note: "Serving Colombo, Gampaha & Kalutara districts",
  },
  "Central Province": {
    bbox: "80.58%2C7.24%2C80.70%2C7.34",
    hub: "Kandy Regional Network",
    note: "Serving Kandy, Matale & Nuwara Eliya districts",
  },
  "Southern Province": {
    bbox: "80.17%2C6.01%2C80.28%2C6.09",
    hub: "Galle Regional Network",
    note: "Serving Galle, Matara & Hambantota districts",
  },
  "North Western Province": {
    bbox: "80.32%2C7.45%2C80.42%2C7.53",
    hub: "Kurunegala Regional Network",
    note: "Serving Kurunegala & Puttalam districts",
  },
  "Sabaragamuwa Province": {
    bbox: "80.35%2C6.64%2C80.45%2C6.72",
    hub: "Ratnapura Regional Network",
    note: "Serving Ratnapura & Kegalle districts",
  },
  "Uva Province": {
    bbox: "81.01%2C6.95%2C81.10%2C7.03",
    hub: "Badulla Regional Network",
    note: "Serving Badulla & Monaragala districts",
  },
  "North Central Province": {
    bbox: "80.36%2C8.28%2C80.46%2C8.36",
    hub: "Anuradhapura Regional Network",
    note: "Serving Anuradhapura & Polonnaruwa districts",
  },
  "Eastern Province": {
    bbox: "81.19%2C8.53%2C81.27%2C8.61",
    hub: "Trincomalee Regional Network",
    note: "Serving Trincomalee, Batticaloa & Ampara districts",
  },
  "Northern Province": {
    bbox: "79.98%2C9.63%2C80.07%2C9.71",
    hub: "Jaffna Regional Network",
    note: "Serving Jaffna, Kilinochchi, Mannar, Mullaitivu & Vavuniya districts",
  },
};

const PROVINCES = Object.keys(PROVINCE_MAPS);

export default function ContactPage() {
  const { t } = useLanguage();
  const { settings, addLocalMessage } = useSiteData();
  const [selectedProvince, setSelectedProvince] = useState("Western Province");
  const [form, setForm] = useState({
    name: "",
    email: "",
    contactNumber: "",
    subject: "",
    message: "",
    website: "", // honeypot
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const activeMap = PROVINCE_MAPS[selectedProvince];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Failed to send message.");
        return;
      }

      if (data.mode === "development-fallback") {
        addLocalMessage({
          id: `msg-${Date.now()}`,
          name: form.name,
          email: form.email,
          contact_number: form.contactNumber,
          subject: form.subject,
          message: form.message,
          status: "unread",
          created_at: new Date().toISOString(),
        });
      }

      setStatus("sent");
      setForm({
        name: "",
        email: "",
        contactNumber: "",
        subject: "",
        message: "",
        website: "",
      });
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
    }
  }

  return (
    <div className="bg-white/85">
      <section className="bg-gradient-to-br from-icdcs-navy-dark via-icdcs-navy to-icdcs-navy-light text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-5xl font-bold">{t.nav.contact}</h1>
          <p className="text-slate-200 mt-3 max-w-2xl">{t.orgFullName}</p>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-icdcs-navy">{t.footer.contactInfo}</h2>
          <div className="space-y-4 text-sm text-slate-600">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-icdcs-burgundy shrink-0 mt-0.5" />
              <span>{settings.contactAddress || t.footer.addressPlaceholder}</span>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-icdcs-burgundy shrink-0 mt-0.5" />
              <span>{settings.contactPhone || t.footer.phonePlaceholder}</span>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-icdcs-burgundy shrink-0 mt-0.5" />
              <span>{settings.contactEmail || t.footer.emailPlaceholder}</span>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-icdcs-burgundy shrink-0 mt-0.5" />
              <span>{settings.officeHours || t.footer.hoursPlaceholder}</span>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 shadow-sm">
            <div className="flex items-center gap-2 text-icdcs-navy font-bold text-sm">
              <Compass className="w-4 h-4 text-icdcs-gold" />
              Interactive Location Finder (Sri Lanka)
            </div>
            <select
              aria-label="Select Sri Lankan Province"
              value={selectedProvince}
              onChange={(e) => setSelectedProvince(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-icdcs-navy"
            >
              {PROVINCES.map((prov) => (
                <option key={prov} value={prov}>
                  {prov}
                </option>
              ))}
            </select>
            <div className="aspect-video w-full rounded-xl overflow-hidden border border-slate-200">
              <iframe
                key={selectedProvince}
                title={`ICDCS Map - ${selectedProvince}`}
                src={`https://www.openstreetmap.org/export/embed.html?bbox=${activeMap.bbox}&layer=mapnik`}
                className="w-full h-full border-0"
                loading="lazy"
              />
            </div>
            <div className="text-xs">
              <div className="font-bold text-icdcs-navy">{activeMap.hub}</div>
              <div className="text-slate-500">{activeMap.note}</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-icdcs-navy mb-6">{t.contactForm.title}</h2>

          {status === "sent" ? (
            <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
              <div>
                <p className="font-semibold">{t.contactForm.success}</p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="text-xs font-bold text-icdcs-navy underline mt-1"
                >
                  Send another message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Honeypot */}
              <input
                type="text"
                name="website"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    {t.contactForm.name} *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-icdcs-navy outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    {t.contactForm.email} *
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-icdcs-navy outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    {t.contactForm.phone}
                  </label>
                  <input
                    type="tel"
                    value={form.contactNumber}
                    onChange={(e) => setForm({ ...form, contactNumber: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-icdcs-navy outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    {t.contactForm.subject} *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-icdcs-navy outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {t.contactForm.message} *
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-icdcs-navy outline-none"
                />
              </div>

              {status === "error" && (
                <p className="text-sm text-red-600 font-medium">{errorMsg}</p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="px-6 py-3 rounded-xl bg-icdcs-navy hover:bg-icdcs-navy-light text-white font-semibold disabled:opacity-60 transition-colors"
              >
                {status === "sending" ? t.contactForm.sending : t.contactForm.send}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
