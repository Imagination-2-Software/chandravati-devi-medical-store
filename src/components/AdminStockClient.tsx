"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { PublicMedicine } from "@/types/database";
import { updateStockWithAuditAction } from "@/app/admin/actions";

export default function AdminStockClient({
  initialMedicines,
  lastAuditDate,
  isPreview = false,
}: {
  initialMedicines: PublicMedicine[];
  lastAuditDate: string;
  isPreview?: boolean;
}) {
  const [medicines, setMedicines] = useState(initialMedicines);
  const [drafts, setDrafts] = useState<
    Record<string, { qty: string; mrp: string; notes: string }>
  >({});
  const [savingId, setSavingId] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const handleSave = async (med: PublicMedicine) => {
    if (isPreview) {
      setMessage({
        type: "ok",
        text: "Preview mode: Stock changes are not saved. Please sign in as an admin to update actual stock.",
      });
      return;
    }

    const draft = drafts[med.id];
    const newQty = Number(draft?.qty ?? med.stock_quantity);
    const newMrp = Number(draft?.mrp ?? med.mrp);
    const notes = draft?.notes || "";

    setSavingId(med.id);
    setMessage(null);
    try {
      await updateStockWithAuditAction({
        id: med.id,
        brand_name: med.brand_name,
        old_qty: med.stock_quantity,
        new_qty: newQty,
        new_mrp: newMrp,
        notes,
      });
      setMedicines((prev) =>
        prev.map((m) =>
          m.id === med.id ? { ...m, stock_quantity: newQty, mrp: newMrp } : m
        )
      );
      setMessage({ type: "ok", text: `Updated stock for ${med.brand_name}.` });
    } catch (err) {
      setMessage({
        type: "err",
        text: err instanceof Error ? err.message : "Failed to update stock.",
      });
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#C8E2F0] rounded-[20px] p-5 shadow-xs flex flex-wrap items-center justify-between gap-4 text-sm">
        <div>
          <span className="text-xs font-mono uppercase text-[#526A7D]">
            Last Stock Audit
          </span>
          <p className="font-mono font-semibold text-[#073B70]">{lastAuditDate}</p>
        </div>
        <span className="text-xs font-mono text-[#526A7D]">
          {isPreview
            ? `${medicines.length} illustrative preview items`
            : `${medicines.length} formulations tracked`}
        </span>
      </div>

      {message && (
        <div
          className={`p-3.5 rounded-2xl border text-xs flex items-center gap-2 ${
            message.type === "ok"
              ? "bg-[#EDF8FD] border-[#073B70]/30 text-[#073B70]"
              : "bg-red-50 border-red-300 text-red-700"
          }`}
        >
          {message.type === "ok" ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0" />
          )}
          <span>{message.text}</span>
        </div>
      )}

      <div className="bg-white border border-[#C8E2F0] rounded-[20px] divide-y divide-[#C8E2F0] shadow-xs">
        {medicines.length === 0 ? (
          <div className="p-8 text-center space-y-3">
            <p className="text-sm text-[#526A7D]">
              No medicines found in the database yet.
            </p>
            <Link
              href="/admin/medicines"
              className="inline-flex items-center px-5 py-2 rounded-full bg-[#073B70] text-white text-xs font-semibold hover:bg-[#052D56]"
            >
              Add Medicines →
            </Link>
          </div>
        ) : (
        medicines.map((med) => {
          const isLow = med.stock_quantity <= med.low_stock_threshold;
          const draft = drafts[med.id] ?? {
            qty: String(med.stock_quantity),
            mrp: String(med.mrp),
            notes: "",
          };
          return (
            <div
              key={med.id}
              className="p-4 grid grid-cols-1 lg:grid-cols-12 gap-3 items-center text-sm"
            >
              <div className="lg:col-span-4">
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-[#073B70]">{med.brand_name}</p>
                  {isLow && (
                    <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-mono">
                      Low Stock
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#526A7D]">
                  {med.salt_composition} • {med.pack_size}
                </p>
              </div>

              <div className="lg:col-span-2">
                <label className="block text-[10px] font-mono text-[#526A7D]">
                  STOCK QTY
                </label>
                <input
                  type="number"
                  min={0}
                  value={draft.qty}
                  onChange={(e) =>
                    setDrafts((prev) => ({
                      ...prev,
                      [med.id]: { ...draft, qty: e.target.value },
                    }))
                  }
                  className="w-24 rounded-full border border-[#C8E2F0] px-3 py-1 font-mono text-xs"
                />
              </div>

              <div className="lg:col-span-2">
                <label className="block text-[10px] font-mono text-[#526A7D]">
                  MRP (₹)
                </label>
                <input
                  type="number"
                  min={0}
                  step="0.01"
                  value={draft.mrp}
                  onChange={(e) =>
                    setDrafts((prev) => ({
                      ...prev,
                      [med.id]: { ...draft, mrp: e.target.value },
                    }))
                  }
                  className="w-24 rounded-full border border-[#C8E2F0] px-3 py-1 font-mono text-xs"
                />
              </div>

              <div className="lg:col-span-2">
                <input
                  type="text"
                  placeholder="Audit note"
                  value={draft.notes}
                  onChange={(e) =>
                    setDrafts((prev) => ({
                      ...prev,
                      [med.id]: { ...draft, notes: e.target.value },
                    }))
                  }
                  className="w-full rounded-full border border-[#C8E2F0] px-3 py-1 text-xs"
                />
              </div>

              <div className="lg:col-span-2 flex lg:justify-end">
                <button
                  type="button"
                  disabled={savingId === med.id}
                  onClick={() => handleSave(med)}
                  className="px-4 py-1.5 rounded-full bg-[#073B70] text-white text-xs font-semibold hover:bg-[#052D56] disabled:opacity-50"
                >
                  {savingId === med.id ? "Saving..." : "Update"}
                </button>
              </div>
            </div>
          );
        })
        )}
      </div>
    </div>
  );
}
