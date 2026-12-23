"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import {
  Search,
  MessageCircle,
  X,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import {
  PublicMedicine,
  PublicStoreSettings,
  Pharmacist,
} from "@/types/database";
import { getAvailabilityStatus } from "@/lib/data/seed";
import { DICT, Lang } from "@/lib/i18n";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

interface CustomerPortalProps {
  initialMedicines: PublicMedicine[];
  store: PublicStoreSettings;
  pharmacist: Pharmacist;
  mode?: "home" | "medicines";
  initialCategory?: string;
}

const CATEGORIES = [
  "All",
  "Prescription (Rx)",
  "OTC",
  "Chronic Care",
  "Surgical & First Aid",
];

function getDosageImage(dosageForm: string): string {
  const form = dosageForm.toLowerCase();
  if (form.includes("capsule")) return "/assets/dosage-capsule.jpg";
  if (
    form.includes("syrup") ||
    form.includes("solution") ||
    form.includes("drop") ||
    form.includes("liquid")
  ) {
    return "/assets/dosage-syrup.jpg";
  }
  if (form.includes("tablet")) return "/assets/dosage-tablet.jpg";
  return "/assets/dosage-pack.jpg";
}

export default function CustomerPortal({
  initialMedicines,
  store,
  mode = "medicines",
  initialCategory = "All",
}: CustomerPortalProps) {
  const [lang, setLang] = useState<Lang>("en");
  const t = DICT[lang];

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [page, setPage] = useState(1);
  const [items, setItems] = useState<PublicMedicine[]>(initialMedicines.slice(0, 8));
  const [total, setTotal] = useState(initialMedicines.length);
  const [totalPages, setTotalPages] = useState(
    Math.max(1, Math.ceil(initialMedicines.length / 8))
  );
  const [loading, setLoading] = useState(false);

  const [selectedMed, setSelectedMed] = useState<PublicMedicine | null>(null);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryMed, setEnquiryMed] = useState("");
  const [enquiryName, setEnquiryName] = useState("");
  const [enquiryPhone, setEnquiryPhone] = useState("");
  const [enquiryStatus, setEnquiryStatus] = useState<
    "idle" | "submitting" | "sent" | "error"
  >("idle");

  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
      if (e.key === "Escape") {
        setSelectedMed(null);
        setEnquiryOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const fetchMedicines = useCallback(
    async (q: string, cat: string, p: number) => {
      setLoading(true);
      try {
        const params = new URLSearchParams({
          q,
          category: cat,
          page: String(p),
          pageSize: "8",
        });
        const res = await fetch(`/api/medicines?${params.toString()}`);
        if (res.ok) {
          const data = await res.json();
          setItems(data.items);
          setTotal(data.total);
          setTotalPages(data.totalPages);
        }
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchMedicines(query, category, page);
    }, 180);
    return () => clearTimeout(timer);
  }, [query, category, page, fetchMedicines]);

  const handleCategoryChange = (cat: string) => {
    setCategory(cat);
    setPage(1);
  };

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEnquiryStatus("submitting");
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: enquiryName,
          phone: enquiryPhone,
          medicine_query: enquiryMed || query,
        }),
      });
      if (res.ok) {
        setEnquiryStatus("sent");
        setEnquiryName("");
        setEnquiryPhone("");
      } else {
        setEnquiryStatus("error");
      }
    } catch {
      setEnquiryStatus("error");
    }
  };

  const openWhatsApp = (medName?: string) => {
    const text = medName
      ? `Hello ${store.name}, I would like to check availability for: ${medName}`
      : `Hello ${store.name}, I have a medicine enquiry.`;
    window.open(
      `https://wa.me/${store.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-alabaster text-espresso">
        <SiteHeader
          store={store}
          lang={lang}
          onToggleLang={() => setLang(lang === "en" ? "hi" : "en")}
        />

        <main className="flex-1">
          <section
            id="search-ledger"
            className={`border-b border-hairline ${
              mode === "medicines" ? "bg-mint" : "bg-alabaster"
            }`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 sm:pt-12 sm:pb-20 space-y-8">
              <div className="pb-8 border-b border-hairline grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                <div className="lg:col-span-6 space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="h-px w-8 bg-forest/60" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-forest">
                      Live Counter Index
                    </span>
                  </div>
                  <h1 className="font-[family-name:var(--font-hero)] font-normal text-4xl sm:text-5xl text-espresso leading-[1.06] tracking-[-0.015em]">
                    Medicine Availability
                  </h1>
                  <p className="text-umber text-sm sm:text-base leading-relaxed max-w-xl">
                    Browse verified counter inventory by category or search
                    directly. Select any formulation to view full composition and
                    enquire.
                  </p>
                </div>

                <div className="lg:col-span-6 space-y-3.5">
                  <div className="relative flex items-center bg-alabaster/90 text-espresso border border-hairline focus-within:border-forest transition-colors rounded-full px-4">
                    <Search className="w-4 h-4 text-umber shrink-0" />
                    <input
                      ref={searchInputRef}
                      type="search"
                      value={query}
                      onChange={(e) => {
                        setQuery(e.target.value);
                        setPage(1);
                      }}
                      placeholder={t.searchPlaceholder}
                      className="w-full bg-transparent px-3 py-2.5 text-sm text-espresso placeholder:text-umber/70 focus:outline-none"
                      aria-label="Filter medicines"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {CATEGORIES.map((cat) => {
                      const active = category === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => handleCategoryChange(cat)}
                          className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm transition-colors border ${
                            active
                              ? "bg-forest text-alabaster border-forest"
                              : "bg-alabaster/70 text-umber border-hairline hover:border-espresso hover:text-espresso"
                          }`}
                        >
                          {cat === "All" ? t.allCategories : cat}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-umber">
                  <span>{total} verified formulations</span>
                  <span>
                    Page {page} / {totalPages}
                  </span>
                </div>

                {loading ? (
                  <div className="py-16 text-center text-sm font-mono text-umber">
                    Searching verified inventory...
                  </div>
                ) : items.length === 0 ? (
                  <div className="py-14 px-6 bg-alabaster/80 border border-hairline rounded-3xl text-center space-y-4">
                    <p className="font-[family-name:var(--font-hero)] text-3xl text-espresso">
                      {t.noResults}
                    </p>
                    <p className="text-sm text-umber max-w-md mx-auto">
                      {t.noResultsSub}
                    </p>
                    <div className="flex flex-wrap justify-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEnquiryMed(query);
                          setEnquiryOpen(true);
                          setEnquiryStatus("idle");
                        }}
                        className="px-5 py-2 rounded-full bg-espresso text-alabaster text-sm hover:opacity-90 transition-opacity"
                      >
                        {t.requestAvailability}
                      </button>
                      <button
                        type="button"
                        onClick={() => openWhatsApp(query)}
                        className="px-5 py-2 rounded-full border border-hairline bg-alabaster text-sm hover:border-espresso transition-colors"
                      >
                        {t.enquireWhatsapp}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3.5">
                    {items.map((med, idx) => {
                      const status = getAvailabilityStatus(
                        med.stock_quantity,
                        med.low_stock_threshold
                      );
                      return (
                        <motion.button
                          key={med.id}
                          type="button"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.25, delay: Math.min(idx * 0.04, 0.24) }}
                          whileHover={{ y: -2 }}
                          onClick={() => setSelectedMed(med)}
                          className="group w-full text-left px-4 py-3.5 sm:px-6 sm:py-4 rounded-3xl md:rounded-full bg-ivory/85 border border-hairline hover:bg-alabaster hover:border-forest/35 hover:shadow-md transition-all grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-center"
                        >
                          <div className="md:col-span-5 flex items-center gap-4 min-w-0">
                            <div className="w-20 h-20 rounded-full bg-[#DFF3FC] border border-[#C8E2F0] shadow-xs shrink-0 p-1.5">
                              <div className="relative w-full h-full rounded-full bg-white overflow-hidden">
                                <Image
                                  src={getDosageImage(med.dosage_form)}
                                  alt={`${med.brand_name} (${med.dosage_form})`}
                                  fill
                                  sizes="72px"
                                  className="object-contain group-hover:scale-105 transition-transform duration-300"
                                />
                              </div>
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-[family-name:var(--font-hero)] font-semibold text-xl sm:text-2xl text-espresso leading-tight">
                                  {med.brand_name}
                                </span>
                                <span
                                  className={`px-2 py-0.5 rounded-full text-[10px] font-mono border ${
                                    med.is_rx
                                      ? "border-amber text-amber"
                                      : "border-hairline text-umber bg-alabaster/80"
                                  }`}
                                >
                                  {med.is_rx ? t.rxRequired : t.otc}
                                </span>
                              </div>
                              <p className="text-xs sm:text-sm text-umber truncate">
                                {med.salt_composition}
                              </p>
                            </div>
                          </div>

                          <div className="md:col-span-3 md:border-l md:border-hairline md:pl-4 text-xs sm:text-sm text-umber min-w-0">
                            <span className="block text-espresso truncate">
                              {med.manufacturer_name}
                            </span>
                            <span className="font-mono text-[11px]">
                              {med.strength} • {med.pack_size}
                            </span>
                          </div>

                          <div className="md:col-span-2 md:border-l md:border-hairline md:pl-4 font-mono text-sm sm:text-base text-espresso">
                            ₹{med.mrp.toFixed(2)}
                          </div>

                          <div className="md:col-span-2 md:border-l md:border-hairline md:pl-4 flex md:justify-end">
                            <span
                              className={`inline-flex items-center gap-1.5 text-xs font-mono ${
                                status === "In Stock"
                                  ? "text-forest"
                                  : status === "Low Stock"
                                  ? "text-amber"
                                  : "text-umber"
                              }`}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${
                                  status === "In Stock"
                                    ? "bg-forest"
                                    : status === "Low Stock"
                                    ? "bg-amber"
                                    : "bg-umber/50"
                                }`}
                              />
                              {status === "In Stock"
                                ? t.inStock
                                : status === "Low Stock"
                                ? t.lowStock
                                : t.outOfStock}
                            </span>
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                )}

                {totalPages > 1 && (
                  <div className="pt-4 flex items-center justify-between">
                    <button
                      type="button"
                      disabled={page <= 1}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-mono border border-hairline bg-alabaster/80 disabled:opacity-40 hover:border-espresso transition-colors"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                      {t.previous}
                    </button>
                    <span className="text-xs font-mono text-umber">
                      {page} / {totalPages}
                    </span>
                    <button
                      type="button"
                      disabled={page >= totalPages}
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-mono border border-hairline bg-alabaster/80 disabled:opacity-40 hover:border-espresso transition-colors"
                    >
                      {t.next}
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </section>
        </main>

        <SiteFooter store={store} />

        <AnimatePresence>
          {selectedMed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 bg-espresso/40 flex justify-end"
              onClick={() => setSelectedMed(null)}
            >
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 32, stiffness: 320 }}
                className="w-full max-w-lg bg-alabaster h-full overflow-y-auto border-l border-hairline p-6 sm:p-8 flex flex-col justify-between"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="space-y-6">
                  <div className="flex items-start justify-between gap-4 pb-4 border-b border-hairline">
                    <div>
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-mono border mb-2 ${
                          selectedMed.is_rx
                            ? "border-amber text-amber"
                            : "border-hairline text-umber"
                        }`}
                      >
                        {selectedMed.is_rx ? t.rxRequired : t.otc}
                      </span>
                      <h2 className="font-[family-name:var(--font-hero)] text-3xl text-espresso">
                        {selectedMed.brand_name}
                      </h2>
                      <p className="text-sm text-umber mt-1">
                        {selectedMed.generic_name}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedMed(null)}
                      className="p-2 rounded-full border border-hairline hover:border-espresso"
                      aria-label="Close"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="divide-y divide-hairline text-sm">
                    <div className="py-3 flex justify-between gap-4">
                      <span className="text-umber">{t.saltComposition}</span>
                      <span className="text-espresso text-right font-medium">
                        {selectedMed.salt_composition}
                      </span>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <span className="text-umber">{t.manufacturer}</span>
                      <span className="text-espresso text-right">
                        {selectedMed.manufacturer_name}
                      </span>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <span className="text-umber">{t.strength}</span>
                      <span className="font-mono text-espresso">
                        {selectedMed.strength}
                      </span>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <span className="text-umber">{t.packSize}</span>
                      <span className="font-mono text-espresso">
                        {selectedMed.pack_size}
                      </span>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <span className="text-umber">{t.dosageForm}</span>
                      <span className="text-espresso">{selectedMed.dosage_form}</span>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <span className="text-umber">{t.mrp}</span>
                      <span className="font-mono text-lg text-espresso">
                        ₹{selectedMed.mrp.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {selectedMed.is_rx && (
                    <div className="p-4 rounded-2xl bg-ivory border border-amber/40 flex items-start gap-3 text-xs text-espresso leading-relaxed">
                      <AlertCircle className="w-4 h-4 text-amber shrink-0 mt-0.5" />
                      <p>{t.rxNotice}</p>
                    </div>
                  )}
                </div>

                <div className="pt-6 border-t border-hairline space-y-3">
                  <button
                    type="button"
                    onClick={() => openWhatsApp(selectedMed.brand_name)}
                    className="w-full py-3 rounded-full bg-forest text-alabaster text-sm font-medium flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                  >
                    <MessageCircle className="w-4 h-4" />
                    {t.enquireWhatsapp}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEnquiryMed(selectedMed.brand_name);
                      setSelectedMed(null);
                      setEnquiryOpen(true);
                      setEnquiryStatus("idle");
                    }}
                    className="w-full py-3 rounded-full border border-espresso text-sm font-medium hover:bg-espresso hover:text-alabaster transition-colors"
                  >
                    {t.requestAvailability}
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {enquiryOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 bg-espresso/40 flex items-center justify-center p-4"
              onClick={() => setEnquiryOpen(false)}
            >
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="w-full max-w-md bg-alabaster border border-hairline rounded-3xl p-6 sm:p-8 space-y-5"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between border-b border-hairline pb-3">
                  <h3 className="font-[family-name:var(--font-hero)] text-2xl text-espresso">
                    {t.requestAvailability}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setEnquiryOpen(false)}
                    className="p-1.5 rounded-full border border-hairline"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {enquiryStatus === "sent" ? (
                  <div className="py-6 text-center space-y-3">
                    <CheckCircle2 className="w-8 h-8 text-forest mx-auto" />
                    <p className="text-sm text-espresso">
                      Enquiry received. Our pharmacist will contact you shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleEnquirySubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-mono text-umber mb-1">
                        Medicine Name
                      </label>
                      <input
                        type="text"
                        required
                        value={enquiryMed}
                        onChange={(e) => setEnquiryMed(e.target.value)}
                        className="w-full rounded-full border border-hairline bg-ivory/50 px-4 py-2 text-sm focus:outline-none focus:border-espresso"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-umber mb-1">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={enquiryName}
                        onChange={(e) => setEnquiryName(e.target.value)}
                        className="w-full rounded-full border border-hairline bg-ivory/50 px-4 py-2 text-sm focus:outline-none focus:border-espresso"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-umber mb-1">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        required
                        value={enquiryPhone}
                        onChange={(e) => setEnquiryPhone(e.target.value)}
                        className="w-full rounded-full border border-hairline bg-ivory/50 px-4 py-2 text-sm focus:outline-none focus:border-espresso"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={enquiryStatus === "submitting"}
                      className="w-full py-2.5 rounded-full bg-forest text-alabaster text-sm font-medium hover:opacity-90 disabled:opacity-50"
                    >
                      {enquiryStatus === "submitting" ? "Sending..." : "Submit Enquiry"}
                    </button>
                  </form>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
