import Link from "next/link";
import { requireAdmin } from "@/lib/admin/auth";
import AdminShell from "@/components/AdminShell";
import { INITIAL_MEDICINES } from "@/lib/data/seed";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const { supabase, isPreview } = await requireAdmin();

  let totalMedicines = INITIAL_MEDICINES.length;
  let activeMedicines = INITIAL_MEDICINES.length;
  let lowStockCount = INITIAL_MEDICINES.filter(
    (m) => m.stock_quantity > 0 && m.stock_quantity <= m.low_stock_threshold
  ).length;
  let weeklyAuditsCount = 0;
  let pendingEnquiriesCount = 0;
  let recentLogs: { id: string; action: string; entity_type: string; created_at: string }[] = [];

  if (supabase) {
    const [medRes, auditRes, enqRes, logRes] = await Promise.all([
      supabase.from("medicines").select("id, is_active, stock_quantity, low_stock_threshold"),
      supabase.from("stock_audits").select("id", { count: "exact", head: true }),
      supabase.from("enquiries").select("id", { count: "exact", head: true }).eq("status", "Pending"),
      supabase.from("audit_logs").select("id, action, entity_type, created_at").order("created_at", { ascending: false }).limit(6),
    ]);

    if (medRes.data) {
      totalMedicines = medRes.data.length;
      activeMedicines = medRes.data.filter((m) => m.is_active).length;
      lowStockCount = medRes.data.filter(
        (m) => m.stock_quantity > 0 && m.stock_quantity <= m.low_stock_threshold
      ).length;
    }
    if (auditRes.count !== null) weeklyAuditsCount = auditRes.count;
    if (enqRes.count !== null) pendingEnquiriesCount = enqRes.count;
    if (logRes.data) recentLogs = logRes.data;
  }

  return (
    <AdminShell title="Dashboard Overview" isPreview={isPreview}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          { label: "TOTAL MEDICINES", value: totalMedicines, href: "/admin/medicines" },
          { label: "ACTIVE MEDICINES", value: activeMedicines, href: "/admin/medicines" },
          { label: "LOW STOCK", value: lowStockCount, href: "/admin/stock" },
          { label: "WEEKLY AUDITS", value: weeklyAuditsCount, href: "/admin/stock" },
          { label: "PENDING ENQUIRIES", value: pendingEnquiriesCount, href: "/admin/enquiries" },
        ].map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="bg-white border border-[#C8E2F0] rounded-[20px] p-5 shadow-xs hover:shadow-md transition-shadow"
          >
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#526A7D]">
              {stat.label}
            </span>
            <p className="font-semibold text-3xl text-[#073B70] mt-2">
              {stat.value}
            </p>
          </Link>
        ))}
      </div>

      <div className="bg-white border border-[#C8E2F0] rounded-[20px] p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-[#C8E2F0] pb-3">
          <h2 className="font-semibold text-lg text-[#073B70]">
            Recent Stock &amp; Inventory Activity
          </h2>
          <Link href="/admin/stock" className="text-xs font-mono text-[#073B70] underline">
            Manage Weekly Stock →
          </Link>
        </div>
        {recentLogs.length === 0 ? (
          <p className="text-sm text-[#526A7D] py-4">
            No recent activity recorded yet.
          </p>
        ) : (
          <div className="divide-y divide-[#C8E2F0] text-xs font-mono">
            {recentLogs.map((log) => (
              <div key={log.id} className="py-2.5 flex justify-between">
                <span className="text-[#142C43]">
                  {log.action} • {log.entity_type}
                </span>
                <span className="text-[#526A7D]">
                  {new Date(log.created_at).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminShell>
  );
}
