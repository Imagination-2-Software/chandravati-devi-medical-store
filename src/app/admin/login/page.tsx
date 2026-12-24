"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, AlertCircle, ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const supabase = createClient();
    if (!supabase) {
      setError("Supabase is not configured in environment variables.");
      setLoading(false);
      return;
    }

    const { error: authError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (authError) {
      setError(authError.message);
      setLoading(false);
      return;
    }

    const { data: isAdmin, error: roleError } = await supabase.rpc("is_admin");
    if (roleError || !isAdmin) {
      await supabase.auth.signOut();
      setError("Access denied. This account is not authorized as an administrator.");
      setLoading(false);
      return;
    }

    router.push("/admin/dashboard");
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-[#EDF8FD] text-[#142C43] flex flex-col items-center justify-center p-4 font-sans">
      <div className="w-full max-w-md bg-white border border-[#C8E2F0] rounded-[20px] p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex items-center justify-between">
          <div className="w-10 h-10 rounded-xl bg-[#DFF3FC] text-[#073B70] flex items-center justify-center">
            <Lock className="w-5 h-5" />
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#526A7D] hover:text-[#073B70]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Storefront
          </Link>
        </div>

        <div className="space-y-1">
          <h1 className="font-semibold text-2xl text-[#073B70]">
            Admin Portal Sign In
          </h1>
          <p className="text-sm text-[#526A7D]">
            Chandravati Devi Medical Store — Authorized staff only.
          </p>
        </div>

        {error && (
          <div className="p-3.5 rounded-2xl bg-[#EDF8FD] border border-red-300 text-red-700 text-xs flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-mono text-[#526A7D] mb-1">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-full border border-[#C8E2F0] bg-[#EDF8FD]/50 px-4 py-2.5 text-sm focus:outline-none focus:border-[#073B70]"
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-[#526A7D] mb-1">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-full border border-[#C8E2F0] bg-[#EDF8FD]/50 px-4 py-2.5 text-sm focus:outline-none focus:border-[#073B70]"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-full bg-[#073B70] text-white text-sm font-semibold hover:bg-[#052D56] disabled:opacity-50 transition-colors"
          >
            {loading ? "Verifying..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
