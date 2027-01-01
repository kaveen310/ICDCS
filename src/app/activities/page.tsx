"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function ActivitiesPage() {
  const { t } = useLanguage();

  return (
    <div className="bg-white">
      <section className="bg-icdcs-navy text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-icdcs-gold">
            {t.coreAreas.eyebrow}
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold mt-2">{t.nav.activities}</h1>
          <p className="text-slate-300 mt-3 max-w-2xl">{t.coreAreas.subtitle}</p>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {t.coreAreas.items.map((item) => (
            <div
              key={item.title}
              className="p-8 rounded-2xl border border-slate-200 hover:border-icdcs-navy/40 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <h2 className="text-xl font-bold text-icdcs-navy mb-3">{item.title}</h2>
                <p className="text-slate-600 leading-relaxed mb-4">{item.desc}</p>
              </div>
              <Link
                href="/membership"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-icdcs-burgundy hover:underline"
              >
                {t.nav.becomeMember}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
