"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Compass,
  Factory,
  HardHat,
  Landmark,
  Layers,
  Lightbulb,
  Network,
  ShieldCheck,
  Sprout,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useSiteData } from "@/context/SiteDataContext";
import { NetworkDiagram } from "@/components/NetworkDiagram";
import {
  HeroIllustration,
  CooperativeCartoonIllustration,
} from "@/components/ui/Illustrations";

const coreIcons = [
  <Factory key="0" className="w-6 h-6" />,
  <HardHat key="1" className="w-6 h-6" />,
  <Lightbulb key="2" className="w-6 h-6" />,
  <Building2 key="3" className="w-6 h-6" />,
  <TrendingUp key="4" className="w-6 h-6" />,
  <Users key="5" className="w-6 h-6" />,
  <Network key="6" className="w-6 h-6" />,
  <Sprout key="7" className="w-6 h-6" />,
];

const coreAccentStyles = [
  "bg-icdcs-navy/10 text-icdcs-navy group-hover:bg-icdcs-navy group-hover:text-white",
  "bg-icdcs-burgundy/10 text-icdcs-burgundy group-hover:bg-icdcs-burgundy group-hover:text-white",
  "bg-icdcs-orange/10 text-icdcs-orange group-hover:bg-icdcs-orange group-hover:text-white",
  "bg-icdcs-green/10 text-icdcs-green group-hover:bg-icdcs-green group-hover:text-white",
  "bg-icdcs-gold/15 text-icdcs-navy group-hover:bg-icdcs-gold group-hover:text-icdcs-navy",
  "bg-icdcs-navy/10 text-icdcs-navy group-hover:bg-icdcs-navy group-hover:text-white",
  "bg-icdcs-green/10 text-icdcs-green group-hover:bg-icdcs-green group-hover:text-white",
  "bg-icdcs-burgundy/10 text-icdcs-burgundy group-hover:bg-icdcs-burgundy group-hover:text-white",
];

export default function HomePage() {
  const { locale, t } = useLanguage();
  const { settings, projects, news } = useSiteData();

  const heroBadge = locale === "en" ? settings.heroBadge || t.hero.badge : t.hero.badge;
  const heroHeadline =
    locale === "en" ? settings.heroHeadline || t.hero.headline : t.hero.headline;
  const heroSubtitle =
    locale === "en" ? settings.heroSubtitle || t.hero.subtitle : t.hero.subtitle;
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

  const publishedProjects = projects.filter((p) => p.published).slice(0, 3);
  const publishedNews = news.filter((n) => n.published).slice(0, 4);

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-icdcs-navy-dark via-icdcs-navy to-icdcs-navy-light text-white py-16 lg:py-24 overflow-hidden">
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 15% 25%, #C99A2E 0%, transparent 40%), radial-gradient(circle at 85% 75%, #1E6B45 0%, transparent 45%), radial-gradient(circle at 50% 10%, #7A1C24 0%, transparent 35%)",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-icdcs-gold/40 text-icdcs-gold text-xs font-semibold tracking-wide uppercase">
              <ShieldCheck className="w-4 h-4" />
              {heroBadge}
            </span>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.18] tracking-tight text-white">
              {heroHeadline}
            </h1>

            <p className="text-sm sm:text-lg lg:text-xl text-slate-200 leading-relaxed max-w-2xl">
              {heroSubtitle}
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
              <Link
                href="/membership"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-icdcs-burgundy to-icdcs-orange hover:brightness-110 text-white text-sm sm:text-base font-semibold shadow-[0_0_20px_rgba(217,107,24,0.35)] hover:-translate-y-0.5 transition-all"
              >
                {t.hero.primaryCta}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/banking"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white text-sm sm:text-base font-semibold transition-all"
              >
                <Landmark className="w-4 h-4 text-icdcs-gold" />
                {t.nav.banking}
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 flex flex-col items-center gap-5"
          >
            <div className="relative p-2 rounded-full bg-gradient-to-tr from-icdcs-gold via-icdcs-orange to-icdcs-green shadow-[0_0_36px_rgba(201,154,46,0.45)] hover:scale-105 transition-transform duration-300">
              <img
                src="/images/icdcs-logo.jpg"
                alt="ICDCS Official Logo"
                className="w-32 h-32 sm:w-40 sm:h-40 lg:w-44 lg:h-44 object-contain rounded-full bg-white p-1"
              />
            </div>
            <div className="hidden sm:block w-full max-w-sm lg:max-w-md">
              <HeroIllustration />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Introduction to ICDCS */}
      <section className="py-16 lg:py-20 bg-gradient-to-b from-white via-amber-50/35 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-4"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-icdcs-burgundy">
              {t.intro.eyebrow}
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-icdcs-navy">
              {introTitle}
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              {introDescription}
            </p>
            <p className="text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-2.5 inline-block">
              {t.intro.placeholderNote}
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-icdcs-navy hover:text-icdcs-burgundy"
              >
                {t.hero.secondaryCta}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
          <div className="lg:col-span-5">
            <CooperativeCartoonIllustration />
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-icdcs-green">
              {t.visionMission.eyebrow}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-icdcs-navy mt-1">
              {t.visionMission.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              whileHover={{ y: -4 }}
              className="bg-white p-8 rounded-2xl border border-slate-200 border-t-4 border-t-icdcs-navy icdcs-card-glow"
            >
              <div className="w-12 h-12 rounded-xl bg-icdcs-navy/10 text-icdcs-navy flex items-center justify-center mb-5">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-icdcs-navy mb-3">
                {t.visionMission.visionTitle}
              </h3>
              <p className="text-slate-600 leading-relaxed">{visionText}</p>
            </motion.div>

            <motion.div
              whileHover={{ y: -4 }}
              className="bg-white p-8 rounded-2xl border border-slate-200 border-t-4 border-t-icdcs-burgundy icdcs-card-glow"
            >
              <div className="w-12 h-12 rounded-xl bg-icdcs-burgundy/10 text-icdcs-burgundy flex items-center justify-center mb-5">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-icdcs-navy mb-3">
                {t.visionMission.missionTitle}
              </h3>
              <p className="text-slate-600 leading-relaxed">{missionText}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Areas */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-icdcs-orange">
              {t.coreAreas.eyebrow}
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-icdcs-navy mt-1">
              {t.coreAreas.title}
            </h2>
            <p className="text-slate-600 mt-3 text-sm sm:text-base">
              {t.coreAreas.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.coreAreas.items.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.04 }}
                whileHover={{ y: -4 }}
                className="p-6 rounded-2xl border border-slate-200 bg-white hover:border-icdcs-navy/30 icdcs-card-glow group"
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors ${
                    coreAccentStyles[idx % coreAccentStyles.length]
                  }`}
                >
                  {coreIcons[idx] || <Layers className="w-6 h-6" />}
                </div>
                <h3 className="font-bold text-icdcs-navy text-base mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Cooperative Network */}
      <section className="py-16 lg:py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-icdcs-green">
                {t.network.eyebrow}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-icdcs-navy mt-1">
                {t.network.title}
              </h2>
              <p className="text-slate-600 mt-2">{t.network.subtitle}</p>
            </div>
            <Link
              href="/network"
              className="inline-flex items-center gap-2 text-sm font-semibold text-icdcs-navy hover:text-icdcs-burgundy shrink-0"
            >
              {t.network.cta}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <NetworkDiagram />
        </div>
      </section>

      {/* Membership Promotion */}
      <section className="relative py-16 bg-gradient-to-r from-icdcs-navy-dark via-icdcs-navy to-icdcs-navy-light text-white overflow-hidden">
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 90% 20%, #C99A2E 0%, transparent 45%), radial-gradient(circle at 10% 80%, #1E6B45 0%, transparent 45%)",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-icdcs-gold">
              {t.membershipPromo.eyebrow}
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold">
              {t.membershipPromo.title}
            </h2>
            <p className="text-slate-200 text-base">
              {t.membershipPromo.description}
            </p>
          </div>
          <Link
            href="/membership"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-icdcs-gold hover:bg-icdcs-gold-light text-icdcs-navy font-bold shadow-[0_0_25px_rgba(201,154,46,0.4)] hover:-translate-y-0.5 transition-all shrink-0"
          >
            {t.membershipPromo.cta}
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-icdcs-burgundy">
                {t.featuredProjects.eyebrow}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-icdcs-navy mt-1">
                {t.featuredProjects.title}
              </h2>
              <p className="text-slate-600 text-sm mt-1">
                {t.featuredProjects.subtitle}
              </p>
            </div>
            <Link
              href="/projects"
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-icdcs-navy hover:text-icdcs-burgundy"
            >
              {t.featuredProjects.viewAll}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {publishedProjects.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.slug}`}
                className="group overflow-hidden rounded-2xl border border-slate-200 hover:border-icdcs-navy/40 icdcs-card-glow hover:-translate-y-1 transition-all bg-white flex flex-col"
              >
                <div className="h-48 w-full overflow-hidden bg-slate-100">
                  <img
                    src={project.image}
                    alt={project.title[locale]}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center justify-between text-xs font-semibold mb-3">
                    <span className="px-2.5 py-1 rounded-full bg-icdcs-navy/5 text-icdcs-navy">
                      {project.category}
                    </span>
                    <span className="uppercase text-icdcs-orange">{project.status}</span>
                  </div>
                  <h3 className="font-bold text-lg text-icdcs-navy mb-2">
                    {project.title[locale]}
                  </h3>
                  <p className="text-sm text-slate-600 line-clamp-3">
                    {project.summary[locale]}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-icdcs-green">
                {t.latestNews.eyebrow}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-icdcs-navy mt-1">
                {t.latestNews.title}
              </h2>
            </div>
            <Link
              href="/news"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-icdcs-navy hover:text-icdcs-burgundy"
            >
              {t.latestNews.viewAll}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {publishedNews.map((item) => (
              <Link
                key={item.id}
                href={`/news/${item.slug}`}
                className="group overflow-hidden rounded-2xl bg-white border border-slate-200 icdcs-card-glow hover:-translate-y-1 transition-all flex flex-col sm:flex-row"
              >
                <div className="sm:w-44 h-44 sm:h-auto shrink-0 overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.title[locale]}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 flex-1">
                  <div className="flex items-center gap-3 text-xs text-slate-500 mb-2">
                    <span className="font-semibold text-icdcs-burgundy">
                      {item.category}
                    </span>
                    <span>•</span>
                    <time>{item.date}</time>
                  </div>
                  <h3 className="font-bold text-lg text-icdcs-navy mb-2">
                    {item.title[locale]}
                  </h3>
                  <p className="text-sm text-slate-600">{item.excerpt[locale]}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-icdcs-burgundy via-icdcs-navy to-icdcs-green text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <h2 className="text-2xl sm:text-4xl font-bold">{t.ctaSection.title}</h2>
          <p className="text-slate-100 text-base sm:text-lg">{t.ctaSection.subtitle}</p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              href="/contact"
              className="px-6 py-3 rounded-xl bg-white text-icdcs-navy font-semibold hover:bg-slate-100 transition-colors shadow-md"
            >
              {t.ctaSection.primary}
            </Link>
            <Link
              href="/membership"
              className="px-6 py-3 rounded-xl bg-icdcs-gold text-icdcs-navy font-semibold hover:bg-icdcs-gold-light transition-colors shadow-md"
            >
              {t.ctaSection.secondary}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
