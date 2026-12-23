import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageCircle, Phone, ShieldCheck, Thermometer, PackageCheck, FileCheck2 } from "lucide-react";
import { getStorefrontData } from "@/lib/data/storefront";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Inside Our Dispensary — Chandravati Devi Medical Store",
  description:
    "How we handle, store, and verify medicines at Chandravati Devi Medical Store.",
};

export default async function DispensaryPage() {
  const { store } = await getStorefrontData();

  return (
    <div className="min-h-screen flex flex-col bg-alabaster text-espresso">
      <SiteHeader store={store} />

      <main className="flex-1">
        <section className="border-b border-hairline bg-ivory/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-forest/60" />
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-forest">
                  Inside Our Dispensary
                </span>
              </div>
              <h1 className="font-[family-name:var(--font-hero)] font-normal text-4xl sm:text-5xl lg:text-[3.5rem] text-espresso leading-[1.06]">
                Precision at the counter, care in every shelf.
              </h1>
              <p className="text-umber text-base sm:text-lg leading-relaxed">
                Our dispensary is structured around disciplined pharmaceutical
                handling—from verifying incoming batches and maintaining clean
                shelf organisation to reviewing every prescription before
                dispensing.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/medicines"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-forest text-alabaster text-sm font-semibold hover:opacity-95"
                >
                  Check Medicine Availability <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/5] max-w-md mx-auto lg:ml-auto overflow-hidden rounded-3xl">
                <Image
                  src="/assets/dispensary-editorial.jpg"
                  alt="Dispensary formulations and botanicals"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-hairline bg-alabaster">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-8">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-forest">
                How We Handle Medicines
              </span>
              <h2 className="font-[family-name:var(--font-hero)] font-normal text-3xl sm:text-4xl text-espresso mt-1">
                From supplier receipt to counter readiness
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  step: "01",
                  title: "Sourcing & Supplier Checks",
                  desc: "Medicines are procured through authorised pharmaceutical distributors.",
                },
                {
                  step: "02",
                  title: "Packaging Verification",
                  desc: "Each incoming pack is inspected for intact seals and legible labelling.",
                },
                {
                  step: "03",
                  title: "Batch & Expiry Checks",
                  desc: "Batch numbers and expiry dates are recorded and monitored.",
                },
                {
                  step: "04",
                  title: "Inventory Organisation",
                  desc: "Formulations are arranged by category and strength for accurate retrieval.",
                },
              ].map((item) => (
                <div key={item.step} className="border-t border-hairline pt-4 space-y-2">
                  <span className="font-mono text-xs text-forest">{item.step}</span>
                  <h3 className="font-[family-name:var(--font-hero)] text-2xl text-espresso">
                    {item.title}
                  </h3>
                  <p className="text-sm text-umber leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-hairline bg-ivory/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
                <Image
                  src="/images/apothecary-shelves.jpg"
                  alt="Organised pharmacy shelves and clinical storage"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-forest">
                Storage &amp; Care
              </span>
              <h2 className="font-[family-name:var(--font-hero)] font-normal text-3xl sm:text-4xl text-espresso">
                Controlled storage, expiry monitoring &amp; stock rotation
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 text-sm">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-espresso font-medium">
                    <Thermometer className="w-4 h-4 text-forest" />
                    Temperature-Sensitive Handling
                  </div>
                  <p className="text-umber leading-relaxed">
                    Products requiring cool storage are kept in dedicated
                    refrigerated units away from direct light and heat.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-espresso font-medium">
                    <PackageCheck className="w-4 h-4 text-forest" />
                    Expiry &amp; Stock Rotation
                  </div>
                  <p className="text-umber leading-relaxed">
                    Shelves follow first-expiry-first-out rotation with regular
                    checks to remove near-expiry stock.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-hairline bg-alabaster">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-amber font-mono text-[11px] uppercase tracking-[0.22em]">
                <FileCheck2 className="w-4 h-4" />
                Prescription Handling
              </div>
              <h2 className="font-[family-name:var(--font-hero)] text-3xl text-espresso">
                Reviewed at the counter before dispensing
              </h2>
              <p className="text-sm sm:text-base text-umber leading-relaxed">
                Every prescription is reviewed by the pharmacist to verify the
                medicine name, strength, and dosage form. Prescription-only
                medicines are never dispensed without a valid doctor&apos;s
                prescription.
              </p>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-forest font-mono text-[11px] uppercase tracking-[0.22em]">
                <ShieldCheck className="w-4 h-4" />
                Rx &amp; OTC Separation
              </div>
              <h2 className="font-[family-name:var(--font-hero)] text-3xl text-espresso">
                Clear distinction for patient safety
              </h2>
              <p className="text-sm sm:text-base text-umber leading-relaxed">
                Over-the-counter essentials and prescription-required therapies
                are clearly separated in our inventory and counter workflow. We
                do not provide medical diagnosis or dosage recommendations.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-mint/55">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1">
              <h2 className="font-[family-name:var(--font-hero)] text-3xl text-espresso">
                Need Assistance?
              </h2>
              <p className="text-sm text-umber">
                Contact our pharmacy for medicine availability and general
                enquiries.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${store.whatsapp}?text=${encodeURIComponent(
                  `Hello ${store.name}, I have a medicine availability enquiry.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-forest text-alabaster text-sm font-semibold hover:opacity-95"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Enquiry
              </a>
              <Link
                href="/hours-map"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-alabaster text-espresso border border-espresso/25 text-sm font-semibold hover:border-espresso"
              >
                <Phone className="w-4 h-4 text-forest" />
                Store Contact
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter store={store} />
    </div>
  );
}
