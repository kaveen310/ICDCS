"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Calendar, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useSiteData } from "@/context/SiteDataContext";

export default function ProjectDetailPage() {
  const params = useParams<{ slug: string }>();
  const { locale } = useLanguage();
  const { projects } = useSiteData();
  const project = projects.find((p) => p.slug === params.slug);

  if (!project) {
    return (
      <div className="max-w-3xl mx-auto py-20 px-4 text-center space-y-4">
        <h1 className="text-2xl font-bold text-icdcs-navy">Project Not Found</h1>
        <Link href="/projects" className="text-icdcs-burgundy font-semibold hover:underline">
          Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-16 px-4 sm:px-6 space-y-6">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-sm font-semibold text-icdcs-navy hover:text-icdcs-burgundy"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Projects
      </Link>
      <div className="aspect-[16/9] w-full overflow-hidden rounded-3xl border border-slate-200 bg-slate-100">
        <img
          src={project.image}
          alt={project.title[locale]}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
        <span className="px-3 py-1 rounded-full bg-icdcs-navy/10 text-icdcs-navy">
          {project.category}
        </span>
        <span className="uppercase text-icdcs-orange">{project.status}</span>
        {project.location && (
          <span className="inline-flex items-center gap-1 text-slate-500">
            <MapPin className="w-3.5 h-3.5" />
            {project.location}
          </span>
        )}
        {project.date && (
          <span className="inline-flex items-center gap-1 text-slate-500">
            <Calendar className="w-3.5 h-3.5" />
            {project.date}
          </span>
        )}
      </div>
      <h1 className="text-3xl sm:text-4xl font-bold text-icdcs-navy">
        {project.title[locale]}
      </h1>
      <p className="text-lg text-slate-600">{project.summary[locale]}</p>
      <div className="p-6 rounded-2xl bg-white border border-slate-200 text-slate-700 leading-relaxed shadow-sm">
        {project.description[locale]}
      </div>
    </div>
  );
}
