"use client";

import React, { useState } from "react";
import { Plus, Save, Trash2, X } from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";
import { ImageInput } from "@/components/admin/ImageInput";

export default function AdminGalleryPage() {
  const { gallery, setGallery } = useSiteData();
  const [showForm, setShowForm] = useState(false);
  const [draft, setDraft] = useState({
    title: "",
    category: "Events",
    caption: "",
    src: "",
    published: true,
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.title.trim() || !draft.src.trim()) return;
    setGallery([{ id: `gal-${Date.now()}`, ...draft }, ...gallery]);
    setDraft({ title: "", category: "Events", caption: "", src: "", published: true });
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-icdcs-navy">Media Gallery Manager</h1>
          <p className="text-sm text-slate-600">
            Upload photos or paste URLs to display on the public gallery page.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm(!showForm)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-icdcs-navy text-white text-sm font-semibold shrink-0"
        >
          <Plus className="w-4 h-4" />
          Add Photo
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSave}
          className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-md"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-icdcs-navy">Add Gallery Photo</h2>
            <button type="button" onClick={() => setShowForm(false)}>
              <X className="w-5 h-5" />
            </button>
          </div>
          <ImageInput
            label="Photo (Upload or URL) *"
            value={draft.src}
            onChange={(val) => setDraft({ ...draft, src: val })}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">Title *</label>
              <input
                required
                type="text"
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Category</label>
              <input
                type="text"
                value={draft.category}
                onChange={(e) => setDraft({ ...draft, category: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold mb-1">Caption</label>
              <input
                type="text"
                value={draft.caption}
                onChange={(e) => setDraft({ ...draft, caption: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-icdcs-navy text-white text-sm font-semibold"
          >
            <Save className="w-4 h-4" />
            Add to Gallery
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {gallery.map((g) => (
          <div
            key={g.id}
            className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm"
          >
            <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
              <img src={g.src} alt={g.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-4 flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[10px] font-bold uppercase text-icdcs-burgundy">
                  {g.category}
                </div>
                <div className="font-bold text-icdcs-navy text-sm truncate">{g.title}</div>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (confirm("Remove this photo from gallery?")) {
                    setGallery(gallery.filter((x) => x.id !== g.id));
                  }
                }}
                className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 shrink-0"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
