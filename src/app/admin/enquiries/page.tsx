import { requireAdmin } from "@/lib/admin/auth";
import AdminShell from "@/components/AdminShell";
import AdminEnquiriesClient from "@/components/AdminEnquiriesClient";
import { CustomerEnquiry } from "@/types/database";

export const dynamic = "force-dynamic";

export default async function AdminEnquiriesPage() {
  const { supabase, isPreview } = await requireAdmin();
  let enquiries: CustomerEnquiry[] = [];

  if (supabase) {
    const { data } = await supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false });
    if (data) enquiries = data;
  }

  return (
    <AdminShell title="Customer Enquiries" isPreview={isPreview}>
      <AdminEnquiriesClient initialEnquiries={enquiries} isPreview={isPreview} />
    </AdminShell>
  );
}
