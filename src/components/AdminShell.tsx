"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Pill,
  ClipboardCheck,
  MessageSquare,
  Settings,
  LogOut,
  ArrowLeft,
  Menu,
  X,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const ADMIN_NAV = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/medicines", label: "Medicines", icon: Pill },
  { href: "/admin/stock", label: "Weekly Stock", icon: ClipboardCheck },
  { href: "/admin/enquiries", label: "Enquiries", icon: MessageSquare },
  { href: "/admin/settings", label: "Store Settings", icon: Settings },
];

export default function AdminShell({
  title,
  isPreview = false,
  children,
}: {
  title: string;
  isPreview?: boolean;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSignOut = async () => {
    const supabase = createClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#EDF8FD] text-[#142C43] font-sans">
      {/* Sidebar (Desktop) */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col bg-[#073B70] text-white shrink-0">
        <div className="p-6 border-b border-white/15">
          <p className="font-semibold text-base leading-tight">
            Chandravati Devi
          </p>
          <p className="text-xs text-white/70 mt-0.5">Admin Portal</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-full text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#DFF3FC] text-[#073B70]"
                    : "text-white/85 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/15 space-y-2">
          <Link
            href="/"
            className="flex items-center gap-2 px-4 py-2 rounded-full text-xs text-white/80 hover:bg-white/10"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Storefront
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="w-full flex items-center gap-2 px-4 py-2 rounded-full text-xs text-white/80 hover:bg-white/10"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile Top Bar */}
      <header className="lg:hidden bg-[#073B70] text-white px-4 h-14 flex items-center justify-between sticky top-0 z-30">
        <span className="font-semibold text-sm">Admin Portal — {title}</span>
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="p-1.5 rounded-full border border-white/30"
          aria-label="Toggle admin menu"
        >
          {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </header>

      {mobileOpen && (
        <div className="lg:hidden bg-[#073B70] text-white px-4 py-3 space-y-1 border-b border-white/15">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-4 py-2 rounded-full text-sm ${
                  active ? "bg-[#DFF3FC] text-[#073B70]" : "text-white/85"
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
          <button
            type="button"
            onClick={handleSignOut}
            className="w-full flex items-center gap-3 px-4 py-2 text-sm text-white/80"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-8 max-w-6xl w-full mx-auto space-y-6">
        <div className="flex items-center justify-between border-b border-[#C8E2F0] pb-4">
          <h1 className="font-sans font-semibold text-2xl sm:text-3xl text-[#073B70]">
            {title}
          </h1>
          <Link
            href="/"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-[#073B70] hover:underline"
          >
            View Storefront →
          </Link>
        </div>
        {isPreview && (
          <div className="p-3.5 rounded-2xl bg-[#DFF3FC] border border-[#C8E2F0] text-xs text-[#073B70] font-medium">
            Development UI Preview Mode — Read-only preview. Database mutations
            are disabled without an authenticated admin session.
          </div>
        )}
        {children}
      </main>
    </div>
  );
}
