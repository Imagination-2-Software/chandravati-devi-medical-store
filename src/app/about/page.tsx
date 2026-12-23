import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  Package,
  HeartPulse,
  Store,
  UserCheck,
} from "lucide-react";
import { getStorefrontData } from "@/lib/data/storefront";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import AboutAnimatedSection from "@/components/AboutAnimatedSection";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Our Store — Chandravati Devi Medical Store",
  description:
    "Welcome to Chandravati Devi Medical Store — a general retail medical store providing medicines and everyday healthcare products.",
};

export default async function AboutPage() {
  const { store } = await getStorefrontData();

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#142C43]">
      <SiteHeader store={store} />

      <main className="flex-1">
        <AboutAnimatedSection>
        <section className="border-b border-[#C8E2F0] bg-[#EDF8FD]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left: Pharmacy Interior Photograph */}
            <div className="lg:col-span-5">
              <div className="about-image relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-white border border-[#C8E2F0] shadow-xs group">
                <Image
                  src="/images/pharmacy-hero-blue.jpg"
                  alt="Chandravati Devi Medical Store interior shelves and counter"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover group-hover:scale-[1.025] transition-transform duration-700"
                />
              </div>
            </div>

            {/* Right: Heading, 4 Paragraphs, Highlights, Pill Labels & CTA */}
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-2">
                <span className="about-label inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-[#1687C9]">
                  ABOUT OUR MEDICAL STORE
                </span>
                <h1 className="about-heading font-sans font-semibold text-3xl sm:text-4xl text-[#073B70]">
                  A Medical Store You Can Trust
                </h1>
              </div>

              <div className="space-y-3 text-sm sm:text-base text-[#526A7D] leading-relaxed">
                <p className="about-para">
                  Welcome to {store.name}. We are a general retail medical store
                  providing medicines and everyday healthcare products.
                </p>
                <p className="about-para">
                  We understand that finding the right healthcare products is
                  important. That is why we aim to keep our store organised and
                  make it easy for customers to find the products they need.
                </p>
                <p className="about-para">
                  From prescription medicines to daily healthcare and first aid
                  products, we aim to serve our customers with care and
                  attention.
                </p>
                <p className="about-para">
                  Our goal is to provide a clean, friendly and helpful store
                  experience for every visitor. Whether you visit us for regular
                  medicines or basic healthcare needs, our team is here to
                  assist you.
                </p>
              </div>

              {/* Four Store Highlights */}
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    icon: Package,
                    title: "Everyday Medicines",
                    desc: "Medicines for common healthcare needs.",
                  },
                  {
                    icon: HeartPulse,
                    title: "Healthcare Products",
                    desc: "Useful products for daily care.",
                  },
                  {
                    icon: Store,
                    title: "Clean & Organised Store",
                    desc: "A neat and organised shopping environment.",
                  },
                  {
                    icon: UserCheck,
                    title: "Helpful Assistance",
                    desc: "Support in finding the products you need.",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="about-feature group flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#DFF3FC] text-[#073B70] flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#142C43]">
                          {item.title}
                        </p>
                        <p className="text-xs text-[#526A7D]">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Four Service Pill Labels */}
              <div className="pt-1 flex flex-wrap gap-2">
                {[
                  "Prescription Medicines",
                  "Daily Healthcare",
                  "First Aid Products",
                  "Customer Support",
                ].map((label) => (
                  <span
                    key={label}
                    className="px-3.5 py-1.5 rounded-full bg-white border border-[#C8E2F0] text-xs font-medium text-[#073B70]"
                  >
                    {label}
                  </span>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  href="/dispensary"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#073B70] text-white border border-[#073B70] text-sm font-semibold hover:bg-[#052D56] hover:-translate-y-0.5 transition-all duration-250"
                >
                  Explore Our Dispensary →
                </Link>
              </div>
            </div>
          </div>
        </section>
        </AboutAnimatedSection>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#1687C9]">
            Our Commitment
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
            {[
              "Responsible Medicine Dispensing",
              "Prescription Verification",
              "Proper Medicine Storage",
              "Customer Assistance",
            ].map((commitment) => (
              <div
                key={commitment}
                className="border-t border-[#C8E2F0] pt-4 flex items-start gap-2.5 text-base text-[#142C43]"
              >
                <CheckCircle2 className="w-4 h-4 text-[#073B70] shrink-0 mt-1" />
                <span>{commitment}</span>
              </div>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter store={store} />
    </div>
  );
}
