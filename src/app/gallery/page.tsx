"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useSiteData } from "@/context/SiteDataContext";

export default function GalleryPage() {
  const { t } = useLanguage();
  const { gallery } = useSiteData();
  const [selected, setSelected] = useState<{ src: string; title: string; caption?: string } | null>(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const published = gallery.filter((g) => g.published);
  const categories = ["All", ...Array.from(new Set(published.map((g) => g.category)))];

  const filtered =
    activeCategory === "All"
      ? published
      : published.filter((item) => item.category === activeCategory);

  return (
    <div className="bg-white/85">
      <section className="bg-gradient-to-br from-icdcs-navy-dark via-icdcs-navy to-icdcs-navy-light text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-5xl font-bold">{t.nav.gallery}</h1>
          <p className="text-slate-200 mt-3 max-w-2xl">
            Visual showcase of ICDCS cooperative activities, construction, industry, banking, and community initiatives.
          </p>
        </div>
      </section>

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                activeCategory === cat
                  ? "bg-icdcs-navy text-white shadow-sm"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() =>
                setSelected({ src: item.src, title: item.title, caption: item.caption })
              }
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white text-left icdcs-card-glow hover:-translate-y-1 transition-all"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-4">
                <span className="text-xs font-semibold text-icdcs-burgundy">
                  {item.category}
                </span>
                <h2 className="font-bold text-icdcs-navy mt-1">{item.title}</h2>
                {item.caption && (
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">{item.caption}</p>
                )}
              </div>
            </button>
          ))}
        </div>
      </section>

      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <button
            type="button"
            className="absolute top-6 right-6 text-white p-2 rounded-full bg-white/10 hover:bg-white/20"
            aria-label="Close lightbox"
          >
            <X className="w-6 h-6" />
          </button>
          <div
            className="max-w-4xl w-full flex flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selected.src}
              alt={selected.title}
              className="max-h-[78vh] max-w-full object-contain rounded-2xl bg-white p-1"
            />
            <div className="text-center text-white">
              <div className="font-bold">{selected.title}</div>
              {selected.caption && (
                <div className="text-xs text-slate-300 mt-0.5">{selected.caption}</div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
