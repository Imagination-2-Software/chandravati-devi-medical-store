"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, MotionConfig, AnimatePresence } from "motion/react";
import { MessageCircle, Phone, Lock, Menu, X } from "lucide-react";
import { PublicStoreSettings } from "@/types/database";
import { Lang } from "@/lib/i18n";

interface SiteHeaderProps {
  store: PublicStoreSettings;
  lang?: Lang;
  onToggleLang?: () => void;
}

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Store" },
  { href: "/drug-licence", label: "Drug Licence" },
  { href: "/pharmacist", label: "Pharmacist" },
  { href: "/medicines", label: "Medicine Stock" },
  { href: "/contact", label: "Contact Us" },
];

export default function SiteHeader({
  store,
  lang = "en",
  onToggleLang,
}: SiteHeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openWhatsApp = () => {
    const text = `Hello ${store.name}, I have a medicine enquiry.`;
    window.open(
      `https://wa.me/${store.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <MotionConfig reducedMotion="user">
    <motion.header
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`sticky top-0 z-30 bg-[#073B70]/95 backdrop-blur-md text-white border-b border-white/15 font-sans transition-shadow duration-300 ${
        scrolled ? "shadow-md" : ""
      }`}
    >
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 transition-all duration-300 ${
          scrolled ? "py-2" : "py-2.5"
        }`}
      >
        {/* Left: Medical Cross Logo + Two-Line Store Name + Subtitle */}
        <Link href="/" className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1 xl:flex-initial">
          <div className="w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center shrink-0">
            <svg viewBox="0 0 40 40" className="w-full h-full" fill="none" aria-hidden="true">
              {/* Bold white medical cross */}
              <rect x="14" y="4" width="12" height="32" rx="2.5" fill="#FFFFFF" />
              <rect x="4" y="14" width="32" height="12" rx="2.5" fill="#FFFFFF" />
              {/* Subtle navy & light-blue leaf cutout */}
              <path
                d="M15.5 31.5C15.5 23.5 21 17 31.5 16.5C30.5 24 25.5 28.5 18 28.5"
                fill="#073B70"
              />
              <path
                d="M16 30.5C18.5 25 22.5 21.5 28.5 19.5"
                stroke="#7CC6EE"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="flex flex-col text-left min-w-0">
            <span className="font-sans font-bold text-xs sm:text-base tracking-tight text-white leading-tight truncate">
              Chandravati Devi
            </span>
            <span className="font-sans font-bold text-xs sm:text-base tracking-tight text-white leading-tight truncate">
              Medical Store
            </span>
            <span className="hidden sm:block text-[10px] font-sans text-white/75 whitespace-nowrap leading-tight mt-0.5">
              Licensed Medical Store &amp; Healthcare Services
            </span>
          </div>
        </Link>

        <nav className="hidden xl:flex items-center gap-1 whitespace-nowrap">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center justify-center h-8 px-3 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                  active
                    ? "bg-[#DFF3FC] text-[#073B70]"
                    : "text-white/85 hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={openWhatsApp}
            className="inline-flex items-center justify-center gap-1.5 h-8 px-3.5 rounded-full bg-white text-[#073B70] text-xs sm:text-sm font-semibold hover:bg-[#EDF8FD] transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">WhatsApp</span>
          </motion.button>

          <a
            href={`tel:${store.phone.replace(/\s+/g, "")}`}
            className="hidden sm:inline-flex items-center justify-center gap-1.5 h-8 px-3.5 rounded-full border border-alabaster/30 text-alabaster text-xs sm:text-sm font-medium hover:border-alabaster transition-colors whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Call</span>
          </a>

          <Link
            href="/admin"
            className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/30 text-white hover:border-white hover:bg-white/10 transition-colors shrink-0"
            aria-label="Admin Login"
            title="Admin Login"
          >
            <Lock className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="xl:hidden p-1.5 rounded-full border border-alabaster/30 text-alabaster"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.2 }}
          className="xl:hidden bg-[#073B70] border-t border-white/15 px-4 py-4 space-y-1.5 overflow-hidden"
        >
          {[
            { href: "/", label: "Home" },
            { href: "/about", label: "About Store" },
            { href: "/medicines", label: "Medicines" },
            { href: "/dispensary", label: "Dispensary" },
            { href: "/pharmacist", label: "Pharmacist" },
            { href: "/drug-licence", label: "Drug Licence" },
            { href: "/contact", label: "Contact Us" },
          ].map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#DFF3FC] text-[#073B70]"
                    : "text-white/85 hover:bg-white/10"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          {onToggleLang && (
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  onToggleLang();
                  setMobileOpen(false);
                }}
                className="w-full py-2.5 rounded-full text-sm font-medium border border-white/30 text-white hover:border-white transition-colors"
                aria-label="Toggle language"
              >
                {lang === "en" ? "EN | हिं" : "हिं | EN"}
              </button>
            </div>
          )}
        </motion.div>
      )}
      </AnimatePresence>
    </motion.header>
    </MotionConfig>
  );
}
