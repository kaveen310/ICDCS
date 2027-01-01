"use client";

import React, { useEffect, useState } from "react";
import { Download, Eye, Search, Trash2, X } from "lucide-react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { useSiteData } from "@/context/SiteDataContext";
import type { LocalApplicationRecord } from "@/data/siteContent";

function escapeCsvCell(val: unknown): string {
  const s = String(val ?? "");
  const safe = /^[=+\-@\t\r]/.test(s) ? `'${s}` : s;
  return `"${safe.replace(/"/g, '""')}"`;
}

export default function AdminApplicationsPage() {
  const { localApplications, updateLocalApplication, deleteLocalApplication } = useSiteData();
  const [remoteApps, setRemoteApps] = useState<LocalApplicationRecord[]>([]);
  const [supabaseLive, setSupabaseLive] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selected, setSelected] = useState<LocalApplicationRecord | null>(null);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    const live = isSupabaseConfigured();
    setSupabaseLive(live);
    if (!live) return;

    (async () => {
      const supabase = createClient();
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session) return;

      const res = await fetch("/api/admin/applications", {
        headers: { Authorization: `Bearer ${session.access_token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setRemoteApps(data.applications || []);
      }
    })();
  }, []);

  const records = supabaseLive ? remoteApps : localApplications;

  const filtered = records.filter((a) => {
    const q = search.toLowerCase();
    const matchesSearch =
      a.full_name.toLowerCase().includes(q) ||
      a.reference_number.toLowerCase().includes(q) ||
      a.email.toLowerCase().includes(q);
    const matchesStatus = statusFilter === "all" || a.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleStatusUpdate = async (
    id: string,
    status: LocalApplicationRecord["status"],
    adminNotes: string
  ) => {
    if (supabaseLive) {
      const supabase = createClient();
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session) return;

      const res = await fetch("/api/admin/applications", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({ id, status, adminNotes }),
      });
      if (res.ok) {
        setRemoteApps((prev) =>
          prev.map((a) => (a.id === id ? { ...a, status, admin_notes: adminNotes } : a))
        );
        setSelected((s) => (s && s.id === id ? { ...s, status, admin_notes: adminNotes } : s));
      }
    } else {
      updateLocalApplication(id, { status, admin_notes: adminNotes });
      setSelected((s) => (s && s.id === id ? { ...s, status, admin_notes: adminNotes } : s));
    }
  };

  const exportCsv = () => {
    const headers = [
      "Reference",
      "Full Name",
      "Email",
      "Contact",
      "Category",
      "Province",
      "District",
      "Status",
      "Notes",
      "Submitted At",
    ];
    const rows = filtered.map((a) =>
      [
        a.reference_number,
        a.full_name,
        a.email,
        a.contact_number,
        a.membership_category,
        a.province,
        a.district,
        a.status,
        a.admin_notes || "",
        a.created_at,
      ].map(escapeCsvCell)
    );
    const csv = [headers.map(escapeCsvCell), ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `icdcs-applications-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-icdcs-navy">Membership Applications</h1>
          <p className="text-sm text-slate-600">
            Review, approve, reject, add notes, and safely export applications to CSV.
          </p>
        </div>
        <button
          type="button"
          onClick={exportCsv}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-icdcs-navy text-white text-sm font-semibold shrink-0"
        >
          <Download className="w-4 h-4" />
          Export CSV
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search by name, email, or reference..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 bg-white text-sm"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 rounded-xl border border-slate-300 bg-white text-sm"
        >
          <option value="all">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="under_review">Under Review</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto shadow-sm">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
            <tr>
              <th className="px-4 py-3 font-semibold">Reference</th>
              <th className="px-4 py-3 font-semibold">Applicant</th>
              <th className="px-4 py-3 font-semibold">Category</th>
              <th className="px-4 py-3 font-semibold">District</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-slate-500">
                  No applications found.
                </td>
              </tr>
            ) : (
              filtered.map((app) => (
                <tr key={app.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-mono text-xs">{app.reference_number}</td>
                  <td className="px-4 py-3">
                    <div className="font-semibold text-icdcs-navy">{app.full_name}</div>
                    <div className="text-xs text-slate-500">{app.email}</div>
                  </td>
                  <td className="px-4 py-3 text-xs">{app.membership_category}</td>
                  <td className="px-4 py-3 text-xs">{app.district}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${
                        app.status === "approved"
                          ? "bg-emerald-100 text-emerald-800"
                          : app.status === "rejected"
                          ? "bg-rose-100 text-rose-800"
                          : app.status === "under_review"
                          ? "bg-sky-100 text-sky-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {app.status.replace("_", " ")}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right space-x-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSelected(app);
                        setNotes(app.admin_notes || "");
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-icdcs-navy hover:text-white text-xs font-semibold"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Review
                    </button>
                    {!supabaseLive && (
                      <button
                        type="button"
                        onClick={() => deleteLocalApplication(app.id)}
                        className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50"
                        aria-label="Delete application"
                      >
                        <Trash2 className="w-4 h-4 inline" />
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/70 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-5 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="font-mono text-xs text-slate-500">
                  {selected.reference_number}
                </div>
                <h2 className="text-xl font-bold text-icdcs-navy">
                  {selected.full_name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="p-1.5 rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-slate-50 p-4 rounded-xl">
              <div><strong>Email:</strong> {selected.email}</div>
              <div><strong>Phone:</strong> {selected.contact_number}</div>
              <div><strong>Province:</strong> {selected.province}</div>
              <div><strong>District:</strong> {selected.district}</div>
              <div><strong>Category:</strong> {selected.membership_category}</div>
              <div><strong>Occupation:</strong> {selected.occupation}</div>
              <div className="sm:col-span-2">
                <strong>Industry Field:</strong> {selected.industry_field}
              </div>
              <div className="sm:col-span-2">
                <strong>Reason for Joining:</strong> {selected.reason_for_joining}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Internal Admin Notes
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleStatusUpdate(selected.id, "approved", notes)}
                className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
              >
                Approve
              </button>
              <button
                type="button"
                onClick={() => handleStatusUpdate(selected.id, "under_review", notes)}
                className="px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-bold"
              >
                Mark Under Review
              </button>
              <button
                type="button"
                onClick={() => handleStatusUpdate(selected.id, "rejected", notes)}
                className="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold"
              >
                Reject
              </button>
              <button
                type="button"
                onClick={() => handleStatusUpdate(selected.id, "pending", notes)}
                className="px-4 py-2 rounded-xl bg-slate-200 text-slate-800 text-xs font-bold"
              >
                Reset Pending
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
