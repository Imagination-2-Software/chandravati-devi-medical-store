"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  UserCheck,
  FileCheck2,
  ShieldCheck,
  Thermometer,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import { Pharmacist, PublicStoreSettings } from "@/types/database";

export default function PharmacistProfileClient({
  pharmacist,
  store,
}: {
  pharmacist: Pharmacist;
  store: PublicStoreSettings;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.registerPlugin(ScrollTrigger);

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".pharm-portrait", {
        y: 18,
        scale: 0.97,
        duration: 0.75,
        clearProps: "transform",
      }).from(
        ".pharm-hero-text",
        { y: 16, duration: 0.65, stagger: 0.08, clearProps: "transform" },
        "-=0.45"
      );

      gsap.from(".pharm-resp-item", {
        y: 14,
        duration: 0.55,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: { trigger: ".pharm-resp-grid", start: "top 85%", once: true },
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="space-y-14">
      {/* 1. Pharmacist Profile */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-5">
          <div className="pharm-portrait relative aspect-[4/5] w-full max-w-md mx-auto rounded-3xl bg-gradient-to-b from-[#DFF3FC] to-[#EDF8FD] border border-[#C8E2F0] shadow-xs flex flex-col items-center justify-center p-8 text-center space-y-4">
            <div className="w-24 h-24 rounded-full bg-white border border-[#C8E2F0] text-[#073B70] flex items-center justify-center shadow-xs">
              <UserCheck className="w-10 h-10" />
            </div>
            <div className="space-y-1">
              <p className="font-sans font-semibold text-lg text-[#073B70]">
                {pharmacist.name}
              </p>
              <p className="text-xs font-mono text-[#526A7D]">
                Registered Pharmacist • Reg. No. {pharmacist.registration_number}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-3">
            <span className="pharm-hero-text inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-[#1687C9]">
              YOUR PHARMACIST
            </span>
            <h1 className="pharm-hero-text font-sans font-semibold text-3xl sm:text-4xl lg:text-[2.75rem] text-[#073B70] leading-[1.1]">
              Professional care, personal attention.
            </h1>
            <p className="pharm-hero-text text-[#526A7D] text-base leading-relaxed max-w-xl">
              Preeti Sharma is a qualified D.Pharm pharmacist at {store.name}.
              She helps ensure that medicines are handled carefully and
              dispensed according to valid prescriptions.
            </p>
          </div>

          <div className="pharm-hero-text bg-white border border-[#C8E2F0] border-l-4 border-l-[#073B70] rounded-2xl p-5 sm:p-6 shadow-xs grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="block text-[11px] font-mono uppercase text-[#526A7D]">
                Name
              </span>
              <span className="font-semibold text-[#142C43]">
                {pharmacist.name}
              </span>
            </div>
            <div>
              <span className="block text-[11px] font-mono uppercase text-[#526A7D]">
                Qualification
              </span>
              <span className="font-semibold text-[#142C43]">D.Pharm</span>
            </div>
            <div>
              <span className="block text-[11px] font-mono uppercase text-[#526A7D]">
                Designation
              </span>
              <span className="font-semibold text-[#142C43]">
                Registered Pharmacist
              </span>
            </div>
            <div>
              <span className="block text-[11px] font-mono uppercase text-[#526A7D]">
                Registration No.
              </span>
              <span className="font-mono font-semibold text-[#073B70]">
                {pharmacist.registration_number}
              </span>
            </div>
            <div className="col-span-2">
              <span className="block text-[11px] font-mono uppercase text-[#526A7D]">
                Associated Store
              </span>
              <span className="font-semibold text-[#142C43]">{store.name}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Dispensing Philosophy */}
      <section className="pt-12 border-t border-[#C8E2F0] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#1687C9]">
            Dispensing Philosophy
          </span>
          <h2 className="font-sans font-semibold text-2xl sm:text-3xl text-[#073B70]">
            A Commitment to Responsible Dispensing
          </h2>
        </div>
        <div className="lg:col-span-7">
          <p className="text-sm sm:text-base text-[#526A7D] leading-relaxed">
            Every prescription at {store.name} is carefully verified at the
            counter before dispensing, ensuring prescription-only medicines are
            handled responsibly and accurately.
          </p>
        </div>
      </section>

      {/* 3. Professional Responsibilities (4 Concise Items) */}
      <section className="pt-12 border-t border-[#C8E2F0] space-y-6">
        <div className="space-y-1">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#1687C9]">
            Professional Responsibilities
          </span>
          <h2 className="font-sans font-semibold text-2xl sm:text-3xl text-[#073B70]">
            Counter &amp; Store Oversight
          </h2>
        </div>
        <div className="pharm-resp-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
          {[
            { icon: FileCheck2, title: "Prescription verification" },
            { icon: CheckCircle2, title: "Responsible medicine dispensing" },
            { icon: ShieldCheck, title: "Checking medicine name, strength and dosage form" },
            { icon: Thermometer, title: "Proper medicine storage and expiry monitoring" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="pharm-resp-item border-t border-[#C8E2F0] pt-4 flex items-start gap-3 text-[#142C43]"
              >
                <div className="w-8 h-8 rounded-lg bg-[#DFF3FC] text-[#073B70] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <span className="font-medium leading-relaxed">{item.title}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Store Licence Credentials */}
      <section className="bg-white border border-[#C8E2F0] rounded-[20px] p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-5 border-b border-[#C8E2F0]">
          <div className="space-y-1">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#1687C9]">
              Store Licence Credentials
            </span>
            <p className="text-sm sm:text-base text-[#142C43]">
              {pharmacist.name} is the qualified person in charge recorded on{" "}
              {store.name}&apos;s retail drug licences.
            </p>
          </div>
          <Link
            href="/drug-licence"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#073B70] text-white text-sm font-semibold hover:bg-[#052D56] transition-colors shrink-0"
          >
            View Original Licences
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 text-sm">
          <div>
            <span className="block text-[11px] font-mono uppercase text-[#526A7D]">
              Form 20
            </span>
            <span className="font-mono font-semibold text-[#073B70]">
              UP63200000687
            </span>
          </div>
          <div>
            <span className="block text-[11px] font-mono uppercase text-[#526A7D]">
              Form 21
            </span>
            <span className="font-mono font-semibold text-[#073B70]">
              UP63210000689
            </span>
          </div>
          <div>
            <span className="block text-[11px] font-mono uppercase text-[#526A7D]">
              Issue Date
            </span>
            <span className="font-mono text-[#142C43]">17 April 2023</span>
          </div>
          <div>
            <span className="block text-[11px] font-mono uppercase text-[#526A7D]">
              Printed Validity
            </span>
            <span className="font-mono text-[#142C43]">16 April 2028</span>
          </div>
        </div>
      </section>
    </div>
  );
}
