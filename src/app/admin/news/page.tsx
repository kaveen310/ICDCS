"use client";

import React, { useState } from "react";
import { Pencil, Plus, Save, Trash2, X } from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";
import { ImageInput } from "@/components/admin/ImageInput";
import type { NewsItem } from "@/data/siteContent";

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function AdminNewsPage() {
  const { news, setNews } = useSiteData();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState({
    titleEn: "",
    excerptEn: "",
    contentEn: "",
    category: "Announcement" as NewsItem["category"],
    date: new Date().toISOString().slice(0, 10),
    image: "",
    published: true,
  });

  const openAdd = () => {
    setEditingId(null);
    setDraft({
      titleEn: "",
      excerptEn: "",
      contentEn: "",
      category: "Announcement",
      date: new Date().toISOString().slice(0, 10),
      image: "",
      published: true,
    });
    setShowForm(true);
  };

  const openEdit = (n: NewsItem) => {
    setEditingId(n.id);
    setDraft({
      titleEn: n.title.en,
      excerptEn: n.excerpt.en,
      contentEn: n.content.en,
      category: n.category,
      date: n.date,
      image: n.image,
      published: n.published,
    });
    setShowForm(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const existing = editingId ? news.find((n) => n.id === editingId) : undefined;
    const baseSlug = slugify(draft.titleEn) || `article-${Date.now()}`;
    const hasCollision = news.some((n) => n.slug === baseSlug && n.id !== editingId);
    const slug = existing?.slug || (hasCollision ? `${baseSlug}-${Date.now().toString(36)}` : baseSlug);

    const item: NewsItem = {
      id: editingId || `news-${Date.now()}`,
      slug,
      category: draft.category,
      date: draft.date,
      image:
        draft.image ||
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80",
      published: draft.published,
      title: {
        en: draft.titleEn,
        si: existing?.title.si || draft.titleEn,
        ta: existing?.title.ta || draft.titleEn,
      },
      excerpt: {
        en: draft.excerptEn,
        si: existing?.excerpt.si || draft.excerptEn,
        ta: existing?.excerpt.ta || draft.excerptEn,
      },
      content: {
        en: draft.contentEn || draft.excerptEn,
        si: existing?.content.si || draft.contentEn || draft.excerptEn,
        ta: existing?.content.ta || draft.contentEn || draft.excerptEn,
      },
    };
    if (editingId) {
      setNews(news.map((n) => (n.id === editingId ? item : n)));
    } else {
      setNews([item, ...news]);
    }
    setShowForm(false);
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-icdcs-navy">News &amp; Notices Manager</h1>
          <p className="text-sm text-slate-600">
            Publish announcements, official notices, and upcoming events.
          </p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-icdcs-navy text-white text-sm font-semibold shrink-0"
        >
          <Plus className="w-4 h-4" />
          New Article
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSave}
          className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-md"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-lg text-icdcs-navy">
              {editingId ? "Edit Article" : "Publish New Article"}
            </h2>
            <button type="button" onClick={() => setShowForm(false)}>
              <X className="w-5 h-5" />
            </button>
          </div>
          <ImageInput
            label="Featured Image"
            value={draft.image}
            onChange={(val) => setDraft({ ...draft, image: val })}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold mb-1">Headline *</label>
              <input
                required
                type="text"
                value={draft.titleEn}
                onChange={(e) => setDraft({ ...draft, titleEn: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Category</label>
              <select
                value={draft.category}
                onChange={(e) =>
                  setDraft({ ...draft, category: e.target.value as NewsItem["category"] })
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
              >
                <option value="Announcement">Announcement</option>
                <option value="Notice">Notice</option>
                <option value="Event">Event</option>
                <option value="News">News</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Publish Date</label>
              <input
                type="date"
                value={draft.date}
                onChange={(e) => setDraft({ ...draft, date: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold mb-1">Short Excerpt *</label>
              <textarea
                required
                rows={2}
                value={draft.excerptEn}
                onChange={(e) => setDraft({ ...draft, excerptEn: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold mb-1">Full Article Content</label>
              <textarea
                rows={4}
                value={draft.contentEn}
                onChange={(e) => setDraft({ ...draft, contentEn: e.target.value })}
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
              Save Article
            </button>
          </div>
        </form>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100 shadow-sm">
        {news.map((n) => (
          <div
            key={n.id}
            className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4 min-w-0">
              <img
                src={n.image}
                alt={n.title.en}
                className="w-16 h-12 rounded-lg object-cover bg-slate-100 shrink-0"
              />
              <div className="min-w-0">
                <div className="text-[11px] font-bold text-icdcs-burgundy">
                  {n.category} • {n.date} • {n.published ? "Published" : "Draft"}
                </div>
                <div className="font-bold text-icdcs-navy truncate text-sm">
                  {n.title.en}
                </div>
              </div>
            </div>
            <div className="flex gap-2 shrink-0">
              <button
                type="button"
                onClick={() => openEdit(n)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold hover:bg-icdcs-navy hover:text-white"
              >
                <Pencil className="w-3.5 h-3.5" />
                Edit
              </button>
              <button
                type="button"
                onClick={() => {
                  if (confirm("Delete this article?")) {
                    setNews(news.filter((x) => x.id !== n.id));
                  }
                }}
                className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50"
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
