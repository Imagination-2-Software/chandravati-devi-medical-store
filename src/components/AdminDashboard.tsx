"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as XLSX from "xlsx";
import {
  addMedicineAction,
  updateMedicineFieldAction,
  deleteMedicineAction,
} from "@/app/admin/actions";
import {
  Package,
  Upload,
  History,
  Store,
  MessageSquare,
  Plus,
  Trash2,
  AlertTriangle,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";
import {
  AdminMedicine,
  AuditLog,
  CustomerEnquiry,
  Pharmacist,
  PublicStoreSettings,
} from "@/types/database";

interface AdminDashboardProps {
  initialMedicines: AdminMedicine[];
  initialStore: PublicStoreSettings;
  initialPharmacist: Pharmacist;
}

type Tab = "overview" | "inventory" | "import" | "audit" | "settings" | "enquiries";

interface ImportPreviewRow {
  brand_name: string;
  generic_name: string;
  salt_composition: string;
  manufacturer_name: string;
  strength: string;
  pack_size: string;
  mrp: number;
  stock_quantity: number;
  is_rx: boolean;
  isDuplicate: boolean;
  error?: string;
}

export default function AdminDashboard({
  initialMedicines,
  initialStore,
  initialPharmacist,
}: AdminDashboardProps) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("inventory");
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [medicines, setMedicines] = useState<AdminMedicine[]>(initialMedicines);
  const [store, setStore] = useState<PublicStoreSettings>(initialStore);
  const [pharmacist, setPharmacist] = useState<Pharmacist>(initialPharmacist);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [enquiries, setEnquiries] = useState<CustomerEnquiry[]>([
    {
      id: "enq-1",
      customer_name: "Amit Sharma",
      phone: "+91 98390 11223",
      medicine_query: "Betadine 10% Solution",
      status: "Pending",
      created_at: new Date().toISOString(),
    },
  ]);

  const [newMed, setNewMed] = useState({
    brand_name: "",
    generic_name: "",
    salt_composition: "",
    manufacturer_name: "",
    category: "Prescription (Rx)",
    dosage_form: "Tablet",
    strength: "",
    pack_size: "",
    mrp: "",
    stock_quantity: "",
    is_rx: true,
  });

  const [importRows, setImportRows] = useState<ImportPreviewRow[]>([]);
  const [duplicateAction, setDuplicateAction] = useState<"skip" | "update">("skip");
  const [importMessage, setImportMessage] = useState<string | null>(null);

  const lowStockMeds = medicines.filter(
    (m) => m.stock_quantity > 0 && m.stock_quantity <= m.low_stock_threshold
  );
  const outOfStockMeds = medicines.filter((m) => m.stock_quantity <= 0);

  const logChange = (
    entity_type: string,
    entity_id: string,
    action: string,
    changed_fields: Record<string, { old: unknown; new: unknown }>
  ) => {
    setAuditLogs((prev) => [
      {
        id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        entity_type,
        entity_id,
        action,
        changed_fields,
        performed_by: "admin",
        created_at: new Date().toISOString(),
      },
      ...prev,
    ]);
  };

  const handleStockChange = async (id: string, newQty: number) => {
    const safeQty = Math.max(0, newQty);
    const target = medicines.find((m) => m.id === id);
    if (!target || target.stock_quantity === safeQty) return;
    setFeedback(null);
    try {
      await updateMedicineFieldAction(id, "stock_quantity", target.stock_quantity, safeQty);
      setMedicines((prev) =>
        prev.map((m) =>
          m.id === id ? { ...m, stock_quantity: safeQty, updated_at: new Date().toISOString() } : m
        )
      );
      router.refresh();
    } catch (err) {
      setFeedback({ type: "err", text: err instanceof Error ? err.message : "Failed to update stock." });
    }
  };

  const handleMrpChange = async (id: string, newMrp: number) => {
    const safeMrp = Math.max(0, newMrp);
    const target = medicines.find((m) => m.id === id);
    if (!target || target.mrp === safeMrp) return;
    setFeedback(null);
    try {
      await updateMedicineFieldAction(id, "mrp", target.mrp, safeMrp);
      setMedicines((prev) =>
        prev.map((m) =>
          m.id === id ? { ...m, mrp: safeMrp, updated_at: new Date().toISOString() } : m
        )
      );
      router.refresh();
    } catch (err) {
      setFeedback({ type: "err", text: err instanceof Error ? err.message : "Failed to update MRP." });
    }
  };

  const handleDeleteMed = async (id: string) => {
    const target = medicines.find((m) => m.id === id);
    if (!target) return;
    setFeedback(null);
    try {
      await deleteMedicineAction(id, target.brand_name);
      setMedicines((prev) => prev.filter((m) => m.id !== id));
      setFeedback({ type: "ok", text: `Deleted ${target.brand_name}.` });
      router.refresh();
    } catch (err) {
      setFeedback({ type: "err", text: err instanceof Error ? err.message : "Failed to delete medicine." });
    }
  };

  const handleAddMed = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;
    setSaving(true);
    setFeedback(null);
    try {
      const res = await addMedicineAction({
        brand_name: newMed.brand_name,
        generic_name: newMed.generic_name,
        salt_composition: newMed.salt_composition,
        manufacturer_name: newMed.manufacturer_name,
        category: newMed.is_rx ? "Prescription (Rx)" : "OTC",
        dosage_form: newMed.dosage_form,
        strength: newMed.strength,
        pack_size: newMed.pack_size,
        mrp: Number(newMed.mrp) || 0,
        stock_quantity: Number(newMed.stock_quantity) || 0,
        is_rx: newMed.is_rx,
      });
      if (!res.ok) {
        setFeedback({ type: "err", text: res.error });
        return;
      }
      setMedicines((prev) => [res.data, ...prev]);
      setFeedback({ type: "ok", text: `Saved ${res.data.brand_name} to Supabase.` });
      setNewMed({
        brand_name: "",
        generic_name: "",
        salt_composition: "",
        manufacturer_name: "",
        category: "Prescription (Rx)",
        dosage_form: "Tablet",
        strength: "",
        pack_size: "",
        mrp: "",
        stock_quantity: "",
        is_rx: true,
      });
    } catch (err) {
      setFeedback({ type: "err", text: err instanceof Error ? err.message : "Failed to save medicine." });
    } finally {
      setSaving(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportMessage(null);

    const reader = new FileReader();
    reader.onload = (evt) => {
      const data = new Uint8Array(evt.target?.result as ArrayBuffer);
      const workbook = XLSX.read(data, { type: "array" });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const rawRows = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet);

      const preview: ImportPreviewRow[] = rawRows.map((row) => {
        const brand_name = String(row.brand_name || row["Brand Name"] || "").trim();
        const generic_name = String(row.generic_name || row["Generic Name"] || "").trim();
        const salt_composition = String(
          row.salt_composition || row["Salt Composition"] || generic_name
        ).trim();
        const manufacturer_name = String(
          row.manufacturer_name || row["Manufacturer"] || ""
        ).trim();
        const strength = String(row.strength || row["Strength"] || "").trim();
        const pack_size = String(row.pack_size || row["Pack Size"] || "").trim();
        const mrp = Number(row.mrp ?? row["MRP"] ?? 0);
        const stock_quantity = Number(row.stock_quantity ?? row["Quantity"] ?? 0);
        const is_rx =
          String(row.is_rx ?? row["Rx"] ?? "false").toLowerCase() === "true";

        let error: string | undefined;
        if (!brand_name || !generic_name || !manufacturer_name) {
          error = "Missing required Brand, Generic, or Manufacturer";
        } else if (Number.isNaN(mrp) || mrp < 0 || Number.isNaN(stock_quantity) || stock_quantity < 0) {
          error = "Invalid MRP or Quantity";
        }

        const isDuplicate = medicines.some(
          (m) =>
            m.brand_name.toLowerCase() === brand_name.toLowerCase() &&
            m.pack_size.toLowerCase() === pack_size.toLowerCase()
        );

        return {
          brand_name,
          generic_name,
          salt_composition,
          manufacturer_name,
          strength,
          pack_size,
          mrp,
          stock_quantity,
          is_rx,
          isDuplicate,
          error,
        };
      });

      setImportRows(preview);
    };
    reader.readAsArrayBuffer(file);
  };

  const commitImport = () => {
    const validRows = importRows.filter((r) => !r.error);
    let addedCount = 0;
    let updatedCount = 0;

    setMedicines((prev) => {
      const next = [...prev];
      for (const row of validRows) {
        const existingIdx = next.findIndex(
          (m) =>
            m.brand_name.toLowerCase() === row.brand_name.toLowerCase() &&
            m.pack_size.toLowerCase() === row.pack_size.toLowerCase()
        );
        if (existingIdx >= 0) {
          if (duplicateAction === "update") {
            next[existingIdx] = {
              ...next[existingIdx],
              mrp: row.mrp,
              stock_quantity: row.stock_quantity,
              updated_at: new Date().toISOString(),
            };
            updatedCount++;
          }
        } else {
          next.unshift({
            id: `med-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            brand_name: row.brand_name,
            generic_name: row.generic_name,
            salt_composition: row.salt_composition,
            manufacturer_name: row.manufacturer_name,
            category: row.is_rx ? "Prescription (Rx)" : "OTC",
            dosage_form: "Tablet",
            strength: row.strength,
            pack_size: row.pack_size,
            mrp: row.mrp,
            stock_quantity: row.stock_quantity,
            low_stock_threshold: 10,
            is_rx: row.is_rx,
            is_active: true,
            updated_at: new Date().toISOString(),
          });
          addedCount++;
        }
      }
      return next;
    });

    logChange("bulk_import", "batch", "BULK_IMPORT", {
      summary: { old: null, new: `Added ${addedCount}, Updated ${updatedCount}` },
    });
    setImportMessage(`Imported ${addedCount} new medicines, updated ${updatedCount} existing.`);
    setImportRows([]);
  };

  return (
    <div className="min-h-screen bg-alabaster text-espresso flex flex-col">
      <header className="border-b border-hairline bg-alabaster sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-umber hover:text-espresso"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Storefront
            </Link>
            <span className="text-hairline">|</span>
            <h1 className="font-serif text-xl sm:text-2xl text-espresso">
              Admin Ledger
            </h1>
          </div>
          <span className="text-xs font-mono text-forest">
            {medicines.length} SKUs Indexed
          </span>
        </div>
      </header>

      <div className="border-b border-hairline bg-ivory/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex overflow-x-auto gap-1">
          {[
            { id: "overview", label: "Overview", icon: Package },
            { id: "inventory", label: "Inventory", icon: Package },
            { id: "import", label: "Bulk Import", icon: Upload },
            { id: "audit", label: "Audit Logs", icon: History },
            { id: "settings", label: "Store & License", icon: Store },
            { id: "enquiries", label: "Enquiries", icon: MessageSquare },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as Tab)}
                className={`inline-flex items-center gap-2 px-4 py-3 text-xs sm:text-sm whitespace-nowrap border-b-2 transition-colors ${
                  active
                    ? "border-espresso text-espresso font-medium"
                    : "border-transparent text-umber hover:text-espresso"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {tab === "overview" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="border border-hairline p-5 bg-ivory/40">
                <span className="text-xs font-mono text-umber">TOTAL MEDICINES</span>
                <p className="font-serif text-4xl text-espresso mt-2">{medicines.length}</p>
              </div>
              <div className="border border-hairline p-5 bg-ivory/40">
                <span className="text-xs font-mono text-amber">LOW STOCK ALERTS</span>
                <p className="font-serif text-4xl text-amber mt-2">{lowStockMeds.length}</p>
              </div>
              <div className="border border-hairline p-5 bg-ivory/40">
                <span className="text-xs font-mono text-umber">OUT OF STOCK</span>
                <p className="font-serif text-4xl text-espresso mt-2">{outOfStockMeds.length}</p>
              </div>
              <div className="border border-hairline p-5 bg-ivory/40">
                <span className="text-xs font-mono text-forest">PENDING ENQUIRIES</span>
                <p className="font-serif text-4xl text-forest mt-2">
                  {enquiries.filter((e) => e.status === "Pending").length}
                </p>
              </div>
            </div>

            {lowStockMeds.length > 0 && (
              <div className="border border-amber/40 bg-ivory/60 p-5 space-y-3">
                <div className="flex items-center gap-2 text-amber text-sm font-medium">
                  <AlertTriangle className="w-4 h-4" />
                  Low Stock Attention Required
                </div>
                <div className="divide-y divide-hairline text-sm">
                  {lowStockMeds.map((m) => (
                    <div key={m.id} className="py-2 flex justify-between">
                      <span>{m.brand_name} ({m.pack_size})</span>
                      <span className="font-mono text-amber">{m.stock_quantity} left</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {tab === "inventory" && (
          <div className="space-y-8">
            <form
              onSubmit={handleAddMed}
              className="border border-hairline p-5 bg-ivory/40 space-y-4"
            >
              <h2 className="font-serif text-2xl text-espresso flex items-center gap-2">
                <Plus className="w-4 h-4" /> Add Medicine
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
                <input
                  required
                  placeholder="Brand Name *"
                  value={newMed.brand_name}
                  onChange={(e) => setNewMed({ ...newMed, brand_name: e.target.value })}
                  className="border border-hairline bg-alabaster px-3 py-2"
                />
                <input
                  required
                  placeholder="Generic Name *"
                  value={newMed.generic_name}
                  onChange={(e) => setNewMed({ ...newMed, generic_name: e.target.value })}
                  className="border border-hairline bg-alabaster px-3 py-2"
                />
                <input
                  required
                  placeholder="Salt Composition *"
                  value={newMed.salt_composition}
                  onChange={(e) => setNewMed({ ...newMed, salt_composition: e.target.value })}
                  className="border border-hairline bg-alabaster px-3 py-2"
                />
                <input
                  required
                  placeholder="Manufacturer *"
                  value={newMed.manufacturer_name}
                  onChange={(e) => setNewMed({ ...newMed, manufacturer_name: e.target.value })}
                  className="border border-hairline bg-alabaster px-3 py-2"
                />
                <input
                  required
                  placeholder="Strength (e.g. 500 mg)"
                  value={newMed.strength}
                  onChange={(e) => setNewMed({ ...newMed, strength: e.target.value })}
                  className="border border-hairline bg-alabaster px-3 py-2"
                />
                <input
                  required
                  placeholder="Pack Size (e.g. Strip of 10)"
                  value={newMed.pack_size}
                  onChange={(e) => setNewMed({ ...newMed, pack_size: e.target.value })}
                  className="border border-hairline bg-alabaster px-3 py-2"
                />
                <input
                  required
                  type="number"
                  step="0.01"
                  placeholder="MRP (₹)"
                  value={newMed.mrp}
                  onChange={(e) => setNewMed({ ...newMed, mrp: e.target.value })}
                  className="border border-hairline bg-alabaster px-3 py-2 font-mono"
                />
                <input
                  required
                  type="number"
                  placeholder="Stock Qty"
                  value={newMed.stock_quantity}
                  onChange={(e) => setNewMed({ ...newMed, stock_quantity: e.target.value })}
                  className="border border-hairline bg-alabaster px-3 py-2 font-mono"
                />
              </div>
              <div className="flex items-center justify-between pt-2">
                <label className="inline-flex items-center gap-2 text-xs font-mono">
                  <input
                    type="checkbox"
                    checked={newMed.is_rx}
                    onChange={(e) => setNewMed({ ...newMed, is_rx: e.target.checked })}
                  />
                  Prescription Required (Rx)
                </label>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-4 py-2 bg-forest text-alabaster text-xs font-mono uppercase tracking-wider disabled:opacity-50"
                >
                  {saving ? "Saving..." : "Save Medicine"}
                </button>
              </div>
              {feedback && (
                <div
                  className={`p-3 rounded-xl border text-xs ${
                    feedback.type === "ok"
                      ? "bg-[#EDF8FD] border-[#073B70]/30 text-[#073B70]"
                      : "bg-red-50 border-red-300 text-red-700"
                  }`}
                >
                  {feedback.text}
                </div>
              )}
            </form>

            <div className="border border-hairline divide-y divide-hairline">
              {medicines.map((med) => (
                <div
                  key={med.id}
                  className="p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center text-sm"
                >
                  <div className="md:col-span-5">
                    <p className="font-serif text-lg text-espresso">{med.brand_name}</p>
                    <p className="text-xs text-umber">
                      {med.salt_composition} • {med.manufacturer_name}
                    </p>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-[10px] font-mono text-umber">MRP (₹)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={med.mrp}
                      onChange={(e) => handleMrpChange(med.id, Number(e.target.value))}
                      className="w-24 border border-hairline bg-alabaster px-2 py-1 font-mono text-xs"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-[10px] font-mono text-umber">STOCK</label>
                    <input
                      type="number"
                      value={med.stock_quantity}
                      onChange={(e) => handleStockChange(med.id, Number(e.target.value))}
                      className="w-20 border border-hairline bg-alabaster px-2 py-1 font-mono text-xs"
                    />
                  </div>
                  <div className="md:col-span-2 font-mono text-xs">
                    {med.is_rx ? "Rx Required" : "OTC"}
                  </div>
                  <div className="md:col-span-1 flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleDeleteMed(med.id)}
                      className="p-1.5 text-umber hover:text-amber"
                      aria-label="Delete medicine"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "import" && (
          <div className="space-y-6">
            <div className="border border-hairline p-6 bg-ivory/40 space-y-4">
              <h2 className="font-serif text-2xl text-espresso">
                Bulk Excel / CSV Inventory Import
              </h2>
              <p className="text-sm text-umber">
                Upload an <code>.xlsx</code> or <code>.csv</code> file with columns:{" "}
                <span className="font-mono text-xs">
                  brand_name, generic_name, salt_composition, manufacturer_name, strength, pack_size, mrp, stock_quantity, is_rx
                </span>
              </p>
              <input
                type="file"
                accept=".xlsx,.xls,.csv"
                onChange={handleFileUpload}
                className="block text-sm font-mono"
              />
              {importMessage && (
                <div className="p-3 border border-forest/40 bg-alabaster text-forest text-sm flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  {importMessage}
                </div>
              )}
            </div>

            {importRows.length > 0 && (
              <div className="border border-hairline p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h3 className="font-serif text-xl">
                    Import Preview ({importRows.length} rows)
                  </h3>
                  <div className="flex items-center gap-3 text-xs font-mono">
                    <span>On Duplicate:</span>
                    <select
                      value={duplicateAction}
                      onChange={(e) =>
                        setDuplicateAction(e.target.value as "skip" | "update")
                      }
                      className="border border-hairline bg-alabaster px-2 py-1"
                    >
                      <option value="skip">Skip Existing</option>
                      <option value="update">Update MRP &amp; Stock</option>
                    </select>
                    <button
                      type="button"
                      onClick={commitImport}
                      className="px-4 py-2 bg-forest text-alabaster"
                    >
                      Commit Valid Rows
                    </button>
                  </div>
                </div>

                <div className="divide-y divide-hairline text-xs">
                  {importRows.map((row, idx) => (
                    <div key={idx} className="py-2 flex justify-between gap-4">
                      <div>
                        <span className="font-medium text-espresso">{row.brand_name || "—"}</span>{" "}
                        <span className="text-umber">({row.generic_name || "—"})</span>
                      </div>
                      <div className="font-mono">
                        {row.error ? (
                          <span className="text-amber">{row.error}</span>
                        ) : row.isDuplicate ? (
                          <span className="text-amber">Duplicate</span>
                        ) : (
                          <span className="text-forest">Ready</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {tab === "audit" && (
          <div className="border border-hairline divide-y divide-hairline">
            {auditLogs.length === 0 ? (
              <p className="p-8 text-sm text-umber text-center">
                No inventory changes recorded in this session yet.
              </p>
            ) : (
              auditLogs.map((log) => (
                <div key={log.id} className="p-4 flex justify-between text-xs font-mono">
                  <span>
                    {log.action} • {log.entity_type} ({log.entity_id})
                  </span>
                  <span className="text-umber">
                    {new Date(log.created_at).toLocaleTimeString()}
                  </span>
                </div>
              ))
            )}
          </div>
        )}

        {tab === "settings" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="border border-hairline p-6 space-y-4">
              <h2 className="font-serif text-2xl">Store &amp; License Details</h2>
              <div className="space-y-3 text-sm">
                <label className="block">
                  <span className="text-xs font-mono text-umber">Pharmacy Name</span>
                  <input
                    value={store.name}
                    onChange={(e) => setStore({ ...store, name: e.target.value })}
                    className="w-full border border-hairline bg-alabaster px-3 py-2 mt-1"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-mono text-umber">Drug License Number</span>
                  <input
                    value={store.license_number}
                    onChange={(e) => setStore({ ...store, license_number: e.target.value })}
                    className="w-full border border-hairline bg-alabaster px-3 py-2 mt-1 font-mono"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-mono text-umber">License Holder</span>
                  <input
                    value={store.license_holder}
                    onChange={(e) => setStore({ ...store, license_holder: e.target.value })}
                    className="w-full border border-hairline bg-alabaster px-3 py-2 mt-1"
                  />
                </label>
              </div>
            </div>

            <div className="border border-hairline p-6 space-y-4">
              <h2 className="font-serif text-2xl">Pharmacist Profile</h2>
              <div className="space-y-3 text-sm">
                <label className="block">
                  <span className="text-xs font-mono text-umber">Pharmacist Name</span>
                  <input
                    value={pharmacist.name}
                    onChange={(e) => setPharmacist({ ...pharmacist, name: e.target.value })}
                    className="w-full border border-hairline bg-alabaster px-3 py-2 mt-1"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-mono text-umber">Registration Number</span>
                  <input
                    value={pharmacist.registration_number}
                    onChange={(e) =>
                      setPharmacist({ ...pharmacist, registration_number: e.target.value })
                    }
                    className="w-full border border-hairline bg-alabaster px-3 py-2 mt-1 font-mono"
                  />
                </label>
              </div>
            </div>
          </div>
        )}

        {tab === "enquiries" && (
          <div className="border border-hairline divide-y divide-hairline">
            {enquiries.map((enq) => (
              <div key={enq.id} className="p-4 flex flex-wrap items-center justify-between gap-4 text-sm">
                <div>
                  <p className="font-medium text-espresso">{enq.medicine_query}</p>
                  <p className="text-xs text-umber">
                    {enq.customer_name} • {enq.phone}
                  </p>
                </div>
                <select
                  value={enq.status}
                  onChange={(e) =>
                    setEnquiries((prev) =>
                      prev.map((item) =>
                        item.id === enq.id
                          ? { ...item, status: e.target.value as CustomerEnquiry["status"] }
                          : item
                      )
                    )
                  }
                  className="border border-hairline bg-alabaster px-2.5 py-1 text-xs font-mono"
                >
                  <option value="Pending">Pending</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
