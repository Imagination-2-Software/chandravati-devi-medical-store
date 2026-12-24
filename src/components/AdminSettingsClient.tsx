"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { Pharmacist, PublicStoreSettings } from "@/types/database";
import {
  updatePharmacistAction,
  updateStoreSettingsAction,
} from "@/app/admin/actions";

export default function AdminSettingsClient({
  initialStore,
  initialPharmacist,
  isPreview = false,
}: {
  initialStore: PublicStoreSettings;
  initialPharmacist: Pharmacist;
  isPreview?: boolean;
}) {
  const [store, setStore] = useState(initialStore);
  const [pharmacist, setPharmacist] = useState(initialPharmacist);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const handleSaveStore = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      await updateStoreSettingsAction(store.id, {
        name: store.name,
        address: store.address,
        phone: store.phone,
        whatsapp: store.whatsapp,
        email: store.email,
        license_number: store.license_number,
        license_holder: store.license_holder,
      });
      setMessage({ type: "ok", text: "Store settings saved to Supabase." });
    } catch (err) {
      setMessage({
        type: "err",
        text: err instanceof Error ? err.message : "Failed to save store settings.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleSavePharmacist = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      await updatePharmacistAction(pharmacist.id, {
        name: pharmacist.name,
        qualification: pharmacist.qualification,
        registration_number: pharmacist.registration_number,
      });
      setMessage({ type: "ok", text: "Pharmacist profile saved to Supabase." });
    } catch (err) {
      setMessage({
        type: "err",
        text: err instanceof Error ? err.message : "Failed to save pharmacist.",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <form
          onSubmit={handleSaveStore}
          className="bg-white border border-[#C8E2F0] rounded-[20px] p-6 shadow-xs space-y-4 text-sm"
        >
          <h2 className="font-semibold text-lg text-[#073B70]">Store Details</h2>
          <input
            required
            value={store.name}
            onChange={(e) => setStore({ ...store, name: e.target.value })}
            placeholder="Store Name"
            className="w-full rounded-full border border-[#C8E2F0] px-4 py-2"
          />
          <input
            required
            value={store.address}
            onChange={(e) => setStore({ ...store, address: e.target.value })}
            placeholder="Address"
            className="w-full rounded-full border border-[#C8E2F0] px-4 py-2"
          />
          <input
            required
            value={store.phone}
            onChange={(e) => setStore({ ...store, phone: e.target.value })}
            placeholder="Phone"
            className="w-full rounded-full border border-[#C8E2F0] px-4 py-2 font-mono"
          />
          <input
            required
            value={store.license_number}
            onChange={(e) =>
              setStore({ ...store, license_number: e.target.value })
            }
            placeholder="Licence Numbers"
            className="w-full rounded-full border border-[#C8E2F0] px-4 py-2 font-mono"
          />
          <button
            type="submit"
            disabled={isPreview || saving}
            className="px-6 py-2 rounded-full bg-[#073B70] text-white text-xs font-semibold hover:bg-[#052D56] disabled:opacity-50"
          >
            {isPreview ? "Preview Only (Read-Only)" : "Save Store Settings"}
          </button>
        </form>

        <form
          onSubmit={handleSavePharmacist}
          className="bg-white border border-[#C8E2F0] rounded-[20px] p-6 shadow-xs space-y-4 text-sm"
        >
          <h2 className="font-semibold text-lg text-[#073B70]">
            Pharmacist Profile
          </h2>
          <input
            required
            value={pharmacist.name}
            onChange={(e) =>
              setPharmacist({ ...pharmacist, name: e.target.value })
            }
            placeholder="Pharmacist Name"
            className="w-full rounded-full border border-[#C8E2F0] px-4 py-2"
          />
          <input
            required
            value={pharmacist.qualification}
            onChange={(e) =>
              setPharmacist({ ...pharmacist, qualification: e.target.value })
            }
            placeholder="Qualification"
            className="w-full rounded-full border border-[#C8E2F0] px-4 py-2"
          />
          <input
            required
            value={pharmacist.registration_number}
            onChange={(e) =>
              setPharmacist({
                ...pharmacist,
                registration_number: e.target.value,
              })
            }
            placeholder="Registration Number"
            className="w-full rounded-full border border-[#C8E2F0] px-4 py-2 font-mono"
          />
          <button
            type="submit"
            disabled={isPreview || saving}
            className="px-6 py-2 rounded-full bg-[#073B70] text-white text-xs font-semibold hover:bg-[#052D56] disabled:opacity-50"
          >
            {isPreview ? "Preview Only (Read-Only)" : "Save Pharmacist Profile"}
          </button>
        </form>
      </div>
    </div>
  );
}
