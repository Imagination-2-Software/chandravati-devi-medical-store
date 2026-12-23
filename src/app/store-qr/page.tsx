"use client";

import React from "react";
import { Printer } from "lucide-react";
import { INITIAL_STORE_SETTINGS } from "@/lib/data/seed";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export default function StoreQrPage() {
  const store = INITIAL_STORE_SETTINGS;

  return (
    <div className="min-h-screen flex flex-col bg-alabaster text-espresso">
      <SiteHeader store={store} />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 flex flex-col items-center text-center space-y-8">
        <div className="space-y-3">
          <span className="font-mono text-xs uppercase tracking-widest text-forest">
            Billing Counter QR
          </span>
          <h1 className="font-[family-name:var(--font-hero)] font-normal text-4xl sm:text-5xl text-espresso">
            Scan to Visit {store.name}
          </h1>
          <p className="text-umber text-base max-w-lg mx-auto">
            Display this QR code at the billing counter so customers can
            quickly check medicine availability and store timings on their phone.
          </p>
        </div>

        <div className="border border-hairline bg-ivory/60 rounded-3xl p-8 sm:p-10 space-y-5 max-w-sm w-full">
          <div className="w-48 h-48 mx-auto rounded-2xl bg-alabaster border border-hairline p-4 flex items-center justify-center">
            <svg viewBox="0 0 36 36" className="w-full h-full text-espresso" aria-label="Store Website QR Code">
              <rect x="2" y="2" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2" />
              <rect x="5" y="5" width="4" height="4" fill="currentColor" />
              <rect x="24" y="2" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2" />
              <rect x="27" y="5" width="4" height="4" fill="currentColor" />
              <rect x="2" y="24" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2" />
              <rect x="5" y="27" width="4" height="4" fill="currentColor" />
              <rect x="16" y="6" width="4" height="4" fill="currentColor" />
              <rect x="16" y="16" width="4" height="4" fill="currentColor" />
              <rect x="24" y="18" width="4" height="4" fill="currentColor" />
              <rect x="16" y="26" width="6" height="4" fill="currentColor" />
              <rect x="26" y="26" width="6" height="6" fill="currentColor" />
            </svg>
          </div>
          <div className="space-y-1">
            <p className="font-semibold text-espresso">{store.name}</p>
            <p className="text-xs font-mono text-umber">{store.phone}</p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-forest text-alabaster text-sm font-semibold hover:opacity-95 transition-opacity print:hidden"
          >
            <Printer className="w-4 h-4" />
            Print QR Poster
          </button>
        </div>
      </main>

      <SiteFooter store={store} />
    </div>
  );
}
