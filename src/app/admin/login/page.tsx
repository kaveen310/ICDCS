"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Eye, EyeOff, Lock, ShieldAlert, ShieldCheck } from "lucide-react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

type AuthMode = "checking" | "supabase" | "local-auth" | "unconfigured";

export default function AdminLoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>("checking");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      if (isSupabaseConfigured()) {
        const supabase = createClient();
        const {
          data: { session },
        } = await supabase.auth.getSession();
        if (session && active) {
          router.replace("/admin");
          return;
        }
        if (active) setMode("supabase");
        return;
      }

      try {
        const res = await fetch("/api/admin/auth/session", { cache: "no-store" });
        const data = await res.json();
        if (!active) return;
        if (data.authenticated) {
          router.replace("/admin");
          return;
        }
        setMode(data.localAuthConfigured ? "local-auth" : "unconfigured");
      } catch {
        if (active) setMode("unconfigured");
      }
    })();

    return () => {
      active = false;
    };
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (mode === "supabase") {
        const supabase = createClient();
        const { error: authError } = await supabase.auth.signInWithPassword({
          email: username.trim(),
          password,
        });
        if (authError) {
          setError(authError.message);
          setLoading(false);
          return;
        }
        router.replace("/admin");
        return;
      }

      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim(), password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid username or password.");
        setLoading(false);
        return;
      }

      router.replace("/admin");
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-icdcs-navy-dark via-icdcs-navy to-icdcs-navy-light px-4 py-12">
      <div className="max-w-md w-full bg-white rounded-3xl border border-white/20 p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <img
              src="/images/icdcs-logo.jpg"
              alt="ICDCS Official Logo"
              className="w-16 h-16 rounded-full object-contain bg-white p-1 ring-2 ring-icdcs-gold/60 shadow-md"
            />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-icdcs-navy">
              ICDCS Admin Portal
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Protected area. Authorized administrators only.
            </p>
          </div>
          {mode === "local-auth" && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              Secure Session Auth Enabled
            </span>
          )}
          {mode === "supabase" && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              Supabase Auth Active
            </span>
          )}
        </div>

        {mode === "checking" ? (
          <div className="py-8 text-center text-sm text-slate-500">
            Checking authentication configuration...
          </div>
        ) : mode === "unconfigured" ? (
          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900 space-y-2.5">
            <div className="flex items-center gap-2 font-bold">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              Admin Login Not Configured Yet
            </div>
            <p>
              To protect your admin panel with a username &amp; password, run this
              command in your terminal:
            </p>
            <pre className="bg-slate-900 text-slate-100 rounded-xl p-3 overflow-x-auto text-[11px]">
              node scripts/hash-admin-password.mjs &quot;YourStrongPassword&quot;
            </pre>
            <p>
              Copy the generated <code>ADMIN_USERNAME</code>,{" "}
              <code>ADMIN_PASSWORD_HASH</code>, and <code>ADMIN_SESSION_SECRET</code>{" "}
              into <code>.env.local</code>, then restart <code>npm run dev</code>.
            </p>
          </div>
        ) : (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-username"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                {mode === "supabase" ? "Administrator Email" : "Username"}
              </label>
              <input
                id="admin-username"
                required
                type={mode === "supabase" ? "email" : "text"}
                autoComplete="username"
                placeholder={mode === "supabase" ? "admin@icdcs.lk" : "Enter admin username"}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-icdcs-navy outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  required
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-4 pr-11 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-icdcs-navy outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-icdcs-navy hover:bg-icdcs-navy-light text-white font-semibold text-sm shadow-md disabled:opacity-60 transition-colors"
            >
              <Lock className="w-4 h-4" />
              {loading ? "Signing in..." : "Sign In Securely"}
            </button>
          </form>
        )}

        <div className="pt-2 border-t border-slate-100 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-icdcs-navy"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
