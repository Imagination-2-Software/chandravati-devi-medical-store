import { requireAdmin } from "@/lib/admin/auth";
import AdminShell from "@/components/AdminShell";
import AdminStockClient from "@/components/AdminStockClient";
import { INITIAL_MEDICINES } from "@/lib/data/seed";

export const dynamic = "force-dynamic";

export default async function AdminStockPage() {
  const { supabase, isPreview } = await requireAdmin();
  let medicines = isPreview ? INITIAL_MEDICINES : [];
  let lastAuditDate = isPreview ? "Illustrative preview data" : "Not recorded yet";

  if (supabase && !isPreview) {
    const [medRes, auditRes] = await Promise.all([
      supabase.from("medicines").select("*").order("brand_name", { ascending: true }),
      supabase.from("stock_audits").select("audit_date, audited_by").order("created_at", { ascending: false }).limit(1).maybeSingle(),
    ]);
    medicines = medRes.data ?? [];
    if (auditRes.data) lastAuditDate = `${auditRes.data.audit_date} (${auditRes.data.audited_by})`;
  }

  return (
    <AdminShell title="Weekly Stock Management" isPreview={isPreview}>
      <AdminStockClient
        initialMedicines={medicines}
        lastAuditDate={lastAuditDate}
        isPreview={isPreview}
      />
    </AdminShell>
  );
}
