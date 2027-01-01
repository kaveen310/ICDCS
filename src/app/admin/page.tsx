"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  FileText,
  FolderKanban,
  Images,
  Landmark,
  Mail,
  Settings,
  Users,
  UsersRound,
} from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";

export default function AdminDashboardPage() {
  const {
    directors,
    bankingProducts,
    projects,
    news,
    gallery,
    localApplications,
    localMessages,
  } = useSiteData();

  const stats = [
    {
      label: "Directors & Governing",
      value: directors.filter((d) => d.active).length,
      href: "/admin/directors",
      icon: <UsersRound className="w-5 h-5" />,
      color: "bg-icdcs-navy/10 text-icdcs-navy",
    },
    {
      label: "Banking Services",
      value: bankingProducts.filter((b) => b.active).length,
      href: "/admin/banking",
      icon: <Landmark className="w-5 h-5" />,
      color: "bg-icdcs-green/10 text-icdcs-green",
    },
    {
      label: "Published Projects",
      value: projects.filter((p) => p.published).length,
      href: "/admin/projects",
      icon: <FolderKanban className="w-5 h-5" />,
      color: "bg-icdcs-orange/10 text-icdcs-orange",
    },
    {
      label: "News & Announcements",
      value: news.filter((n) => n.published).length,
      href: "/admin/news",
      icon: <FileText className="w-5 h-5" />,
      color: "bg-icdcs-burgundy/10 text-icdcs-burgundy",
    },
    {
      label: "Gallery Photos",
      value: gallery.filter((g) => g.published).length,
      href: "/admin/gallery",
      icon: <Images className="w-5 h-5" />,
      color: "bg-icdcs-gold/20 text-icdcs-navy",
    },
    {
      label: "Applications",
      value: localApplications.length,
      href: "/admin/applications",
      icon: <Users className="w-5 h-5" />,
      color: "bg-sky-100 text-sky-800",
    },
    {
      label: "Unread Messages",
      value: localMessages.filter((m) => m.status === "unread").length,
      href: "/admin/messages",
      icon: <Mail className="w-5 h-5" />,
      color: "bg-rose-100 text-rose-800",
    },
    {
      label: "Site Settings",
      value: "Live",
      href: "/admin/content",
      icon: <Settings className="w-5 h-5" />,
      color: "bg-slate-200 text-slate-800",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-icdcs-navy">
          Welcome to ICDCS Control Panel
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Manage every section of the website from one unified, dedicated admin path.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-icdcs-navy/30 hover:shadow-md transition-all flex items-start justify-between gap-3 group"
          >
            <div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                {card.label}
              </div>
              <div className="text-2xl font-bold text-icdcs-navy mt-1">
                {card.value}
              </div>
            </div>
            <div className={`p-2.5 rounded-xl ${card.color}`}>{card.icon}</div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <h2 className="font-bold text-lg text-icdcs-navy">Quick Actions</h2>
          <div className="space-y-2 text-sm">
            {[
              { href: "/admin/directors", label: "Add or edit Board of Directors & photos" },
              { href: "/admin/banking", label: "Update Cooperative Banking products & features" },
              { href: "/admin/projects", label: "Create or publish a new cooperative project" },
              { href: "/admin/news", label: "Publish news, notices, or upcoming events" },
              { href: "/admin/content", label: "Update hero text, vision, mission & contact info" },
            ].map((q) => (
              <Link
                key={q.href}
                href={q.href}
                className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-slate-50 hover:bg-icdcs-navy hover:text-white transition-colors font-medium"
              >
                <span>{q.label}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <h2 className="font-bold text-lg text-icdcs-navy">Recent Applications</h2>
          {localApplications.length === 0 ? (
            <p className="text-sm text-slate-500">
              No local preview applications yet. Submit one at{" "}
              <Link href="/membership" className="text-icdcs-burgundy underline">
                /membership
              </Link>{" "}
              to test reviewing it here.
            </p>
          ) : (
            <div className="divide-y divide-slate-100 text-sm">
              {localApplications.slice(0, 5).map((a) => (
                <div key={a.id} className="py-2.5 flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-icdcs-navy">{a.full_name}</div>
                    <div className="text-xs text-slate-500">
                      {a.reference_number} • {a.district}
                    </div>
                  </div>
                  <span className="text-xs font-semibold capitalize px-2 py-0.5 rounded bg-slate-100">
                    {a.status.replace("_", " ")}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
