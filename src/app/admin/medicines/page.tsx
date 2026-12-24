import { requireAdmin } from "@/lib/admin/auth";
import AdminShell from "@/components/AdminShell";
import AdminDashboard from "@/components/AdminDashboard";
import {
  INITIAL_MEDICINES,
  INITIAL_PHARMACIST,
  INITIAL_STORE_SETTINGS,
} from "@/lib/data/seed";

export const dynamic = "force-dynamic";

export default async function AdminMedicinesPage() {
  const { supabase, isPreview } = await requireAdmin();
  let medicines = isPreview
    ? INITIAL_MEDICINES.map((m) => ({ ...m, is_active: true }))
    : [];

  if (supabase && !isPreview) {
    const { data } = await supabase
      .from("medicines")
      .select("*")
      .order("brand_name", { ascending: true });
    medicines = data ?? [];
  }

  return (
    <AdminShell title="Medicine Management" isPreview={isPreview}>
      <AdminDashboard
        initialMedicines={medicines}
        initialStore={INITIAL_STORE_SETTINGS}
        initialPharmacist={INITIAL_PHARMACIST}
      />
    </AdminShell>
  );
}
