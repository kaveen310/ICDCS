"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Calculator,
  CheckCircle2,
  ChevronDown,
  FileCheck2,
  Handshake,
  Landmark,
  Layers,
  PiggyBank,
  ShieldCheck,
  Smartphone,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useSiteData } from "@/context/SiteDataContext";

const ACCENT_MAP = {
  navy: {
    icon: "bg-icdcs-navy/10 text-icdcs-navy",
    border: "border-t-icdcs-navy",
    badge: "bg-icdcs-navy/10 text-icdcs-navy",
  },
  green: {
    icon: "bg-icdcs-green/10 text-icdcs-green",
    border: "border-t-icdcs-green",
    badge: "bg-icdcs-green/10 text-icdcs-green",
  },
  orange: {
    icon: "bg-icdcs-orange/10 text-icdcs-orange",
    border: "border-t-icdcs-orange",
    badge: "bg-icdcs-orange/10 text-icdcs-orange",
  },
  burgundy: {
    icon: "bg-icdcs-burgundy/10 text-icdcs-burgundy",
    border: "border-t-icdcs-burgundy",
    badge: "bg-icdcs-burgundy/10 text-icdcs-burgundy",
  },
  gold: {
    icon: "bg-icdcs-gold/20 text-icdcs-navy",
    border: "border-t-icdcs-gold",
    badge: "bg-icdcs-gold/20 text-icdcs-navy",
  },
};

const CATEGORY_ICON = {
  savings: <PiggyBank className="w-6 h-6" />,
  deposits: <Layers className="w-6 h-6" />,
  loans: <TrendingUp className="w-6 h-6" />,
  funds: <Wallet className="w-6 h-6" />,
  digital: <Smartphone className="w-6 h-6" />,
};

const FAQS = [
  {
    q: "How is cooperative banking different from a commercial bank?",
    a: "Cooperative banking is member-owned and governed democratically. Surpluses are reinvested back into member services, community enterprises, or patronage dividends approved at the Annual General Meeting — rather than external shareholders.",
  },
  {
    q: "Who can access ICDCS cooperative financial facilities?",
    a: "Savings, deposit, revolving fund, and credit services are structured for approved ICDCS individual members, entrepreneurs, construction professionals, and registered community enterprises in good standing.",
  },
  {
    q: "What documents are typically required to open a member savings or credit request?",
    a: "Approved membership reference, National Identity Card / Passport, proof of address, and (for enterprise/construction credit) a brief project or livelihood proposal.",
  },
  {
    q: "Are rates and loan limits fixed on this website?",
    a: "No. Official share-capital rules, thrift terms, deposit returns, and loan limits are periodically set and published by the ICDCS Board of Directors in accordance with Sri Lankan cooperative regulations. The calculator on this page is strictly illustrative.",
  },
];

export default function BankingPage() {
  const { t } = useLanguage();
  const { bankingProducts } = useSiteData();
  const [filter, setFilter] = useState<string>("all");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Illustrative Calculator state
  const [calcMode, setCalcMode] = useState<"savings" | "loan">("savings");
  const [amount, setAmount] = useState(50000);
  const [months, setMonths] = useState(24);
  const [rate, setRate] = useState(8);

  const activeProducts = bankingProducts.filter(
    (p) => p.active && (filter === "all" || p.category === filter)
  );

  // Monthly savings compound estimate
  const monthlyRate = rate / 100 / 12;
  const savingsFuture =
    monthlyRate > 0
      ? amount * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate)
      : amount * months;
  const savingsPrincipal = amount * months;

  // Amortized loan estimate
  const loanMonthly =
    monthlyRate > 0
      ? (amount * (monthlyRate * Math.pow(1 + monthlyRate, months))) /
        (Math.pow(1 + monthlyRate, months) - 1)
      : amount / months;
  const loanTotal = loanMonthly * months;

  return (
    <div className="bg-white/85">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-icdcs-navy-dark via-icdcs-navy to-icdcs-green text-white py-16 lg:py-24 overflow-hidden">
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 30%, #C99A2E 0%, transparent 45%), radial-gradient(circle at 80% 70%, #D96B18 0%, transparent 40%)",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-icdcs-gold/40 text-xs font-bold uppercase tracking-widest text-icdcs-gold">
              <Landmark className="w-4 h-4" />
              ICDCS Cooperative Finance & Rural Banking
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold leading-tight">
              Cooperative Banking Built for Members &amp; Community Industry
            </h1>
            <p className="text-slate-200 text-base sm:text-lg leading-relaxed max-w-2xl">
              Ethical, member-owned financial inclusion connecting thrift savings, term deposits,
              construction &amp; enterprise credit, revolving mutual funds, and financial literacy
              under democratic cooperative governance.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/membership"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-icdcs-gold hover:bg-icdcs-gold-light text-icdcs-navy font-bold shadow-lg transition-all"
              >
                Open Membership Path
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#calculator"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold transition-all"
              >
                <Calculator className="w-4 h-4" />
                Savings &amp; Loan Planner
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {[
              { label: "Member-Owned", desc: "One member, one democratic vote", icon: <Users className="w-5 h-5 text-icdcs-gold" /> },
              { label: "Ethical Credit", desc: "Reinvested into local industries", icon: <Handshake className="w-5 h-5 text-emerald-300" /> },
              { label: "Thrift First", desc: "Savings-backed stability", icon: <PiggyBank className="w-5 h-5 text-orange-300" /> },
              { label: "Full Audit", desc: "Transparent AGM reporting", icon: <ShieldCheck className="w-5 h-5 text-sky-300" /> },
            ].map((stat) => (
              <div
                key={stat.label}
                className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 space-y-2"
              >
                {stat.icon}
                <div className="font-bold text-sm">{stat.label}</div>
                <div className="text-xs text-slate-200">{stat.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Catalogue */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-icdcs-burgundy">
              Financial Pillars
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-icdcs-navy mt-1">
              Cooperative Banking Services &amp; Facilities
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: "all", label: "All Services" },
              { id: "savings", label: "Savings" },
              { id: "deposits", label: "Deposits" },
              { id: "loans", label: "Loans & Credit" },
              { id: "funds", label: "Revolving Funds" },
              { id: "digital", label: "Digital & Literacy" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all ${
                  filter === tab.id
                    ? "bg-icdcs-navy text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeProducts.map((item) => {
            const accent = ACCENT_MAP[item.accent] || ACCENT_MAP.navy;
            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`p-7 rounded-2xl border border-slate-200 border-t-4 ${accent.border} bg-white icdcs-card-glow flex flex-col justify-between gap-5`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${accent.icon}`}>
                      {CATEGORY_ICON[item.category]}
                    </div>
                    <span className={`text-[11px] font-bold uppercase px-2.5 py-1 rounded-full ${accent.badge}`}>
                      {item.category}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-icdcs-navy">{item.title}</h3>
                    <p className="text-xs font-semibold text-icdcs-orange mt-0.5">{item.subtitle}</p>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                  <ul className="space-y-2 text-xs text-slate-700">
                    {item.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-icdcs-green shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-4 border-t border-slate-100 text-xs text-slate-500">
                  <span className="font-semibold text-icdcs-navy">Eligibility:</span> {item.eligibility}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* How Cooperative Banking Works */}
      <section className="py-16 bg-slate-50/90 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-icdcs-green">
              Member Journey
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-icdcs-navy mt-1">
              4 Simple Steps to Participate
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Apply for Membership", desc: "Submit the online ICDCS membership form and supporting details.", icon: <FileCheck2 className="w-6 h-6" /> },
              { step: "02", title: "Contribute Share Capital", desc: "Activate democratic membership through approved cooperative shares.", icon: <BadgeCheck className="w-6 h-6" /> },
              { step: "03", title: "Regular Thrift & Savings", desc: "Build your cooperative track record with disciplined monthly savings.", icon: <PiggyBank className="w-6 h-6" /> },
              { step: "04", title: "Access Credit & Dividends", desc: "Apply for enterprise/construction credit and share in AGM-approved surpluses.", icon: <TrendingUp className="w-6 h-6" /> },
            ].map((s) => (
              <div key={s.step} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-black text-icdcs-gold">{s.step}</span>
                  <div className="p-2 rounded-lg bg-icdcs-navy/5 text-icdcs-navy">{s.icon}</div>
                </div>
                <h3 className="font-bold text-icdcs-navy">{s.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Calculator */}
      <section id="calculator" className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-icdcs-orange">
            Interactive Planning Tool
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-icdcs-navy">
            Illustrative Savings &amp; Loan Estimator
          </h2>
          <p className="text-xs text-slate-500 max-w-xl mx-auto">
            For planning illustration only — actual cooperative interest/dividend rates and credit
            conditions are determined solely by official ICDCS Board bylaws.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-7 p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap rounded-xl bg-slate-100 p-1 gap-1 w-fit">
              <button
                type="button"
                onClick={() => {
                  setCalcMode("savings");
                  setAmount(10000);
                  setRate(8);
                  setMonths(24);
                }}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                  calcMode === "savings" ? "bg-icdcs-navy text-white shadow" : "text-slate-600"
                }`}
              >
                Monthly Savings Plan
              </button>
              <button
                type="button"
                onClick={() => {
                  setCalcMode("loan");
                  setAmount(250000);
                  setRate(12);
                  setMonths(24);
                }}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                  calcMode === "loan" ? "bg-icdcs-burgundy text-white shadow" : "text-slate-600"
                }`}
              >
                Enterprise / Tool Loan
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm font-medium mb-1">
                  <span className="text-slate-700">
                    {calcMode === "savings" ? "Monthly Deposit (LKR)" : "Loan Amount (LKR)"}
                  </span>
                  <span className="text-icdcs-navy font-bold">
                    LKR {amount.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min={calcMode === "savings" ? 1000 : 25000}
                  max={calcMode === "savings" ? 100000 : 2000000}
                  step={calcMode === "savings" ? 1000 : 25000}
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full accent-icdcs-navy"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm font-medium mb-1">
                  <span className="text-slate-700">Duration (Months)</span>
                  <span className="text-icdcs-navy font-bold">{months} months</span>
                </div>
                <input
                  type="range"
                  min={6}
                  max={60}
                  step={6}
                  value={months}
                  onChange={(e) => setMonths(Number(e.target.value))}
                  className="w-full accent-icdcs-green"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm font-medium mb-1">
                  <span className="text-slate-700">Illustrative Annual Rate (%)</span>
                  <span className="text-icdcs-navy font-bold">{rate}% p.a.</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={20}
                  step={0.5}
                  value={rate}
                  onChange={(e) => setRate(Number(e.target.value))}
                  className="w-full accent-icdcs-orange"
                />
              </div>
            </div>
          </div>

          <div className="md:col-span-5 bg-gradient-to-br from-icdcs-navy-dark to-icdcs-navy text-white p-6 sm:p-8 flex flex-col justify-center space-y-5">
            {calcMode === "savings" ? (
              <>
                <div>
                  <div className="text-xs uppercase tracking-wider text-icdcs-gold font-semibold">
                    Estimated Maturity Value
                  </div>
                  <div className="text-3xl font-bold mt-1">
                    LKR {Math.round(savingsFuture).toLocaleString()}
                  </div>
                </div>
                <div className="space-y-2 text-sm border-t border-white/15 pt-4">
                  <div className="flex justify-between text-slate-300">
                    <span>Total Contributed</span>
                    <span className="font-semibold text-white">
                      LKR {Math.round(savingsPrincipal).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-emerald-300">
                    <span>Estimated Growth</span>
                    <span className="font-semibold">
                      + LKR {Math.round(savingsFuture - savingsPrincipal).toLocaleString()}
                    </span>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div>
                  <div className="text-xs uppercase tracking-wider text-icdcs-gold font-semibold">
                    Estimated Monthly Installment
                  </div>
                  <div className="text-3xl font-bold mt-1">
                    LKR {Math.round(loanMonthly).toLocaleString()}
                  </div>
                </div>
                <div className="space-y-2 text-sm border-t border-white/15 pt-4">
                  <div className="flex justify-between text-slate-300">
                    <span>Principal Amount</span>
                    <span className="font-semibold text-white">
                      LKR {Math.round(amount).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-amber-300">
                    <span>Total Repayment</span>
                    <span className="font-semibold">
                      LKR {Math.round(loanTotal).toLocaleString()}
                    </span>
                  </div>
                </div>
              </>
            )}

            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-icdcs-gold text-icdcs-navy font-bold text-sm hover:bg-icdcs-gold-light transition-colors"
            >
              Inquire With Finance Desk
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-slate-50/90 border-t border-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-icdcs-navy text-center">
            Cooperative Banking FAQ
          </h2>
          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-semibold text-icdcs-navy text-sm"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        isOpen ? "rotate-180 text-icdcs-burgundy" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-4 text-sm text-slate-600 leading-relaxed">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-icdcs-navy to-icdcs-burgundy text-white rounded-3xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <h3 className="text-2xl font-bold">Ready to Join Cooperative Banking?</h3>
            <p className="text-slate-200 text-sm mt-1">
              Apply for ICDCS membership online or contact our administration for official programme guidelines.
            </p>
          </div>
          <Link
            href="/membership"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-icdcs-gold text-icdcs-navy font-bold shrink-0 hover:bg-icdcs-gold-light transition-colors"
          >
            {t.nav.becomeMember}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
