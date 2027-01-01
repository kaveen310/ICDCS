"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { NetworkDiagram } from "@/components/NetworkDiagram";

export default function NetworkPage() {
  const { t } = useLanguage();

  return (
    <div className="bg-white">
      <section className="bg-icdcs-navy text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-icdcs-gold">
            {t.network.eyebrow}
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold mt-2">{t.nav.network}</h1>
          <p className="text-slate-300 mt-3 max-w-2xl">{t.network.subtitle}</p>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <NetworkDiagram />

        <div className="bg-icdcs-navy/5 border border-icdcs-navy/10 rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-xl font-bold text-icdcs-navy">
              {t.membershipPromo.title}
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              {t.membershipPromo.description}
            </p>
          </div>
          <Link
            href="/membership"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-icdcs-burgundy text-white font-semibold shrink-0"
          >
            {t.membershipPromo.cta}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
