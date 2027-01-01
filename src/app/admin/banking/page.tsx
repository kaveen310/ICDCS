"use client";

import React, { useState } from "react";
import { Pencil, Plus, Save, Trash2, X } from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";
import type { BankingProduct } from "@/data/siteContent";

const EMPTY_PRODUCT: Omit<BankingProduct, "id"> = {
  category: "savings",
  title: "",
  subtitle: "",
  description: "",
  features: [],
  eligibility: "",
  accent: "navy",
  active: true,
};

export default function AdminBankingPage() {
  const { bankingProducts, setBankingProducts } = useSiteData();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Omit<BankingProduct, "id">>(EMPTY_PRODUCT);
  const [featuresText, setFeaturesText] = useState("");

  const openAdd = () => {
    setEditingId(null);
    setDraft(EMPTY_PRODUCT);
    setFeaturesText("");
    setShowForm(true);
  };

  const openEdit = (item: BankingProduct) => {
    setEditingId(item.id);
    const { id: _id, ...rest } = item;
    void _id;
    setDraft(rest);
    setFeaturesText(item.features.join("\n"));
    setShowForm(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const features = featuresText
      .split("\n")
      .map((f) => f.trim())
      .filter(Boolean);

    if (editingId) {
      setBankingProducts(
        bankingProducts.map((p) =>
          p.id === editingId ? { id: editingId, ...draft, features } : p
        )
      );
    } else {
      setBankingProducts([
        ...bankingProducts,
        { id: `bank-${Date.now()}`, ...draft, features },
      ]);
    }
    setShowForm(false);
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-icdcs-navy">
            Cooperative Banking Manager
          </h1>
          <p className="text-sm text-slate-600">
            Manage savings, deposits, loans, revolving funds, and digital banking services
            shown on <code>/banking</code>.
          </p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-icdcs-navy text-white text-sm font-semibold shrink-0"
        >
          <Plus className="w-4 h-4" />
          Add Service
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSave}
          className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-md"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-lg text-icdcs-navy">
              {editingId ? "Edit Banking Service" : "Add Banking Service"}
            </h2>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="p-1.5 rounded-lg hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Service Title *
              </label>
              <input
                required
                type="text"
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Subtitle
              </label>
              <input
                type="text"
                value={draft.subtitle}
                onChange={(e) => setDraft({ ...draft, subtitle: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Category
              </label>
              <select
                value={draft.category}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    category: e.target.value as BankingProduct["category"],
                  })
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
              >
                <option value="savings">Savings</option>
                <option value="deposits">Deposits</option>
                <option value="loans">Loans &amp; Credit</option>
                <option value="funds">Revolving Funds</option>
                <option value="digital">Digital &amp; Literacy</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Accent Color
              </label>
              <select
                value={draft.accent}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    accent: e.target.value as BankingProduct["accent"],
                  })
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
              >
                <option value="navy">Navy</option>
                <option value="green">Green</option>
                <option value="orange">Orange</option>
                <option value="burgundy">Burgundy</option>
                <option value="gold">Gold</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Description
              </label>
              <textarea
                rows={3}
                value={draft.description}
                onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Key Features (one per line)
              </label>
              <textarea
                rows={4}
                value={featuresText}
                onChange={(e) => setFeaturesText(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Eligibility
              </label>
              <input
                type="text"
                value={draft.eligibility}
                onChange={(e) => setDraft({ ...draft, eligibility: e.target.value })}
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
            Visible on /banking page
          </label>

          <div className="flex gap-3">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-icdcs-navy text-white text-sm font-semibold"
            >
              <Save className="w-4 h-4" />
              Save Service
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {bankingProducts.map((p) => (
          <div
            key={p.id}
            className={`bg-white rounded-2xl border p-5 space-y-3 shadow-sm ${
              p.active ? "border-slate-200" : "border-amber-300 opacity-70"
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-icdcs-navy/10 text-icdcs-navy">
                  {p.category}
                </span>
                <h3 className="font-bold text-icdcs-navy mt-1">{p.title}</h3>
                <p className="text-xs text-slate-500">{p.subtitle}</p>
              </div>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => openEdit(p)}
                  className="p-2 rounded-lg border border-slate-200 hover:bg-icdcs-navy hover:text-white"
                  aria-label="Edit service"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (confirm("Delete this banking service?")) {
                      setBankingProducts(bankingProducts.filter((x) => x.id !== p.id));
                    }
                  }}
                  className="p-2 rounded-lg text-rose-600 hover:bg-rose-50"
                  aria-label="Delete service"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <p className="text-xs text-slate-600">{p.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
