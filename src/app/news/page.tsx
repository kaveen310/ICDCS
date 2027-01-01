"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useSiteData } from "@/context/SiteDataContext";

export default function NewsPage() {
  const { locale, t } = useLanguage();
  const { news } = useSiteData();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const filtered = news.filter((item) => {
    if (!item.published) return false;
    const matchesQ =
      item.title[locale].toLowerCase().includes(query.toLowerCase()) ||
      item.excerpt[locale].toLowerCase().includes(query.toLowerCase());
    const matchesCat = category === "all" || item.category === category;
    return matchesQ && matchesCat;
  });

  return (
    <div className="bg-white/85">
      <section className="bg-gradient-to-br from-icdcs-navy-dark via-icdcs-navy to-icdcs-navy-light text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-5xl font-bold">{t.nav.news}</h1>
          <p className="text-slate-200 mt-3 max-w-2xl">{t.orgFullName}</p>
        </div>
      </section>

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row gap-4 justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              placeholder="Search news & announcements..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm"
            />
          </div>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm"
          >
            <option value="all">All Categories</option>
            <option value="Announcement">Announcement</option>
            <option value="Notice">Notice</option>
            <option value="Event">Event</option>
            <option value="News">News</option>
          </select>
        </div>

        {filtered.length === 0 ? (
          <div className="py-16 text-center text-slate-500">No announcements found.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filtered.map((item) => (
              <Link
                key={item.id}
                href={`/news/${item.slug}`}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white icdcs-card-glow hover:-translate-y-1 transition-all flex flex-col"
              >
                <div className="h-52 overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.title[locale]}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs text-slate-500 mb-2">
                    <span className="font-semibold text-icdcs-burgundy">{item.category}</span>
                    <span>•</span>
                    <time>{item.date}</time>
                  </div>
                  <h2 className="font-bold text-xl text-icdcs-navy mb-2">
                    {item.title[locale]}
                  </h2>
                  <p className="text-sm text-slate-600">{item.excerpt[locale]}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
