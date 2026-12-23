"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import {
  ArrowUp,
  ArrowUpRight,
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  CheckCircle2,
  ShieldCheck,
  UserCheck,
  Store,
  FileCheck2,
  Package,
  HeartPulse,
  Sparkles,
  Bandage,
  Thermometer,
  CalendarCheck,
  Compass,
} from "lucide-react";
import { PublicStoreSettings, Pharmacist } from "@/types/database";
import { Lang } from "@/lib/i18n";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

interface HomeProfileProps {
  store: PublicStoreSettings;
  pharmacist: Pharmacist;
}

export default function HomeProfile({ store, pharmacist }: HomeProfileProps) {
  const [lang, setLang] = useState<Lang>("en");
  const [showTop, setShowTop] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.registerPlugin(ScrollTrigger);

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-welcome", { y: 14, duration: 0.55, clearProps: "transform" })
        .from(".hero-brand", { y: 20, duration: 0.65, clearProps: "transform" }, "-=0.3")
        .from(".hero-desc", { y: 14, duration: 0.55, clearProps: "transform" }, "-=0.35")
        .from(".hero-ctas", { y: 12, duration: 0.5, clearProps: "transform" }, "-=0.35")
        .from(".hero-img-scale", { scale: 1.03, duration: 0.9, ease: "power2.out", clearProps: "transform" }, 0);
    },
    { scope: containerRef }
  );

  const hasVerifiedLicense =
    store.license_number &&
    !store.license_number.toUpperCase().includes("PENDING");

  const openWhatsApp = () => {
    const text = `Hello ${store.name}, I would like to connect with the pharmacy.`;
    window.open(
      `https://wa.me/${store.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <MotionConfig reducedMotion="user">
    <div ref={containerRef} className="min-h-screen flex flex-col bg-alabaster text-espresso">
      <SiteHeader
        store={store}
        lang={lang}
        onToggleLang={() => setLang(lang === "en" ? "hi" : "en")}
      />

      <main className="flex-1">
        {/* 1. SPLIT HERO WITH CURVED ORGANIC IMAGE */}
        <section className="bg-[#EDF8FD] text-[#142C43] border-b border-[#C8E2F0] overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
            {/* Left (~45%): Text & Pill CTAs */}
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#C8E2F0] text-xs font-mono uppercase tracking-[0.15em] text-[#073B70] font-medium">
                <span className="w-2 h-2 rounded-full bg-[#1687C9]" />
                {store.name}
              </div>

              <h1 className="font-sans font-semibold text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-[3.15rem] leading-[1.1] tracking-[-0.02em]">
                <span className="hero-welcome inline-block text-[#142C43]">Welcome to</span>
                <br />
                <span className="hero-brand inline-block text-[#073B70]">{store.name}</span>
              </h1>

              <p className="hero-desc text-[#526A7D] text-sm sm:text-base max-w-lg leading-relaxed">
                Your neighbourhood medical store for everyday medicines and
                healthcare essentials. We are here to help you with the care and
                products you need.
              </p>

              <div className="hero-ctas pt-1 flex flex-wrap items-center gap-3">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#073B70] text-white border border-[#073B70] text-xs sm:text-sm font-semibold hover:bg-[#052D56] hover:-translate-y-0.5 transition-all duration-250"
                >
                  Explore Our Store
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white text-[#073B70] border border-[#073B70] text-xs sm:text-sm font-semibold hover:bg-[#DFF3FC] hover:-translate-y-0.5 transition-all duration-250"
                >
                  Contact Us
                </Link>
              </div>
            </div>

            {/* Right (~55%): Large Curved Pharmacy Interior Photograph */}
            <div className="lg:col-span-7">
              <div className="relative aspect-[4/3] lg:aspect-[16/10] w-full overflow-hidden rounded-3xl lg:rounded-r-3xl lg:[clip-path:ellipse(92%_110%_at_92%_50%)] bg-white shadow-sm">
                <Image
                  src="/images/pharmacy-hero-blue.jpg"
                  alt="Chandravati Devi Medical Store interior"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="hero-img-scale object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* 2. HERO INFORMATION STRIP */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
            <div className="bg-[#DFF3FC] border border-[#C8E2F0] rounded-2xl px-5 py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { icon: ShieldCheck, title: "Genuine Medicines", desc: "Sourced from authorised distributors" },
                { icon: FileCheck2, title: "Prescription Support", desc: "Careful counter verification" },
                { icon: HeartPulse, title: "Healthcare Essentials", desc: "Daily wellness & first aid" },
                { icon: UserCheck, title: "Customer Assistance", desc: "Helpful guidance at the counter" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white text-[#073B70] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#073B70]">{item.title}</p>
                      <p className="text-xs text-[#526A7D]">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 1.5. THREE INFORMATION CARDS (Immediately Below Hero) */}
        <section className="border-b border-[#C8E2F0] bg-[#EDF8FD]">
          <div className="info-cards-grid max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="info-card border border-[#D5E7F1] bg-white p-6 sm:p-7 rounded-[20px] flex flex-col justify-between space-y-6 shadow-xs">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#DFF3FC] text-[#073B70] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#073B70]">
                    RETAIL DRUG LICENCE
                  </span>
                </div>
                <h3 className="font-sans font-semibold text-xl sm:text-2xl text-[#073B70]">
                  {hasVerifiedLicense ? store.license_number : "Pending Verification"}
                </h3>
                <p className="text-sm text-[#526A7D] leading-relaxed">
                  Operating as a general retail medical store under applicable
                  drug licensing requirements in Uttar Pradesh.
                </p>
              </div>
              <Link
                href="/drug-licence"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#073B70] text-white border border-[#073B70] text-sm font-semibold hover:bg-[#052D56] hover:-translate-y-0.5 transition-all duration-250"
              >
                View Licence Details →
              </Link>
            </div>

            <div className="info-card border border-[#D5E7F1] bg-white p-6 sm:p-7 rounded-[20px] flex flex-col justify-between space-y-6 shadow-xs">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#DFF3FC] text-[#073B70] flex items-center justify-center shrink-0">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#073B70]">
                    REGISTERED PHARMACIST
                  </span>
                </div>
                <h3 className="font-sans font-semibold text-xl sm:text-2xl text-[#073B70]">
                  {pharmacist.name}
                </h3>
                <p className="text-sm text-[#526A7D] leading-relaxed">
                  Qualified pharmacy professional overseeing prescription
                  verification, responsible medicine dispensing, and proper
                  medicine storage.
                </p>
              </div>
              <Link
                href="/pharmacist"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#073B70] text-white border border-[#073B70] text-sm font-semibold hover:bg-[#052D56] hover:-translate-y-0.5 transition-all duration-250"
              >
                Pharmacist Profile →
              </Link>
            </div>

            <div className="info-card border border-[#D5E7F1] bg-white p-6 sm:p-7 rounded-[20px] flex flex-col justify-between space-y-6 shadow-xs">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#DFF3FC] text-[#073B70] flex items-center justify-center shrink-0">
                    <Store className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#073B70]">
                    ABOUT OUR STORE
                  </span>
                </div>
                <h3 className="font-sans font-semibold text-xl sm:text-2xl text-[#073B70]">
                  {store.name}
                </h3>
                <p className="text-sm text-[#526A7D] leading-relaxed">
                  A general retail medical store dedicated to everyday
                  medicines, healthcare essentials, and helpful customer
                  service.
                </p>
              </div>
              <Link
                href="/about"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#073B70] text-white border border-[#073B70] text-sm font-semibold hover:bg-[#052D56] hover:-translate-y-0.5 transition-all duration-250"
              >
                Visit Store Details →
              </Link>
            </div>
          </div>
        </section>

        {/* 3. STORE INFORMATION SECTION */}
        <section className="border-b border-[#C8E2F0] bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#1687C9]">
                Store Information
              </span>
              <h2 className="font-sans font-semibold text-3xl sm:text-4xl text-[#073B70]">
                {store.name}
              </h2>
              <p className="text-sm sm:text-base text-[#526A7D] leading-relaxed">
                A general retail medical store focused on clear customer
                assistance, organised counter service, and everyday healthcare
                support.
              </p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm border-t lg:border-t-0 lg:border-l border-[#C8E2F0] pt-6 lg:pt-0 lg:pl-10">
              <div>
                <span className="block text-xs font-mono text-[#526A7D]">Establishment Type</span>
                <span className="text-[#142C43] font-medium">General Retail Medical Store</span>
              </div>
              <div>
                <span className="block text-xs font-mono text-[#526A7D]">Contact Numbers</span>
                <div className="font-mono text-[#142C43] flex flex-wrap gap-x-3 gap-y-1">
                  <a href="tel:+918172957977" className="hover:text-[#073B70] underline">+91 81729 57977</a>
                  <a href="tel:+919936774519" className="hover:text-[#073B70] underline">+91 99367 74519</a>
                </div>
              </div>
              <div>
                <span className="block text-xs font-mono text-[#526A7D]">Opening Hours</span>
                <span className="font-mono text-[#142C43]">Open 24 Hours</span>
              </div>
              <div>
                <span className="block text-xs font-mono text-[#526A7D]">Store Address</span>
                <span className="text-[#142C43]">{store.address}</span>
              </div>
            </div>
          </div>
        </section>

        {/* 4. SERVICES SECTION (Compact Rounded Cards) */}
        <section className="border-b border-[#C8E2F0] bg-[#EDF8FD]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 space-y-8">
            <div className="space-y-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#1687C9]">
                Our Services
              </span>
              <h2 className="font-sans font-semibold text-3xl sm:text-4xl text-[#073B70]">
                Pharmacy services for everyday care
              </h2>
            </div>

            <div className="services-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                {
                  icon: FileCheck2,
                  title: "Prescription Medicines",
                  desc: "Medicines provided against a valid prescription.",
                },
                {
                  icon: Sparkles,
                  title: "Daily Healthcare",
                  desc: "Everyday healthcare and personal care products.",
                },
                {
                  icon: Bandage,
                  title: "First Aid Products",
                  desc: "Basic first aid and wound care essentials.",
                },
                {
                  icon: HeartPulse,
                  title: "Healthcare Essentials",
                  desc: "Useful health and wellness products.",
                },
                {
                  icon: UserCheck,
                  title: "Pharmacist Assistance",
                  desc: "Help with prescription and medicine-related queries.",
                },
                {
                  icon: Package,
                  title: "Well-Organised Medicines",
                  desc: "Medicines arranged for easy identification.",
                },
              ].map((service) => {
                const Icon = service.icon;
                return (
                  <div
                    key={service.title}
                    className="service-card group bg-white border border-[#C8E2F0] rounded-[20px] p-6 flex items-start gap-4 shadow-xs hover:-translate-y-1 hover:shadow-md transition-all duration-250 h-full"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#DFF3FC] text-[#073B70] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-sans font-semibold text-base text-[#073B70]">
                        {service.title}
                      </h3>
                      <p className="text-sm text-[#526A7D] leading-relaxed">
                        {service.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. OUR STORE STANDARDS */}
        <section className="border-b border-[#C8E2F0] bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-8">
            <div className="space-y-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#1687C9]">
                Our Store Standards
              </span>
              <h2 className="font-sans font-semibold text-3xl sm:text-4xl text-[#073B70]">
                Disciplined handling &amp; counter care
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 text-sm">
              {[
                { icon: Thermometer, title: "Proper Medicine Storage", desc: "Clean, organised storage away from heat and direct light." },
                { icon: CalendarCheck, title: "Batch & Expiry Checks", desc: "Regular shelf checks for batch and expiry dates." },
                { icon: FileCheck2, title: "Prescription Verification", desc: "Careful counter review before dispensing Rx medicines." },
                { icon: ShieldCheck, title: "Responsible Dispensing", desc: "Clear separation of prescription and OTC items." },
                { icon: Package, title: "Organised Inventory", desc: "Structured arrangement for accurate retrieval." },
              ].map((std) => {
                const Icon = std.icon;
                return (
                  <div key={std.title} className="border-t border-[#C8E2F0] pt-4 space-y-2">
                    <Icon className="w-4 h-4 text-[#073B70]" />
                    <h3 className="font-semibold text-[#142C43]">{std.title}</h3>
                    <p className="text-xs text-[#526A7D] leading-relaxed">{std.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. WHY VISIT OUR STORE? */}
        <section className="border-b border-[#C8E2F0] bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#1687C9]">
              Why Visit Our Store?
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
              {[
                "Convenient store location",
                "Customer-focused assistance",
                "Organised pharmacy services",
                "Healthcare essentials under one roof",
              ].map((reason) => (
                <div
                  key={reason}
                  className="border-t border-[#C8E2F0] pt-4 flex items-start gap-2.5 text-base text-[#142C43]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#073B70] shrink-0 mt-1" />
                  <span>{reason}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. OPENING HOURS & LOCATION */}
        <section className="border-b border-[#C8E2F0] bg-[#EDF8FD]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#1687C9]">
                Opening Hours &amp; Location
              </span>
              <h2 className="font-sans font-semibold text-3xl sm:text-4xl text-[#073B70]">
                Visit {store.name}
              </h2>
              <p className="text-sm sm:text-base text-[#526A7D] flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#073B70] shrink-0 mt-1" />
                <span>{store.address}</span>
              </p>
              <div className="space-y-1.5 text-sm pt-2">
                {Object.entries(store.opening_hours).map(([days, hours]) => (
                  <div key={days} className="flex justify-between max-w-xs">
                    <span className="text-[#526A7D]">{days}</span>
                    <span className="font-mono text-[#142C43]">{hours}</span>
                  </div>
                ))}
              </div>
              <div className="pt-3 flex flex-wrap gap-3">
                <a
                  href={`tel:${store.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#073B70] text-white text-sm font-semibold hover:bg-[#052D56] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Call Now
                </a>
                <button
                  type="button"
                  onClick={openWhatsApp}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#073B70] border border-[#073B70] text-sm font-semibold hover:bg-[#DFF3FC] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </button>
                <a
                  href={store.maps_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#C8E2F0] text-[#073B70] text-sm font-semibold hover:border-[#073B70] transition-colors"
                >
                  <Compass className="w-4 h-4" />
                  Get Directions
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 border border-[#C8E2F0] bg-white rounded-3xl min-h-[240px] flex flex-col items-center justify-center p-8 text-center space-y-3">
              <MapPin className="w-7 h-7 text-[#073B70]" />
              <p className="font-sans font-medium text-lg text-[#142C43]">{store.address}</p>
              <a
                href={store.maps_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono underline text-[#073B70] hover:text-[#1687C9]"
              >
                Open in Google Maps →
              </a>
            </div>
          </div>
        </section>

        {/* 9. FINAL CONTACT SECTION */}
        <section className="bg-[#DFF3FC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1">
              <h2 className="font-sans font-semibold text-3xl text-[#073B70]">
                Need assistance? We&apos;re here to help.
              </h2>
              <p className="text-sm text-[#526A7D]">
                Reach out by phone, WhatsApp, or visit our store counter.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={`tel:${store.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#073B70] border border-[#073B70] text-sm font-semibold hover:bg-[#EDF8FD]"
              >
                <Phone className="w-4 h-4" />
                Call
              </a>
              <button
                type="button"
                onClick={openWhatsApp}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#073B70] text-white text-sm font-semibold hover:bg-[#052D56]"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </button>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#C8E2F0] text-[#073B70] text-sm font-semibold hover:border-[#073B70]"
              >
                Visit Store
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter store={store} />

      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="fixed bottom-6 right-6 z-40 w-10 h-10 rounded-full bg-[#073B70] text-white shadow-md flex items-center justify-center hover:bg-[#052D56] hover:-translate-y-0.5 transition-all"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
    </MotionConfig>
  );
}
