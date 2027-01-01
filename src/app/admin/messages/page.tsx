"use client";

import React from "react";
import { CheckCircle2, Mail, Trash2 } from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";

export default function AdminMessagesPage() {
  const { localMessages, updateLocalMessage, deleteLocalMessage } = useSiteData();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-icdcs-navy">Contact Messages Inbox</h1>
        <p className="text-sm text-slate-600">
          Review inquiries sent through the public Contact page.
        </p>
      </div>

      {localMessages.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-500 space-y-2">
          <Mail className="w-10 h-10 mx-auto text-slate-300" />
          <p className="text-sm">No contact messages received yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {localMessages.map((msg) => (
            <div
              key={msg.id}
              className={`bg-white rounded-2xl border p-6 shadow-sm space-y-3 ${
                msg.status === "unread" ? "border-icdcs-gold" : "border-slate-200"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-icdcs-navy">{msg.subject}</span>
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                      {msg.status}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    From <strong>{msg.name}</strong> ({msg.email})
                    {msg.contact_number ? ` • ${msg.contact_number}` : ""}
                  </div>
                </div>
                <div className="flex gap-2">
                  {msg.status === "unread" && (
                    <button
                      type="button"
                      onClick={() => updateLocalMessage(msg.id, { status: "read" })}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-semibold"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Mark Read
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => deleteLocalMessage(msg.id)}
                    className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <p className="text-sm text-slate-700 bg-slate-50 p-4 rounded-xl">
                {msg.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
