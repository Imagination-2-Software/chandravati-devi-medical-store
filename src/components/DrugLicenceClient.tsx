"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ShieldCheck,
  MapPin,
  Phone,
  FileBadge,
  ZoomIn,
  X,
} from "lucide-react";
import { PublicStoreSettings } from "@/types/database";

interface LicenceDoc {
  id: string;
  form: string;
  number: string;
  proprietor: string;
  category: string;
  issueDate: string;
  validUntil: string;
  imagePath: string;
}

const LICENCE_DOCS: LicenceDoc[] = [
  {
    id: "form-20",
    form: "FORM 20",
    number: "UP63200000687",
    proprietor: "Preeti Sharma",
    category: "Retail drugs other than those specified in Schedules C, C(1) and X",
    issueDate: "17 April 2023",
    validUntil: "16 April 2028",
    imagePath: "/images/licences/form-20-licence.jpg",
  },
  {
    id: "form-21",
    form: "FORM 21",
    number: "UP63210000689",
    proprietor: "Preeti Sharma",
    category: "Retail drugs specified in Schedules C and C(1), excluding Schedule X",
    issueDate: "17 April 2023",
    validUntil: "16 April 2028",
    imagePath: "/images/licences/form-21-licence.jpg",
  },
];

export default function DrugLicenceClient({
  store,
}: {
  store: PublicStoreSettings;
}) {
  const [activeDoc, setActiveDoc] = useState<LicenceDoc | null>(null);
  const [missingImages, setMissingImages] = useState<Record<string, boolean>>({});

  return (
    <div className="space-y-8">
      {/* 1. Section Header */}
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-2xl bg-[#DFF3FC] border border-[#C8E2F0] text-[#073B70] flex items-center justify-center shrink-0">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <div className="space-y-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#1687C9]">
            OFFICIAL STORE INFORMATION
          </span>
          <h1 className="font-sans font-semibold text-3xl sm:text-4xl text-[#073B70] leading-tight">
            Drug Licences &amp; Regulatory Information
          </h1>
          <p className="text-[#526A7D] text-sm sm:text-base max-w-2xl leading-relaxed">
            Verified retail drug licence details for {store.name}.
          </p>
        </div>
      </div>

      {/* 2. Two Visually Distinct Sections for Form 20 and Form 21 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {LICENCE_DOCS.map((doc) => (
          <div
            key={doc.id}
            className="bg-gradient-to-b from-[#EDF8FD]/45 to-white border border-[#C8E2F0] border-t-4 border-t-[#073B70] rounded-[20px] p-6 sm:p-7 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between space-y-6"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#C8E2F0]">
                <div className="flex items-center gap-2.5">
                  <FileBadge className="w-5 h-5 text-[#073B70]" />
                  <h2 className="font-sans font-semibold text-xl text-[#073B70]">
                    {doc.form}
                  </h2>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#DFF3FC] text-[#073B70] text-xs font-mono font-semibold">
                  {doc.number}
                </span>
              </div>

              <div className="space-y-3 text-sm">
                <div>
                  <span className="block text-[11px] font-mono uppercase tracking-wider text-[#526A7D]">
                    Licence Holder / Proprietor
                  </span>
                  <span className="font-semibold text-[#142C43]">{doc.proprietor}</span>
                </div>
                <div>
                  <span className="block text-[11px] font-mono uppercase tracking-wider text-[#526A7D]">
                    Licence Category
                  </span>
                  <span className="text-[#142C43] leading-relaxed">{doc.category}</span>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-1">
                  <div>
                    <span className="block text-[11px] font-mono uppercase tracking-wider text-[#526A7D]">
                      Issue Date
                    </span>
                    <span className="font-mono text-[#142C43]">{doc.issueDate}</span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-mono uppercase tracking-wider text-[#526A7D]">
                      Validity Printed
                    </span>
                    <span className="font-mono text-[#142C43]">{doc.validUntil}</span>
                  </div>
                </div>
              </div>

              {/* Original Document Preview */}
              {!missingImages[doc.id] ? (
                <button
                  type="button"
                  onClick={() => setActiveDoc(doc)}
                  className="group relative w-full h-52 rounded-2xl border border-[#C8E2F0] bg-[#EDF8FD] p-2 overflow-hidden flex items-center justify-center"
                >
                  <img
                    src={doc.imagePath}
                    alt={`${doc.form} Original Licence (${doc.number})`}
                    onError={() =>
                      setMissingImages((prev) => ({ ...prev, [doc.id]: true }))
                    }
                    className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#073B70]/90 text-white text-xs font-medium">
                    <ZoomIn className="w-3.5 h-3.5" />
                    Enlarge
                  </span>
                </button>
              ) : (
                <div className="w-full py-6 px-4 rounded-2xl border border-dashed border-[#C8E2F0] bg-[#EDF8FD]/60 text-center text-xs text-[#526A7D]">
                  Copy original scan to{" "}
                  <code className="font-mono text-[#073B70]">{doc.imagePath}</code>{" "}
                  to display preview.
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setActiveDoc(doc)}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#073B70] text-white text-sm font-semibold hover:bg-[#052D56] transition-colors"
            >
              <ZoomIn className="w-4 h-4" />
              View Original {doc.form}
            </button>
          </div>
        ))}
      </div>

      {/* 3. Store Address & Contact Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-[#C8E2F0] rounded-[20px] p-6 sm:p-7 shadow-xs space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#DFF3FC] text-[#073B70] flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#073B70] font-medium">
              Store Contact Address
            </span>
          </div>
          <p className="text-sm sm:text-base text-[#142C43] leading-relaxed font-medium">
            {store.address}
          </p>
        </div>

        <div className="bg-white border border-[#C8E2F0] rounded-[20px] p-6 sm:p-7 shadow-xs space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#DFF3FC] text-[#073B70] flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4" />
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#073B70] font-medium">
              Contact Details
            </span>
          </div>
          <div className="flex flex-col gap-1.5 font-mono text-sm sm:text-base text-[#142C43]">
            <a href="tel:+918172957977" className="hover:text-[#073B70] underline w-fit">
              +91 81729 57977
            </a>
            <a href="tel:+919936774519" className="hover:text-[#073B70] underline w-fit">
              +91 99367 74519
            </a>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeDoc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#142C43]/75 flex items-center justify-center p-4"
            onClick={() => setActiveDoc(null)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="relative max-w-3xl w-full bg-white rounded-3xl p-4 sm:p-6 space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-[#C8E2F0] pb-3">
                <div>
                  <h3 className="font-semibold text-lg text-[#073B70]">
                    {activeDoc.form} — {activeDoc.number}
                  </h3>
                  <p className="text-xs text-[#526A7D]">
                    Proprietor: {activeDoc.proprietor} • Valid until {activeDoc.validUntil}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveDoc(null)}
                  className="p-2 rounded-full border border-[#C8E2F0] text-[#142C43] hover:bg-[#EDF8FD]"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              {!missingImages[activeDoc.id] ? (
                <img
                  src={activeDoc.imagePath}
                  alt={`${activeDoc.form} Original Licence`}
                  className="w-full max-h-[75vh] object-contain rounded-xl bg-[#EDF8FD]"
                />
              ) : (
                <div className="py-16 text-center text-sm text-[#526A7D]">
                  Original document image not found at{" "}
                  <code className="font-mono text-[#073B70]">{activeDoc.imagePath}</code>.
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
