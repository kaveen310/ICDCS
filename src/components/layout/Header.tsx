"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Globe, Megaphone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useSiteData } from "@/context/SiteDataContext";
import type { Locale } from "@/i18n";

export function Header() {
  const { locale, setLocale, t } = useLanguage();
  const { settings } = useSiteData();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/activities", label: t.nav.activities },
    { href: "/banking", label: t.nav.banking },
    { href: "/network", label: t.nav.network },
    { href: "/projects", label: t.nav.projects },
    { href: "/news", label: t.nav.news },
    { href: "/gallery", label: t.nav.gallery },
    { href: "/contact", label: t.nav.contact },
  ];

  const languages: { code: Locale; label: string }[] = [
    { code: "en", label: "EN" },
    { code: "si", label: "සිං" },
    { code: "ta", label: "தமிழ்" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md border-b border-slate-200"
          : "bg-white/95 backdrop-blur-sm border-b border-slate-100"
      }`}
    >
      {/* Top institutional bar */}
      <div className="bg-gradient-to-r from-icdcs-navy-dark via-icdcs-navy to-icdcs-navy-light text-white text-[11px] sm:text-xs py-1.5 px-3 sm:px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="truncate font-medium tracking-wide">
              <span className="sm:hidden">{t.orgName}</span>
              <span className="hidden sm:inline">{t.orgFullName}</span>
            </span>
            {settings.announcementEnabled && settings.announcementBanner && (
              <span className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-icdcs-gold/20 border border-icdcs-gold/40 text-icdcs-gold-light text-[11px] font-medium truncate max-w-md">
                <Megaphone className="w-3 h-3 shrink-0" />
                <span className="truncate">{settings.announcementBanner}</span>
              </span>
            )}
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <Globe className="w-3.5 h-3.5 text-icdcs-gold shrink-0" aria-hidden="true" />
            <div
              className="flex items-center divide-x divide-white/25"
              role="group"
              aria-label="Language switcher"
            >
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLocale(lang.code)}
                  className={`px-1.5 sm:px-2 py-0.5 text-[11px] sm:text-xs font-medium transition-colors whitespace-nowrap ${
                    locale === lang.code
                      ? "text-icdcs-gold font-bold"
                      : "text-white/80 hover:text-white"
                  }`}
                  aria-pressed={locale === lang.code}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20 gap-4">
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <Image
              src="/images/icdcs-logo.jpg"
              alt="ICDCS Official Logo"
              width={56}
              height={56}
              className="w-12 h-12 lg:w-14 lg:h-14 object-contain rounded-full ring-2 ring-icdcs-gold/50 shadow-[0_0_16px_rgba(201,154,46,0.3)] group-hover:scale-105 transition-transform"
              priority
            />
            <div className="hidden sm:block">
              <div className="text-lg font-bold text-icdcs-navy leading-tight tracking-tight">
                {t.orgName}
              </div>
              <div className="text-[11px] text-slate-500 font-medium max-w-[180px] truncate">
                {t.orgFullName}
              </div>
            </div>
          </Link>

          <nav className="hidden xl:flex items-center gap-0.5" aria-label="Main Navigation">
            {navItems.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-2.5 py-2 rounded-lg text-[11px] font-semibold uppercase tracking-wider transition-all whitespace-nowrap ${
                    active
                      ? "bg-icdcs-navy text-white shadow-sm"
                      : "text-slate-700 hover:text-icdcs-navy hover:bg-slate-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/membership"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-gradient-to-r from-icdcs-burgundy to-icdcs-burgundy-light hover:from-icdcs-burgundy-light hover:to-icdcs-orange text-white text-xs font-bold uppercase tracking-wide shadow-[0_4px_14px_rgba(122,28,36,0.3)] transition-all whitespace-nowrap"
            >
              {t.nav.becomeMember}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="xl:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1 shadow-lg max-h-[calc(100vh-108px)] overflow-y-auto">
          {navItems.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2.5 rounded-lg text-sm font-semibold uppercase tracking-wide ${
                  active
                    ? "bg-icdcs-navy text-white"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/membership"
            onClick={() => setMobileOpen(false)}
            className="block mt-3 text-center px-4 py-3 rounded-xl bg-icdcs-burgundy text-white text-sm font-semibold"
          >
            {t.nav.becomeMember}
          </Link>
        </div>
      )}
    </header>
  );
}
