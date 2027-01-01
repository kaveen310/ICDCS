"use client";

import React, { useState, useEffect } from "react";
import { CheckCircle2, RotateCcw, Save } from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";

export default function AdminContentPage() {
  const { settings, updateSettings, resetAllToDefaults } = useSiteData();
  const [draft, setDraft] = useState(settings);
  const [savedMsg, setSavedMsg] = useState("");

  useEffect(() => {
    setDraft(settings);
  }, [settings]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(draft);
    setSavedMsg("All website settings saved and updated live.");
    setTimeout(() => setSavedMsg(""), 3500);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-icdcs-navy">
            Site Content &amp; Global Settings
          </h1>
          <p className="text-sm text-slate-600">
            Edit homepage copy, vision &amp; mission, announcement banner, registry profile,
            contact details, and social media links.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            if (confirm("Reset ALL local CMS edits (directors, banking, projects, news, gallery, settings) to defaults?")) {
              resetAllToDefaults();
            }
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-semibold shrink-0"
        >
          <RotateCcw className="w-4 h-4" />
          Reset Defaults
        </button>
      </div>

      <form
        onSubmit={handleSave}
        className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-sm"
      >
        {savedMsg && (
          <div className="flex items-center gap-2 text-sm text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3">
            <CheckCircle2 className="w-4 h-4" />
            <span>{savedMsg}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <h2 className="font-bold text-icdcs-navy border-b border-slate-100 pb-2 mb-2">
              Homepage Hero &amp; Announcement Bar
            </h2>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Hero Badge
            </label>
            <input
              type="text"
              value={draft.heroBadge}
              onChange={(e) => setDraft({ ...draft, heroBadge: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Top Announcement Banner
            </label>
            <input
              type="text"
              value={draft.announcementBanner}
              onChange={(e) => setDraft({ ...draft, announcementBanner: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>
          <div className="md:col-span-2">
            <label className="inline-flex items-center gap-2 text-xs text-slate-700">
              <input
                type="checkbox"
                checked={draft.announcementEnabled}
                onChange={(e) =>
                  setDraft({ ...draft, announcementEnabled: e.target.checked })
                }
              />
              Show top announcement bar on desktop header
            </label>
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Hero Headline
            </label>
            <input
              type="text"
              value={draft.heroHeadline}
              onChange={(e) => setDraft({ ...draft, heroHeadline: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Hero Subtitle
            </label>
            <textarea
              rows={2}
              value={draft.heroSubtitle}
              onChange={(e) => setDraft({ ...draft, heroSubtitle: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>

          <div className="md:col-span-2 pt-3">
            <h2 className="font-bold text-icdcs-navy border-b border-slate-100 pb-2 mb-2">
              Introduction, Vision &amp; Mission
            </h2>
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Intro Title
            </label>
            <input
              type="text"
              value={draft.introTitle}
              onChange={(e) => setDraft({ ...draft, introTitle: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Intro Description
            </label>
            <textarea
              rows={3}
              value={draft.introDescription}
              onChange={(e) => setDraft({ ...draft, introDescription: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Vision Statement
            </label>
            <textarea
              rows={3}
              value={draft.visionText}
              onChange={(e) => setDraft({ ...draft, visionText: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Mission Statement
            </label>
            <textarea
              rows={3}
              value={draft.missionText}
              onChange={(e) => setDraft({ ...draft, missionText: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>

          <div className="md:col-span-2 pt-3">
            <h2 className="font-bold text-icdcs-navy border-b border-slate-100 pb-2 mb-2">
              Official Contact &amp; Registry Info
            </h2>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Physical Address
            </label>
            <input
              type="text"
              value={draft.contactAddress}
              onChange={(e) => setDraft({ ...draft, contactAddress: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Telephone Number
            </label>
            <input
              type="text"
              value={draft.contactPhone}
              onChange={(e) => setDraft({ ...draft, contactPhone: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Official Email
            </label>
            <input
              type="email"
              value={draft.contactEmail}
              onChange={(e) => setDraft({ ...draft, contactEmail: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Office Hours
            </label>
            <input
              type="text"
              value={draft.officeHours}
              onChange={(e) => setDraft({ ...draft, officeHours: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Registration Reference No.
            </label>
            <input
              type="text"
              value={draft.registrationNo}
              onChange={(e) => setDraft({ ...draft, registrationNo: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Governing Legal Framework
            </label>
            <input
              type="text"
              value={draft.governingAct}
              onChange={(e) => setDraft({ ...draft, governingAct: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>

          <div className="md:col-span-2 pt-3">
            <h2 className="font-bold text-icdcs-navy border-b border-slate-100 pb-2 mb-2">
              Social Media Links
            </h2>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Facebook URL
            </label>
            <input
              type="url"
              placeholder="https://facebook.com/..."
              value={draft.facebookUrl}
              onChange={(e) => setDraft({ ...draft, facebookUrl: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              LinkedIn URL
            </label>
            <input
              type="url"
              placeholder="https://linkedin.com/..."
              value={draft.linkedinUrl}
              onChange={(e) => setDraft({ ...draft, linkedinUrl: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              YouTube URL
            </label>
            <input
              type="url"
              placeholder="https://youtube.com/..."
              value={draft.youtubeUrl}
              onChange={(e) => setDraft({ ...draft, youtubeUrl: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-icdcs-navy hover:bg-icdcs-navy-light text-white font-semibold shadow-sm"
        >
          <Save className="w-4 h-4" />
          Save All Website Settings
        </button>
      </form>
    </div>
  );
}
