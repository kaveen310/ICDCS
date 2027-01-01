"use client";

import React, { useState } from "react";
import { Pencil, Plus, Save, Trash2, X } from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";
import { ImageInput } from "@/components/admin/ImageInput";
import type { ProjectItem } from "@/data/siteContent";

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function AdminProjectsPage() {
  const { projects, setProjects } = useSiteData();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState({
    titleEn: "",
    titleSi: "",
    titleTa: "",
    summaryEn: "",
    descriptionEn: "",
    category: "Community Enterprise",
    status: "upcoming" as ProjectItem["status"],
    location: "",
    date: "",
    image: "",
    published: true,
  });

  const openAdd = () => {
    setEditingId(null);
    setDraft({
      titleEn: "",
      titleSi: "",
      titleTa: "",
      summaryEn: "",
      descriptionEn: "",
      category: "Community Enterprise",
      status: "upcoming",
      location: "",
      date: "",
      image: "",
      published: true,
    });
    setShowForm(true);
  };

  const openEdit = (p: ProjectItem) => {
    setEditingId(p.id);
    setDraft({
      titleEn: p.title.en,
      titleSi: p.title.si,
      titleTa: p.title.ta,
      summaryEn: p.summary.en,
      descriptionEn: p.description.en,
      category: p.category,
      status: p.status,
      location: p.location || "",
      date: p.date || "",
      image: p.image,
      published: p.published,
    });
    setShowForm(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const existing = editingId ? projects.find((p) => p.id === editingId) : undefined;
    const baseSlug = slugify(draft.titleEn) || `project-${Date.now()}`;
    const hasCollision = projects.some((p) => p.slug === baseSlug && p.id !== editingId);
    const slug = existing?.slug || (hasCollision ? `${baseSlug}-${Date.now().toString(36)}` : baseSlug);

    const item: ProjectItem = {
      id: editingId || `proj-${Date.now()}`,
      slug,
      category: draft.category,
      status: draft.status,
      location: draft.location,
      date: draft.date,
      image:
        draft.image ||
        "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80",
      published: draft.published,
      title: {
        en: draft.titleEn,
        si: draft.titleSi || existing?.title.si || draft.titleEn,
        ta: draft.titleTa || existing?.title.ta || draft.titleEn,
      },
      summary: {
        en: draft.summaryEn,
        si: existing?.summary.si || draft.summaryEn,
        ta: existing?.summary.ta || draft.summaryEn,
      },
      description: {
        en: draft.descriptionEn || draft.summaryEn,
        si: existing?.description.si || draft.descriptionEn || draft.summaryEn,
        ta: existing?.description.ta || draft.descriptionEn || draft.summaryEn,
      },
    };

    if (editingId) {
      setProjects(projects.map((p) => (p.id === editingId ? item : p)));
    } else {
      setProjects([item, ...projects]);
    }
    setShowForm(false);
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-icdcs-navy">Projects Manager</h1>
          <p className="text-sm text-slate-600">
            Create, edit, publish, or remove cooperative projects &amp; initiatives.
          </p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-icdcs-navy text-white text-sm font-semibold shrink-0"
        >
          <Plus className="w-4 h-4" />
          Add Project
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSave}
          className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-md"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-lg text-icdcs-navy">
              {editingId ? "Edit Project" : "New Project"}
            </h2>
            <button type="button" onClick={() => setShowForm(false)}>
              <X className="w-5 h-5" />
            </button>
          </div>
          <ImageInput
            label="Cover Image"
            value={draft.image}
            onChange={(val) => setDraft({ ...draft, image: val })}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold mb-1">Title (English) *</label>
              <input
                required
                type="text"
                value={draft.titleEn}
                onChange={(e) => setDraft({ ...draft, titleEn: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Title (Sinhala)</label>
              <input
                type="text"
                value={draft.titleSi}
                onChange={(e) => setDraft({ ...draft, titleSi: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Title (Tamil)</label>
              <input
                type="text"
                value={draft.titleTa}
                onChange={(e) => setDraft({ ...draft, titleTa: e.target.value })}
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
            <div>
              <label className="block text-xs font-semibold mb-1">Status</label>
              <select
                value={draft.status}
                onChange={(e) =>
                  setDraft({ ...draft, status: e.target.value as ProjectItem["status"] })
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
              >
                <option value="upcoming">Upcoming</option>
                <option value="ongoing">Ongoing</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Location</label>
              <input
                type="text"
                value={draft.location}
                onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Timeline / Date</label>
              <input
                type="text"
                value={draft.date}
                onChange={(e) => setDraft({ ...draft, date: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold mb-1">Summary *</label>
              <textarea
                required
                rows={2}
                value={draft.summaryEn}
                onChange={(e) => setDraft({ ...draft, summaryEn: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold mb-1">Full Description</label>
              <textarea
                rows={3}
                value={draft.descriptionEn}
                onChange={(e) => setDraft({ ...draft, descriptionEn: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
          </div>
          <label className="inline-flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={draft.published}
              onChange={(e) => setDraft({ ...draft, published: e.target.checked })}
            />
            Published
          </label>
          <div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-icdcs-navy text-white text-sm font-semibold"
            >
              <Save className="w-4 h-4" />
              Save Project
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((p) => (
          <div
            key={p.id}
            className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col"
          >
            <div className="h-36 bg-slate-100 overflow-hidden">
              <img src={p.image} alt={p.title.en} className="w-full h-full object-cover" />
            </div>
            <div className="p-4 flex-1 space-y-1">
              <div className="flex justify-between text-[11px] font-bold">
                <span className="text-icdcs-navy">{p.category}</span>
                <span className="uppercase text-icdcs-orange">{p.status}</span>
              </div>
              <div className="font-bold text-icdcs-navy text-sm">{p.title.en}</div>
              <p className="text-xs text-slate-500 line-clamp-2">{p.summary.en}</p>
            </div>
            <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
              <span className="text-[11px] font-semibold text-slate-500">
                {p.published ? "Published" : "Draft"}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(p)}
                  className="p-1.5 rounded-lg border border-slate-300 bg-white hover:bg-icdcs-navy hover:text-white"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (confirm("Delete this project?")) {
                      setProjects(projects.filter((x) => x.id !== p.id));
                    }
                  }}
                  className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
