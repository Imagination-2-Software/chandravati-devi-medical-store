import AdminDashboard from "@/components/AdminDashboard";
import {
  INITIAL_MEDICINES,
  INITIAL_PHARMACIST,
  INITIAL_STORE_SETTINGS,
} from "@/lib/data/seed";

export const dynamic = "force-dynamic";

export default function AdminPage() {
  return (
    <AdminDashboard
      initialMedicines={INITIAL_MEDICINES.map((m) => ({ ...m, is_active: true }))}
      initialStore={INITIAL_STORE_SETTINGS}
      initialPharmacist={INITIAL_PHARMACIST}
    />
  );
}
