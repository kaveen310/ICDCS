"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Shield } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useSiteData } from "@/context/SiteDataContext";
import type { Locale } from "@/i18n";

export function Footer() {
  const { locale, setLocale, t } = useLanguage();
  const { settings } = useSiteData();

  return (
    <footer className="relative z-10 bg-icdcs-navy-dark text-slate-300 border-t border-icdcs-gold/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src="/images/icdcs-logo.jpg"
                alt="ICDCS Logo"
                width={48}
                height={48}
                className="w-12 h-12 object-contain rounded-full bg-white p-0.5 ring-2 ring-icdcs-gold/40"
              />
              <div>
                <div className="text-white font-bold text-lg">{t.orgName}</div>
                <div className="text-xs text-icdcs-gold font-medium">
                  {t.orgFullName}
                </div>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              {t.footer.description}
            </p>
            <div className="flex items-center gap-3 pt-1">
              {settings.facebookUrl && (
                <a
                  href={settings.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs px-2.5 py-1 rounded bg-white/10 hover:bg-icdcs-gold hover:text-icdcs-navy transition-colors"
                >
                  Facebook
                </a>
              )}
              {settings.linkedinUrl && (
                <a
                  href={settings.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs px-2.5 py-1 rounded bg-white/10 hover:bg-icdcs-gold hover:text-icdcs-navy transition-colors"
                >
                  LinkedIn
                </a>
              )}
              {settings.youtubeUrl && (
                <a
                  href={settings.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs px-2.5 py-1 rounded bg-white/10 hover:bg-icdcs-gold hover:text-icdcs-navy transition-colors"
                >
                  YouTube
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/about" className="hover:text-icdcs-gold transition-colors">{t.nav.about}</Link></li>
              <li><Link href="/activities" className="hover:text-icdcs-gold transition-colors">{t.nav.activities}</Link></li>
              <li><Link href="/banking" className="hover:text-icdcs-gold transition-colors">{t.nav.banking}</Link></li>
              <li><Link href="/network" className="hover:text-icdcs-gold transition-colors">{t.nav.network}</Link></li>
              <li><Link href="/projects" className="hover:text-icdcs-gold transition-colors">{t.nav.projects}</Link></li>
            </ul>
          </div>

          {/* Organization */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              {t.footer.organization}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/membership" className="hover:text-icdcs-gold transition-colors">{t.nav.becomeMember}</Link></li>
              <li><Link href="/news" className="hover:text-icdcs-gold transition-colors">{t.nav.news}</Link></li>
              <li><Link href="/gallery" className="hover:text-icdcs-gold transition-colors">{t.nav.gallery}</Link></li>
              <li><Link href="/contact" className="hover:text-icdcs-gold transition-colors">{t.nav.contact}</Link></li>
              <li>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-slate-400 hover:text-icdcs-gold transition-colors"
                >
                  <Shield className="w-3.5 h-3.5" />
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              {t.footer.contactInfo}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>{settings.contactAddress || t.footer.addressPlaceholder}</li>
              <li>{settings.contactPhone || t.footer.phonePlaceholder}</li>
              <li>{settings.contactEmail || t.footer.emailPlaceholder}</li>
              <li>{settings.officeHours || t.footer.hoursPlaceholder}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {t.orgFullName} ({t.orgName}). {t.footer.rights}
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-white">{t.footer.privacy}</Link>
            <Link href="/terms" className="hover:text-white">{t.footer.terms}</Link>
            <div className="flex items-center gap-2">
              {(["en", "si", "ta"] as Locale[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  className={`uppercase px-1.5 py-0.5 rounded transition-colors ${
                    locale === code
                      ? "bg-icdcs-gold text-icdcs-navy font-bold"
                      : "hover:text-white"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
