import { requireAdmin } from "@/lib/admin/auth";
import AdminShell from "@/components/AdminShell";
import AdminSettingsClient from "@/components/AdminSettingsClient";
import { INITIAL_PHARMACIST, INITIAL_STORE_SETTINGS } from "@/lib/data/seed";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const { supabase, isPreview } = await requireAdmin();
  let store = INITIAL_STORE_SETTINGS;
  let pharmacist = INITIAL_PHARMACIST;

  if (supabase) {
    const [storeRes, pharmRes] = await Promise.all([
      supabase.from("store_settings").select("*").limit(1).maybeSingle(),
      supabase.from("pharmacists").select("*").limit(1).maybeSingle(),
    ]);
    if (storeRes.data) store = storeRes.data;
    if (pharmRes.data) pharmacist = pharmRes.data;
  }

  return (
    <AdminShell title="Store & Pharmacist Settings" isPreview={isPreview}>
      <AdminSettingsClient
        initialStore={store}
        initialPharmacist={pharmacist}
        isPreview={isPreview}
      />
    </AdminShell>
  );
}
