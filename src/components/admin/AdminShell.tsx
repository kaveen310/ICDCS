"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ExternalLink,
  FileText,
  FolderKanban,
  Images,
  Landmark,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Settings,
  Shield,
  Users,
  UsersRound,
  X,
} from "lucide-react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/applications", label: "Applications", icon: Users },
  { href: "/admin/directors", label: "Directors & Board", icon: UsersRound },
  { href: "/admin/banking", label: "Cooperative Banking", icon: Landmark },
  { href: "/admin/projects", label: "Projects & Initiatives", icon: FolderKanban },
  { href: "/admin/news", label: "News & Notices", icon: FileText },
  { href: "/admin/gallery", label: "Media Gallery", icon: Images },
  { href: "/admin/messages", label: "Contact Messages", icon: Mail },
  { href: "/admin/content", label: "Site Content & Settings", icon: Settings },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
  const [authMode, setAuthMode] = useState<"supabase" | "local-auth" | null>(null);
  const [adminUser, setAdminUser] = useState<string>("");

  const isLoginPage = pathname === "/admin/login";

  useEffect(() => {
    if (isLoginPage) {
      setAuthChecked(true);
      return;
    }

    let active = true;
    (async () => {
      if (isSupabaseConfigured()) {
        const supabase = createClient();
        const {
          data: { session },
        } = await supabase.auth.getSession();
        if (!active) return;
        if (!session) {
          router.replace("/admin/login");
          return;
        }
        setAuthMode("supabase");
        setAdminUser(session.user.email || "Admin");
        setAuthChecked(true);
        return;
      }

      try {
        const res = await fetch("/api/admin/auth/session", { cache: "no-store" });
        const data = await res.json();
        if (!active) return;
        if (!data.authenticated) {
          router.replace("/admin/login");
          return;
        }
        setAuthMode("local-auth");
        setAdminUser(data.username || "Admin");
        setAuthChecked(true);
      } catch {
        if (active) router.replace("/admin/login");
      }
    })();

    return () => {
      active = false;
    };
  }, [isLoginPage, pathname, router]);

  if (isLoginPage) {
    return <div className="min-h-screen bg-slate-100">{children}</div>;
  }

  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100 text-slate-600 text-sm">
        Verifying administrator session...
      </div>
    );
  }

  const handleSignOut = async () => {
    if (authMode === "supabase") {
      const supabase = createClient();
      await supabase.auth.signOut();
    } else {
      await fetch("/api/admin/auth/logout", { method: "POST" });
    }
    router.replace("/admin/login");
  };

  return (
    <div className="min-h-screen bg-slate-100 flex overflow-x-hidden">
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 bg-icdcs-navy-dark text-slate-200 flex flex-col shrink-0 transition-transform duration-200 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="p-5 border-b border-white/10 flex items-center justify-between gap-2">
          <Link href="/admin" className="flex items-center gap-2.5">
            <img
              src="/images/icdcs-logo.jpg"
              alt="ICDCS Logo"
              className="w-10 h-10 rounded-full bg-white p-0.5 object-contain"
            />
            <div>
              <div className="font-bold text-white leading-tight text-sm">
                ICDCS Admin
              </div>
              <div className="text-[10px] text-icdcs-gold uppercase tracking-wider">
                Control Panel
              </div>
            </div>
          </Link>
          <button
            type="button"
            className="lg:hidden p-1 rounded text-slate-300 hover:bg-white/10"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  active
                    ? "bg-icdcs-gold text-icdcs-navy font-bold shadow-sm"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/10 space-y-2">
          <Link
            href="/"
            className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs font-medium text-slate-300 hover:bg-white/10 hover:text-white"
          >
            <ExternalLink className="w-4 h-4" />
            View Live Website
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-rose-200 hover:bg-icdcs-burgundy hover:text-white transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main content area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="text-sm font-bold text-icdcs-navy truncate">
              {NAV_ITEMS.find((n) =>
                n.href === "/admin"
                  ? pathname === "/admin"
                  : pathname?.startsWith(n.href)
              )?.label || "Admin Panel"}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 whitespace-nowrap">
              <Shield className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">
                Signed in as {adminUser}
              </span>
              <span className="sm:hidden">Secured</span>
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto min-w-0">
          {authMode === "local-auth" && (
            <div className="mb-6 rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs text-amber-900">
              <strong>Self-Hosted Session Auth Active:</strong> Admin access is secured via
              your server-side <code>.env.local</code> credentials and{" "}
              <code>HttpOnly</code> session cookie. Content edits currently persist in
              browser storage — configure Supabase for centralized multi-user database
              storage.
            </div>
          )}
          {children}
        </main>
      </div>
    </div>
  );
}
