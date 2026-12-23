import type { Metadata } from "next";
import { getStorefrontData } from "@/lib/data/storefront";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import DrugLicenceClient from "@/components/DrugLicenceClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Drug Licences & Regulatory Information — Chandravati Devi Medical Store",
  description:
    "Verified Form 20 (UP63200000687) and Form 21 (UP63210000689) retail drug licence details.",
};

export default async function DrugLicencePage() {
  const { store } = await getStorefrontData();

  return (
    <div className="min-h-screen flex flex-col bg-[#EDF8FD] text-[#142C43]">
      <SiteHeader store={store} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <DrugLicenceClient store={store} />
      </main>

      <SiteFooter store={store} />
    </div>
  );
}
