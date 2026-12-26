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
        <section className="border-b border-[#C8E2F0] bg-[#EDF8FD] lg:min-h-[calc(100svh-80px)] lg:flex lg:items-center">
          <div className="max-w-7xl mx-auto w-full px-4 min-[375px]:px-5 sm:px-6 md:px-8 py-7 sm:py-9 lg:py-6 grid grid-cols-1 lg:grid-cols-[45%_1fr] gap-5 sm:gap-6 lg:gap-x-10 lg:gap-y-3 items-center">
            {/* Heading: First on mobile, top-right on desktop */}
            <div className="order-1 lg:col-start-2 lg:row-start-1 lg:self-end space-y-1">
              <span className="about-label inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#1687C9]">
                About Our Medical Store
              </span>
              <h1 className="about-heading font-sans font-bold text-2xl sm:text-3xl lg:text-[34px] text-[#073B70] leading-tight">
                A Medical Store You Can Trust
              </h1>
            </div>

            {/* Left (45% on desktop): Pharmacy Interior Photograph, second on mobile */}
            <div className="order-2 lg:col-start-1 lg:row-start-1 lg:row-span-2 lg:self-center">
              <div className="about-image relative aspect-[4/3] max-h-[260px] sm:max-h-[340px] lg:max-h-[440px] w-full overflow-hidden rounded-2xl bg-white border border-[#C8E2F0] shadow-xs group">
                <Image
                  src="/images/pharmacy-hero-blue.jpg"
                  alt="Chandravati Devi Medical Store interior shelves and counter"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-700"
                />
              </div>
            </div>

            {/* Right (55% on desktop): Consolidated Description, Highlights & CTA */}
            <div className="order-3 lg:col-start-2 lg:row-start-2 lg:self-start space-y-4">
              <div className="space-y-2.5 text-sm sm:text-[15px] text-[#526A7D] leading-relaxed">
                <p className="about-para">
                  Welcome to {store.name}. We are a general retail medical store
                  providing prescription medicines, everyday healthcare products,
                  and first aid essentials.
                </p>
                <p className="about-para">
                  Our store is kept clean and well-organised so you can easily
                  find what you need, with helpful assistance from our team for
                  your regular medicines and daily care.
                </p>
              </div>

              {/* Four Store Highlights */}
              <div className="pt-1 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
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
                    <div key={item.title} className="about-feature group flex items-start gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-[#DFF3FC] text-[#073B70] flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-3.5 h-3.5" />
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

              <div className="pt-1">
                <Link
                  href="/dispensary"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#073B70] text-white border border-[#073B70] text-sm font-semibold hover:bg-[#052D56] hover:-translate-y-0.5 transition-all duration-250"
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
