"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  Building2,
  Compass,
  Mail,
  Phone,
  ShieldCheck,
  Target,
  Users,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useSiteData } from "@/context/SiteDataContext";
import type { DirectorItem } from "@/data/siteContent";

export default function AboutPage() {
  const { locale, t } = useLanguage();
  const { settings, directors } = useSiteData();
  const [selectedDirector, setSelectedDirector] = useState<DirectorItem | null>(null);

  const activeDirectors = directors
    .filter((d) => d.active)
    .sort((a, b) => a.order - b.order);

  const boardMembers = activeDirectors.filter((d) => d.category === "board");
  const governingMembers = activeDirectors.filter((d) => d.category === "governing");

  const introTitle =
    locale === "en" ? settings.introTitle || t.intro.title : t.intro.title;
  const introDescription =
    locale === "en"
      ? settings.introDescription || t.intro.description
      : t.intro.description;
  const visionText =
    locale === "en"
      ? settings.visionText || t.visionMission.visionText
      : t.visionMission.visionText;
  const missionText =
    locale === "en"
      ? settings.missionText || t.visionMission.missionText
      : t.visionMission.missionText;

  return (
    <div className="bg-white/85">
      <section className="relative bg-gradient-to-br from-icdcs-navy-dark via-icdcs-navy to-icdcs-navy-light text-white py-16 lg:py-20 overflow-hidden">
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 80% 30%, #C99A2E 0%, transparent 45%)",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-icdcs-gold">
            {t.nav.about}
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold mt-2">{t.orgFullName}</h1>
          <p className="text-slate-200 mt-4 max-w-2xl text-lg">{t.orgTagline}</p>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-icdcs-navy">
              {introTitle}
            </h2>
            <p className="text-slate-600 leading-relaxed text-base">
              {introDescription}
            </p>
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
              {t.intro.placeholderNote}
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
            <h3 className="font-bold text-icdcs-navy flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-icdcs-green" />
              Institutional Profile
            </h3>
            <dl className="text-sm space-y-3 text-slate-600">
              <div>
                <dt className="font-semibold text-slate-800">Legal Framework</dt>
                <dd>{settings.governingAct}</dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-800">Registration Reference</dt>
                <dd>{settings.registrationNo}</dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-800">Jurisdiction / Base</dt>
                <dd>{settings.establishedYear}</dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-800">Governance Model</dt>
                <dd>Member-Owned Cooperative Society</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 rounded-2xl border border-slate-200 border-t-4 border-t-icdcs-navy bg-white icdcs-card-glow">
            <Compass className="w-7 h-7 text-icdcs-navy mb-3" />
            <h3 className="text-xl font-bold text-icdcs-navy mb-2">
              {t.visionMission.visionTitle}
            </h3>
            <p className="text-slate-600 leading-relaxed">{visionText}</p>
          </div>
          <div className="p-8 rounded-2xl border border-slate-200 border-t-4 border-t-icdcs-burgundy bg-white icdcs-card-glow">
            <Target className="w-7 h-7 text-icdcs-burgundy mb-3" />
            <h3 className="text-xl font-bold text-icdcs-navy mb-2">
              {t.visionMission.missionTitle}
            </h3>
            <p className="text-slate-600 leading-relaxed">{missionText}</p>
          </div>
        </div>

        {/* Cooperative Philosophy & Governance */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-7 rounded-2xl border border-slate-200 bg-white">
            <Users className="w-6 h-6 text-icdcs-green mb-3" />
            <h3 className="font-bold text-lg text-icdcs-navy mb-2">
              Cooperative Philosophy &amp; Core Values
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Guided by the seven ICA international cooperative principles and Sri Lankan
              cooperative traditions: voluntary &amp; open membership, democratic member control,
              member economic participation, autonomy, education &amp; training, cooperation
              among cooperatives, and concern for community.
            </p>
          </div>
          <div className="p-7 rounded-2xl border border-slate-200 bg-white">
            <Building2 className="w-6 h-6 text-icdcs-orange mb-3" />
            <h3 className="font-bold text-lg text-icdcs-navy mb-2">
              Governance &amp; Organizational Structure
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Governed by the General Assembly of members and an elected Board of Directors
              supported by sector committees for construction, industry, cooperative banking,
              and community enterprise — ensuring transparent accountability to all members.
            </p>
          </div>
        </div>

        {/* Executive Board of Directors */}
        <div className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-icdcs-burgundy">
              Executive Leadership
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-icdcs-navy mt-1">
              Board of Directors
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Click any profile card to view full biography and contact details.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {boardMembers.map((member) => (
              <button
                key={member.id}
                type="button"
                onClick={() => setSelectedDirector(member)}
                className="text-left group rounded-2xl border border-slate-200 overflow-hidden bg-white shadow-sm icdcs-card-glow hover:-translate-y-1 transition-all flex flex-col"
              >
                <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden">
                  <img
                    src={member.image}
                    alt={`${member.name} - ${member.role}`}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-icdcs-burgundy">
                    {member.role}
                  </span>
                  <div className="font-bold text-icdcs-navy mt-1 text-base">
                    {member.name}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">{member.department}</div>
                  <p className="text-xs text-slate-600 mt-3 line-clamp-2">{member.bio}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Governing Body & Sector Committees */}
        {governingMembers.length > 0 && (
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-icdcs-green">
                Committee Oversight
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-icdcs-navy mt-1">
                Governing Body &amp; Sector Directors
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {governingMembers.map((member) => (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => setSelectedDirector(member)}
                  className="text-left group rounded-2xl border border-slate-200 overflow-hidden bg-white shadow-sm icdcs-card-glow hover:-translate-y-1 transition-all flex flex-col sm:flex-row"
                >
                  <div className="sm:w-32 h-44 sm:h-auto shrink-0 bg-slate-100 overflow-hidden">
                    <img
                      src={member.image}
                      alt={`${member.name} - ${member.role}`}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5 flex-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-icdcs-green">
                      {member.role}
                    </span>
                    <div className="font-bold text-icdcs-navy mt-0.5">{member.name}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{member.department}</div>
                    <p className="text-xs text-slate-600 mt-2 line-clamp-2">{member.bio}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Director Detail Modal */}
      <AnimatePresence>
        {selectedDirector && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedDirector(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl grid grid-cols-1 sm:grid-cols-12 relative"
            >
              <button
                type="button"
                onClick={() => setSelectedDirector(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 text-slate-700 hover:bg-icdcs-burgundy hover:text-white transition-colors shadow"
                aria-label="Close profile"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="sm:col-span-5 bg-slate-100 h-64 sm:h-auto">
                <img
                  src={selectedDirector.image}
                  alt={selectedDirector.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="sm:col-span-7 p-6 sm:p-8 space-y-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-icdcs-burgundy">
                    {selectedDirector.role} • {selectedDirector.term}
                  </span>
                  <h3 className="text-2xl font-bold text-icdcs-navy mt-1">
                    {selectedDirector.name}
                  </h3>
                  <p className="text-sm font-medium text-icdcs-green">
                    {selectedDirector.department}
                  </p>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {selectedDirector.bio}
                </p>
                {selectedDirector.qualifications && (
                  <div className="flex items-start gap-2 text-xs text-slate-700 bg-slate-50 p-3 rounded-xl">
                    <Award className="w-4 h-4 text-icdcs-gold shrink-0 mt-0.5" />
                    <span>{selectedDirector.qualifications}</span>
                  </div>
                )}
                <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-600">
                  {selectedDirector.email && (
                    <div className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-icdcs-navy" />
                      <span>{selectedDirector.email}</span>
                    </div>
                  )}
                  {selectedDirector.phone && (
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-icdcs-navy" />
                      <span>{selectedDirector.phone}</span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
