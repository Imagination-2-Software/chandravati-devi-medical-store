import type { Metadata } from "next";
import { getStorefrontData } from "@/lib/data/storefront";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import PharmacistProfileClient from "@/components/PharmacistProfileClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Registered Pharmacist — Chandravati Devi Medical Store",
  description:
    "Preeti Sharma (D.Pharm, Reg. No. 147904) — Registered Pharmacist at Chandravati Devi Medical Store.",
};

export default async function PharmacistPage() {
  const { store, pharmacist } = await getStorefrontData();

  return (
    <div className="min-h-screen flex flex-col bg-[#EDF8FD] text-[#142C43]">
      <SiteHeader store={store} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <PharmacistProfileClient pharmacist={pharmacist} store={store} />
      </main>

      <SiteFooter store={store} />
    </div>
  );
}
