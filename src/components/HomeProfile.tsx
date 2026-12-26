"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import {
  ArrowUp,
  ArrowUpRight,
  Award,
  Calendar,
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  Compass,
  ShieldCheck,
  UserCheck,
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
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-brand", { y: 14, duration: 0.55, clearProps: "transform" })
        .from(".hero-desc", { y: 10, duration: 0.45, clearProps: "transform" }, "-=0.3")
        .from(".hero-ctas", { y: 8, duration: 0.4, clearProps: "transform" }, "-=0.25");
    },
    { scope: containerRef }
  );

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
      <div ref={containerRef} className="min-h-screen flex flex-col bg-white text-[#142C43]">
        <SiteHeader
          store={store}
          lang={lang}
          onToggleLang={() => setLang(lang === "en" ? "hi" : "en")}
        />

        <main className="flex-1">
          {/* 1. EDITORIAL SPLIT HERO */}
          <section className="relative bg-[#EDF8FD] border-b border-[#C8E2F0] overflow-hidden">
            {/* Element 3: Bottom Medical Wave Decoration */}
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute inset-x-0 bottom-0 h-20 sm:h-24 z-0 overflow-hidden"
            >
              <svg
                viewBox="0 0 1440 120"
                fill="none"
                preserveAspectRatio="none"
                className="w-full h-full"
              >
                <motion.path
                  d="M0,78 C240,115 480,32 720,68 C960,104 1200,36 1440,72 L1440,120 L0,120 Z"
                  fill="#DFF3FC"
                  fillOpacity="0.65"
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.path
                  d="M0,92 C300,52 600,112 900,76 C1140,48 1320,88 1440,82 L1440,120 L0,120 Z"
                  fill="#CFEAFB"
                  fillOpacity="0.45"
                  animate={{ y: [0, 3, 0] }}
                  transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                />
                <path
                  d="M0,66 C260,102 520,26 780,62 C1040,98 1260,40 1440,66"
                  stroke="#9CCBE8"
                  strokeWidth="1"
                  strokeOpacity="0.55"
                />
                <path
                  d="M0,84 C280,46 580,106 880,70 C1120,42 1300,84 1440,76"
                  stroke="#9CCBE8"
                  strokeWidth="0.9"
                  strokeOpacity="0.4"
                />
              </svg>

              {/* Floating Capsule Icon */}
              <motion.svg
                viewBox="0 0 48 48"
                fill="none"
                className="hidden sm:block absolute left-[7%] bottom-3 w-10 h-10 text-[#1F5F99]"
                animate={{ y: [0, -4, 0], rotate: [-4, 4, -4] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                <g transform="rotate(-35 24 24)">
                  <rect
                    x="15"
                    y="6"
                    width="18"
                    height="36"
                    rx="9"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                  <line
                    x1="15"
                    y1="24"
                    x2="33"
                    y2="24"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                </g>
              </motion.svg>

              {/* Heartbeat/ECG Line + Medical Cross */}
              <svg
                viewBox="0 0 220 48"
                fill="none"
                className="hidden sm:block absolute left-[28%] lg:left-[26%] bottom-3 w-48 h-11 text-[#1F5F99]"
              >
                <motion.path
                  d="M4 26 H46 L54 16 L62 36 L70 10 L78 32 L84 26 H132"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0.4 }}
                  animate={{ pathLength: 1, opacity: 0.9 }}
                  transition={{ duration: 1.6, ease: "easeInOut" }}
                />
                <motion.path
                  d="M150 14 H160 V22 H168 V32 H160 V40 H150 V32 H142 V22 H150 Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                  animate={{ opacity: [0.45, 0.95, 0.45] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                />
              </svg>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4 relative">
                {/* Element 2: Medical Hexagon Pattern */}
                <motion.svg
                  aria-hidden="true"
                  viewBox="0 0 120 96"
                  fill="none"
                  className="pointer-events-none select-none hidden sm:block absolute -top-4 right-0 lg:right-2 w-24 h-20 text-[#7CBCE3]"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                >
                  <motion.polygon
                    points="34,12 52,22 52,42 34,52 16,42 16,22"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    animate={{ opacity: [0.45, 0.85, 0.45] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <path
                    d="M34 25 V39 M27 32 H41"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    opacity="0.7"
                  />
                  <motion.polygon
                    points="74,8 88,16 88,32 74,40 60,32 60,16"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    animate={{ opacity: [0.35, 0.75, 0.35] }}
                    transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                  />
                  <motion.polygon
                    points="64,44 82,54 82,74 64,84 46,74 46,54"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    animate={{ opacity: [0.3, 0.7, 0.3] }}
                    transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1.4 }}
                  />
                </motion.svg>

                <h1 className="hero-brand font-sans font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] tracking-tight text-[#073B70] pr-16 sm:pr-24">
                  {store.name}
                </h1>

                <p className="hero-desc text-[#526A7D] text-sm sm:text-base max-w-lg leading-relaxed">
                  Your neighbourhood retail medical store for everyday medicines,
                  prescription dispensing, and healthcare essentials.
                </p>

                <div className="hero-ctas pt-1 flex flex-wrap items-center gap-3">
                  <Link
                    href="/medicines"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#073B70] text-white text-sm font-semibold hover:bg-[#052D56] transition-colors"
                  >
                    Browse Medicines
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#073B70] border border-[#C8E2F0] text-sm font-semibold hover:border-[#073B70] transition-colors"
                  >
                    Contact &amp; Hours
                  </Link>
                </div>

                <div className="pt-3 border-t border-[#C8E2F0] flex flex-col gap-1.5 text-xs text-[#526A7D]">
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#073B70] shrink-0" />
                    <span>{store.address}</span>
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#073B70] shrink-0" />
                    <span>Open 24 Hours (24/7)</span>
                  </span>
                </div>
              </div>

              <div className="lg:col-span-7 relative">
                <div className="relative aspect-[4/3] lg:aspect-[16/10] w-full overflow-hidden rounded-2xl lg:[clip-path:ellipse(92%_110%_at_92%_50%)] bg-white">
                  <Image
                    src="/images/pharmacy-hero-blue.jpg"
                    alt="Chandravati Devi Medical Store interior"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-center"
                  />
                </div>

                {/* Element 4: Open 24 Hours Circular Badge */}
                <div className="absolute bottom-3 left-3 sm:bottom-5 sm:left-4 lg:bottom-6 lg:-left-4 z-20 w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white shadow-md border border-[#C8E2F0] flex flex-col items-center justify-center text-[#073B70]">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 80 80"
                    fill="none"
                    className="absolute inset-0 w-full h-full"
                  >
                    <path
                      d="M40 9 A31 31 0 1 0 68 53"
                      stroke="#073B70"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                    <path
                      d="M40 9 A31 31 0 0 1 65 23"
                      stroke="#073B70"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                    <path
                      d="M60 23 L66 24 L65 18"
                      stroke="#073B70"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="font-sans font-extrabold text-xl sm:text-2xl leading-none">
                    24
                  </span>
                  <span className="font-sans font-bold text-[10px] sm:text-xs leading-tight mt-0.5">
                    Hours
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* 2. RETAIL DRUG LICENCE & PHARMACIST CREDENTIALS */}
          <section className="bg-[#EDF8FD] border-b border-[#C8E2F0]">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 lg:gap-7 items-stretch">
                {/* Card 1: Retail Drug Licence (Navy Blue) */}
                <div className="relative overflow-hidden rounded-[20px] bg-gradient-to-br from-[#073B70] via-[#063464] to-[#04284E] text-white p-6 sm:p-8 shadow-sm transition-transform duration-200 lg:hover:-translate-y-0.5 flex flex-col justify-between">
                  {/* Decorative upper-right medical cross outline */}
                  <img
                    src="/images/credentials/medical-cross.png"
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute -top-2 -right-3 w-28 h-28 sm:w-32 sm:h-32 object-contain opacity-35 mix-blend-screen"
                  />
                  {/* Decorative bottom-right medicine blister */}
                  <img
                    src="/images/credentials/medicine-blister.png"
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute bottom-0 right-0 w-44 sm:w-52 h-28 sm:h-32 object-cover object-left-top opacity-45 [mask-image:linear-gradient(135deg,transparent_15%,black_75%)]"
                  />

                  <div className="relative z-10 flex flex-col h-full justify-between">
                    <div>
                      <div className="flex items-center gap-2.5 pr-16">
                        <ShieldCheck className="w-5 h-5 text-white shrink-0" />
                        <span className="text-[11px] sm:text-xs font-semibold tracking-[0.12em] uppercase text-[#BCE3FA]">
                          Licensed Medical Store
                        </span>
                        <span className="h-[2px] w-8 sm:w-10 bg-[#4A90C4] shrink-0" />
                      </div>

                      <h2 className="mt-3 font-sans font-bold text-2xl sm:text-[26px] leading-tight text-white pr-14">
                        Retail Drug Licences
                        <span className="block">(Uttar Pradesh)</span>
                      </h2>

                      <div className="my-5 border-t border-white/15" />

                      <div className="grid grid-cols-2 gap-3 sm:gap-4 items-center">
                        <div>
                          <p className="text-xs sm:text-sm text-[#BCE3FA]">Form 20</p>
                          <p className="mt-0.5 text-sm sm:text-base font-bold text-white tracking-tight break-all sm:break-normal">
                            UP63200000687
                          </p>
                        </div>
                        <div className="border-l border-white/20 pl-3 sm:pl-4">
                          <p className="text-xs sm:text-sm text-[#BCE3FA]">Form 21</p>
                          <p className="mt-0.5 text-sm sm:text-base font-bold text-white tracking-tight break-all sm:break-normal">
                            UP63210000689
                          </p>
                        </div>
                      </div>

                      <div className="mt-5 flex items-start sm:items-center gap-2 text-xs sm:text-[13px] text-[#D4ECFB]">
                        <Calendar className="w-4 h-4 text-[#BCE3FA] shrink-0 mt-0.5 sm:mt-0" />
                        <span>
                          Printed validity: {store.license_valid_until} • Proprietor: {store.license_holder}
                        </span>
                      </div>
                    </div>

                    <div className="mt-6 pt-1">
                      <Link
                        href="/drug-licence"
                        className="inline-flex items-center gap-2 rounded-full bg-white text-[#073B70] px-6 py-3 text-sm font-semibold shadow-sm hover:bg-[#EDF8FD] transition-colors"
                      >
                        View Original Licences
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Card 2: Pharmacist Card (White) */}
                <div className="relative overflow-hidden rounded-[20px] bg-white border border-[#C8E2F0] text-[#142C43] p-6 sm:p-8 shadow-sm transition-transform duration-200 lg:hover:-translate-y-0.5 flex flex-col justify-between">
                  {/* Decorative upper-right mortar & pestle with soft curved blue background */}
                  <div className="pointer-events-none select-none absolute top-0 right-0 w-36 h-36 sm:w-44 sm:h-44 overflow-hidden">
                    <img
                      src="/images/credentials/pharmacist-mortar.png"
                      alt=""
                      aria-hidden="true"
                      className="w-full h-full object-contain object-right-top [mask-image:radial-gradient(ellipse_at_top_right,black_68%,transparent_96%)]"
                    />
                  </div>

                  <div className="relative z-10 flex flex-col h-full justify-between">
                    <div>
                      <div className="flex items-center gap-2.5 pr-28 sm:pr-36">
                        <span className="w-8 h-8 rounded-lg bg-[#EDF8FD] flex items-center justify-center text-[#073B70] shrink-0">
                          <UserCheck className="w-4 h-4" />
                        </span>
                        <span className="inline-flex items-center rounded-full bg-[#EDF8FD] px-3 py-1 text-[11px] sm:text-xs font-semibold tracking-[0.1em] uppercase text-[#073B70]">
                          Our Pharmacist
                        </span>
                      </div>

                      <div className="mt-4 pr-28 sm:pr-36">
                        <h2 className="font-sans font-bold text-2xl sm:text-[26px] text-[#073B70] leading-tight">
                          {pharmacist.name}
                        </h2>
                        <p className="mt-1 text-sm sm:text-[15px] text-[#334E68] font-medium">
                          {pharmacist.qualification}, Registered Pharmacist
                        </p>
                      </div>

                      <div className="mt-3.5 pr-24 sm:pr-32">
                        <div className="inline-flex items-center gap-2 rounded-full bg-[#EDF8FD] border border-[#D5E7F1] px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-[#073B70]">
                          <Award className="w-4 h-4 text-[#073B70] shrink-0" />
                          <span>Registration No. {pharmacist.registration_number}</span>
                        </div>
                      </div>

                      <div className="my-5 border-t border-[#E2EEF6]" />

                      <p className="text-sm sm:text-[15px] text-[#4A6278] leading-relaxed">
                        Qualified person in charge overseeing prescription verification,
                        responsible dispensing, and organised medicine storage.
                      </p>
                    </div>

                    <div className="mt-6 pt-1">
                      <Link
                        href="/pharmacist"
                        className="inline-flex items-center gap-2 rounded-full border border-[#073B70] bg-white text-[#073B70] px-6 py-2.5 text-sm font-semibold hover:bg-[#073B70] hover:text-white transition-colors"
                      >
                        Pharmacist Profile
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 3. ASYMMETRIC SERVICES COMPOSITION */}
          <section className="border-b border-[#C8E2F0] bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Featured Left: Prescription Medicines */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center bg-[#EDF8FD] rounded-2xl p-6 sm:p-8 border border-[#C8E2F0]">
                <div className="sm:col-span-5">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-white">
                    <Image
                      src="/assets/dispensary-editorial.jpg"
                      alt="Prescription medicine formulations"
                      fill
                      sizes="(max-width: 640px) 100vw, 240px"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="sm:col-span-7 space-y-3">
                  <h2 className="font-sans font-semibold text-2xl text-[#073B70]">
                    Prescription Medicines
                  </h2>
                  <p className="text-sm text-[#526A7D] leading-relaxed">
                    Every prescription is reviewed at the counter for medicine
                    name, strength, and dosage form before dispensing.
                  </p>
                  <Link
                    href="/dispensary"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#073B70] hover:underline"
                  >
                    Our Dispensing Process →
                  </Link>
                </div>
              </div>

              {/* Right: Compact 2-Column Mobile Grid + Pharmacist Assistance */}
              <div className="lg:col-span-5 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="border-t-2 border-[#073B70] pt-3 space-y-1.5">
                    <h3 className="font-semibold text-base text-[#073B70]">
                      Daily Healthcare
                    </h3>
                    <p className="text-xs sm:text-sm text-[#526A7D] leading-relaxed">
                      Over-the-counter medicines and personal care essentials.
                    </p>
                  </div>
                  <div className="border-t-2 border-[#073B70] pt-3 space-y-1.5">
                    <h3 className="font-semibold text-base text-[#073B70]">
                      First Aid
                    </h3>
                    <p className="text-xs sm:text-sm text-[#526A7D] leading-relaxed">
                      Bandages, antiseptics, and wound care supplies.
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#C8E2F0] pt-5 space-y-3">
                  <h3 className="font-semibold text-lg text-[#073B70]">
                    Pharmacist Assistance
                  </h3>
                  <p className="text-sm text-[#526A7D] leading-relaxed">
                    Have a question about medicine availability or your
                    prescription? Connect with our counter directly.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={openWhatsApp}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#073B70] text-white text-xs sm:text-sm font-semibold hover:bg-[#052D56] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      WhatsApp
                    </button>
                    <a
                      href={`tel:${store.phone.replace(/\s+/g, "")}`}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#C8E2F0] text-[#073B70] text-xs sm:text-sm font-semibold hover:border-[#073B70] transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                      Call Store
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 4. IMAGE-LED ABOUT OUR STORE */}
          <section className="border-b border-[#C8E2F0] bg-[#EDF8FD]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-white">
                  <Image
                    src="/images/apothecary-shelves.jpg"
                    alt="Organised medicine shelves at Chandravati Devi Medical Store"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="lg:col-span-7 space-y-4">
                <h2 className="font-sans font-semibold text-2xl sm:text-3xl text-[#073B70]">
                  A Medical Store You Can Trust
                </h2>
                <p className="text-sm sm:text-base text-[#526A7D] leading-relaxed max-w-2xl">
                  We keep our shelves organised, monitor batch and expiry dates
                  regularly, and aim to provide a clean, helpful experience for
                  every visitor.
                </p>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#073B70] hover:underline"
                >
                  About Our Store →
                </Link>
              </div>
            </div>
          </section>

          {/* 5. VISIT OUR STORE */}
          <section className="bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="space-y-1.5">
                <h2 className="font-sans font-semibold text-xl sm:text-2xl text-[#073B70]">
                  Visit {store.name}
                </h2>
                <p className="text-sm text-[#526A7D]">{store.address}</p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-[#142C43] pt-1">
                  <a href="tel:+918172957977" className="underline hover:text-[#073B70]">
                    +91 81729 57977
                  </a>
                  <a href="tel:+919936774519" className="underline hover:text-[#073B70]">
                    +91 99367 74519
                  </a>
                  <span className="text-[#526A7D]">• Open 24 Hours (24/7)</span>
                </div>
              </div>

              <a
                href={store.maps_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#073B70] text-white text-sm font-semibold hover:bg-[#052D56] transition-colors shrink-0"
              >
                <Compass className="w-4 h-4" />
                Get Directions
              </a>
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
              className="fixed bottom-6 right-6 z-40 w-10 h-10 rounded-full bg-[#073B70] text-white shadow-md flex items-center justify-center hover:bg-[#052D56] transition-colors"
            >
              <ArrowUp className="w-4 h-4" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
