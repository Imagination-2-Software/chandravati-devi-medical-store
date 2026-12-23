import type { Metadata } from "next";
import { MapPin, Phone, Clock, Mail, Compass } from "lucide-react";
import { getStorefrontData } from "@/lib/data/storefront";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Hours & Location — Chandravati Devi Medical Store",
  description:
    "Opening hours, store address, phone, WhatsApp, and Google Maps directions.",
};

export default async function HoursMapPage() {
  const { store } = await getStorefrontData();
  const mapQuery = encodeURIComponent(store.address);

  return (
    <div className="min-h-screen flex flex-col bg-[#EDF8FD] text-[#142C43]">
      <SiteHeader store={store} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Side — Store Information */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#1687C9]">
                VISIT OUR STORE
              </span>
              <h1 className="font-sans font-semibold text-3xl sm:text-4xl text-[#073B70] leading-tight">
                Come Visit {store.name}
              </h1>
            </div>

            <div className="bg-white border border-[#C8E2F0] rounded-[20px] p-5 shadow-xs space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#DFF3FC] text-[#073B70] flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <p className="text-sm sm:text-base text-[#142C43] leading-relaxed font-medium">
                  {store.address}
                </p>
              </div>

              <div className="pt-3 border-t border-[#C8E2F0] space-y-2.5 text-sm">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <a
                    href="tel:+918172957977"
                    className="flex items-center gap-2 text-[#142C43] hover:text-[#073B70]"
                  >
                    <Phone className="w-4 h-4 text-[#073B70]" />
                    <span className="font-mono underline">+91 81729 57977</span>
                  </a>
                  <a
                    href="tel:+919936774519"
                    className="flex items-center gap-2 text-[#142C43] hover:text-[#073B70]"
                  >
                    <Phone className="w-4 h-4 text-[#073B70]" />
                    <span className="font-mono underline">+91 99367 74519</span>
                  </a>
                </div>
                <a
                  href={`mailto:${store.email}`}
                  className="flex items-center gap-2 text-[#142C43] hover:text-[#073B70]"
                >
                  <Mail className="w-4 h-4 text-[#073B70]" />
                  <span className="font-mono">{store.email}</span>
                </a>
              </div>

              <div className="pt-3 border-t border-[#C8E2F0] space-y-1.5">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#526A7D]">
                  <Clock className="w-3.5 h-3.5 text-[#073B70]" />
                  Opening Hours
                </div>
                {Object.entries(store.opening_hours).map(([days, hours]) => (
                  <div key={days} className="flex justify-between text-sm">
                    <span className="text-[#526A7D]">{days}</span>
                    <span className="font-mono font-medium text-[#142C43]">
                      {hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={store.maps_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#073B70] text-white text-sm font-semibold hover:bg-[#052D56] hover:-translate-y-0.5 transition-all"
              >
                <Compass className="w-4 h-4" />
                Get Directions
              </a>
              <a
                href="tel:+918172957977"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white text-[#073B70] border border-[#073B70] text-sm font-semibold hover:bg-[#DFF3FC] transition-colors"
              >
                <Phone className="w-4 h-4" />
                Call Us
              </a>
            </div>
          </div>

          {/* Right Side — Location Map */}
          <div className="lg:col-span-7 bg-white border border-[#C8E2F0] rounded-[20px] p-4 sm:p-5 shadow-xs space-y-3">
            <div className="w-full h-[320px] sm:h-[380px] rounded-2xl overflow-hidden border border-[#C8E2F0] bg-[#EDF8FD]">
              <iframe
                title="Chandravati Devi Medical Store Location"
                src={`https://maps.google.com/maps?q=${mapQuery}&output=embed`}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="flex items-center justify-between px-1 text-xs">
              <span className="text-[#526A7D] truncate max-w-md">
                {store.address}
              </span>
              <a
                href={store.maps_url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono font-semibold text-[#073B70] hover:text-[#1687C9] underline shrink-0"
              >
                Open in Google Maps →
              </a>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter store={store} />
    </div>
  );
}
