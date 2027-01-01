"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useSiteData } from "@/context/SiteDataContext";

export default function NewsDetailPage() {
  const params = useParams<{ slug: string }>();
  const { locale } = useLanguage();
  const { news } = useSiteData();
  const article = news.find((n) => n.slug === params.slug);

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto py-20 px-4 text-center space-y-4">
        <h1 className="text-2xl font-bold text-icdcs-navy">Article Not Found</h1>
        <Link href="/news" className="text-icdcs-burgundy font-semibold hover:underline">
          Back to News
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-16 px-4 sm:px-6 space-y-6">
      <Link
        href="/news"
        className="inline-flex items-center gap-2 text-sm font-semibold text-icdcs-navy hover:text-icdcs-burgundy"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to News
      </Link>
      <div className="aspect-[16/9] w-full overflow-hidden rounded-3xl border border-slate-200 bg-slate-100">
        <img
          src={article.image}
          alt={article.title[locale]}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex items-center gap-3 text-xs text-slate-500">
        <span className="font-semibold text-icdcs-burgundy">{article.category}</span>
        <span>•</span>
        <time>{article.date}</time>
      </div>
      <h1 className="text-3xl sm:text-4xl font-bold text-icdcs-navy">
        {article.title[locale]}
      </h1>
      <div className="p-6 rounded-2xl bg-white border border-slate-200 text-slate-700 leading-relaxed shadow-sm">
        {article.content[locale]}
      </div>
    </div>
  );
}
