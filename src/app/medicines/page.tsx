import type { Metadata } from "next";
import { getStorefrontData } from "@/lib/data/storefront";
import CustomerPortal from "@/components/CustomerPortal";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Medicines Catalogue — Chandravati Devi Medical Store",
  description:
    "Search verified medicine availability, salt compositions, manufacturers, and pricing.",
};

export default async function MedicinesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { store, pharmacist, medicines } = await getStorefrontData();
  const params = await searchParams;
  const initialCategory = params?.category || "All";

  return (
    <CustomerPortal
      initialMedicines={medicines}
      store={store}
      pharmacist={pharmacist}
      mode="medicines"
      initialCategory={initialCategory}
    />
  );
}
