"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MapPin, Search } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useSiteData } from "@/context/SiteDataContext";

export default function ProjectsPage() {
  const { locale, t } = useLanguage();
  const { projects } = useSiteData();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = projects.filter((p) => {
    if (!p.published) return false;
    const matchesQuery =
      p.title[locale].toLowerCase().includes(query.toLowerCase()) ||
      p.summary[locale].toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase());
    const matchesStatus = statusFilter === "all" || p.status === statusFilter;
    return matchesQuery && matchesStatus;
  });

  return (
    <div className="bg-white/85">
      <section className="bg-gradient-to-br from-icdcs-navy-dark via-icdcs-navy to-icdcs-navy-light text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-5xl font-bold">{t.nav.projects}</h1>
          <p className="text-slate-200 mt-3 max-w-2xl">{t.featuredProjects.subtitle}</p>
        </div>
      </section>

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row gap-4 justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              placeholder="Search projects..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 bg-white focus:ring-2 focus:ring-icdcs-navy outline-none text-sm"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm"
          >
            <option value="all">All Statuses</option>
            <option value="upcoming">Upcoming</option>
            <option value="ongoing">Ongoing</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        {filtered.length === 0 ? (
          <div className="py-16 text-center text-slate-500">No matching projects found.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filtered.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.slug}`}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white icdcs-card-glow hover:-translate-y-1 transition-all flex flex-col"
              >
                <div className="h-48 overflow-hidden bg-slate-100">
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
                  <h2 className="font-bold text-lg text-icdcs-navy mb-2">
                    {project.title[locale]}
                  </h2>
                  <p className="text-sm text-slate-600 flex-1">{project.summary[locale]}</p>
                  {project.location && (
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-xs text-slate-500">
                      <MapPin className="w-3.5 h-3.5 text-icdcs-burgundy" />
                      <span>{project.location}</span>
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
