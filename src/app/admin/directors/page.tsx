"use client";

import React, { useState } from "react";
import { Pencil, Plus, Save, Trash2, X } from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";
import { ImageInput } from "@/components/admin/ImageInput";
import type { DirectorItem } from "@/data/siteContent";

const EMPTY_DIRECTOR: Omit<DirectorItem, "id"> = {
  name: "",
  role: "",
  department: "",
  category: "board",
  bio: "",
  qualifications: "",
  email: "",
  phone: "",
  term: "Current Term",
  image: "",
  order: 10,
  active: true,
};

export default function AdminDirectorsPage() {
  const { directors, setDirectors } = useSiteData();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Omit<DirectorItem, "id">>(EMPTY_DIRECTOR);
  const [showForm, setShowForm] = useState(false);

  const openAdd = () => {
    setEditingId(null);
    setDraft({ ...EMPTY_DIRECTOR, order: directors.length + 1 });
    setShowForm(true);
  };

  const openEdit = (d: DirectorItem) => {
    setEditingId(d.id);
    const { id: _id, ...rest } = d;
    void _id;
    setDraft(rest);
    setShowForm(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.name.trim() || !draft.role.trim()) return;

    if (editingId) {
      setDirectors(
        directors.map((d) => (d.id === editingId ? { id: editingId, ...draft } : d))
      );
    } else {
      setDirectors([...directors, { id: `dir-${Date.now()}`, ...draft }]);
    }
    setShowForm(false);
    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    if (confirm("Remove this director from the website?")) {
      setDirectors(directors.filter((d) => d.id !== id));
    }
  };

  const sorted = [...directors].sort((a, b) => a.order - b.order);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-icdcs-navy">
            Directors &amp; Governing Body Manager
          </h1>
          <p className="text-sm text-slate-600">
            Add, edit, reorder, upload photos, or hide any Board or Governing Body member.
            Updates appear live on the About Us page.
          </p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-icdcs-navy text-white text-sm font-semibold hover:bg-icdcs-navy-light shrink-0"
        >
          <Plus className="w-4 h-4" />
          Add Director
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSave}
          className="bg-white rounded-2xl border border-slate-200 p-6 shadow-md space-y-5"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-icdcs-navy">
              {editingId ? "Edit Director Details" : "Add New Director"}
            </h2>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <ImageInput
            label="Profile Portrait (Upload photo or paste URL)"
            value={draft.image}
            onChange={(val) => setDraft({ ...draft, image: val })}
            portrait
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Full Name *
              </label>
              <input
                required
                type="text"
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Role / Position *
              </label>
              <input
                required
                type="text"
                value={draft.role}
                onChange={(e) => setDraft({ ...draft, role: e.target.value })}
                placeholder="e.g. Chairperson"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Department / Committee
              </label>
              <input
                type="text"
                value={draft.department}
                onChange={(e) => setDraft({ ...draft, department: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Section Category
              </label>
              <select
                value={draft.category}
                onChange={(e) =>
                  setDraft({ ...draft, category: e.target.value as "board" | "governing" })
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
              >
                <option value="board">Executive Board of Directors</option>
                <option value="governing">Governing Body &amp; Committees</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={draft.email}
                onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Phone Number
              </label>
              <input
                type="text"
                value={draft.phone}
                onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Qualifications
              </label>
              <input
                type="text"
                value={draft.qualifications}
                onChange={(e) => setDraft({ ...draft, qualifications: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Term / Tenure
              </label>
              <input
                type="text"
                value={draft.term}
                onChange={(e) => setDraft({ ...draft, term: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Display Order
              </label>
              <input
                type="number"
                value={draft.order}
                onChange={(e) => setDraft({ ...draft, order: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div className="md:col-span-2 lg:col-span-3">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Biography / Responsibilities
              </label>
              <textarea
                rows={3}
                value={draft.bio}
                onChange={(e) => setDraft({ ...draft, bio: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={draft.active}
              onChange={(e) => setDraft({ ...draft, active: e.target.checked })}
            />
            Visible on public About Us page
          </label>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-icdcs-navy text-white text-sm font-semibold"
            >
              <Save className="w-4 h-4" />
              Save Director
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-medium text-slate-700"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {sorted.map((d) => (
          <div
            key={d.id}
            className={`bg-white rounded-2xl border overflow-hidden shadow-sm flex flex-col ${
              d.active ? "border-slate-200" : "border-amber-300 opacity-70"
            }`}
          >
            <div className="flex items-center gap-4 p-4 border-b border-slate-100">
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                {d.image ? (
                  <img
                    src={d.image}
                    alt={d.name}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-[10px] text-slate-400">
                    No Photo
                  </div>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-icdcs-navy/10 text-icdcs-navy">
                    {d.category === "board" ? "Board" : "Governing"}
                  </span>
                  {!d.active && (
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                      Hidden
                    </span>
                  )}
                </div>
                <div className="font-bold text-icdcs-navy truncate mt-1">{d.name}</div>
                <div className="text-xs text-icdcs-burgundy font-medium truncate">
                  {d.role}
                </div>
              </div>
            </div>
            <div className="p-4 flex-1 text-xs text-slate-600 space-y-1">
              <div className="font-medium text-slate-700">{d.department}</div>
              {d.email && <div>{d.email}</div>}
              {d.phone && <div>{d.phone}</div>}
            </div>
            <div className="px-4 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] text-slate-500">Order #{d.order}</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(d)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-300 text-xs font-semibold text-icdcs-navy hover:bg-icdcs-navy hover:text-white transition-colors"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(d.id)}
                  className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50"
                  aria-label="Delete director"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
