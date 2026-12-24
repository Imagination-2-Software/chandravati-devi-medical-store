"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function assertUuid(id: string) {
  if (!UUID_RE.test(id)) {
    throw new Error("Invalid medicine ID (expected database UUID).");
  }
}

async function assertAdmin() {
  const supabase = await createClient();
  if (!supabase) {
    throw new Error("Supabase is not configured.");
  }
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    throw new Error("Unauthorized: Please sign in.");
  }
  const { data: isAdmin, error } = await supabase.rpc("is_admin");
  if (error || !isAdmin) {
    throw new Error("Forbidden: Admin access required.");
  }
  return { supabase, user };
}

export async function addMedicineAction(input: {
  brand_name: string;
  generic_name: string;
  salt_composition: string;
  manufacturer_name: string;
  category: string;
  dosage_form: string;
  strength: string;
  pack_size: string;
  mrp: number;
  stock_quantity: number;
  is_rx: boolean;
}) {
  try {
    const { supabase, user } = await assertAdmin();
    if (!input.brand_name.trim() || !input.generic_name.trim() || !input.manufacturer_name.trim()) {
      return { ok: false as const, error: "Brand, generic name, and manufacturer are required." };
    }
    if (Number.isNaN(input.mrp) || input.mrp < 0 || Number.isNaN(input.stock_quantity) || input.stock_quantity < 0) {
      return { ok: false as const, error: "MRP and stock quantity cannot be negative." };
    }

    const { data, error } = await supabase
      .from("medicines")
      .insert({
        brand_name: input.brand_name.trim(),
        generic_name: input.generic_name.trim(),
        salt_composition: input.salt_composition.trim() || input.generic_name.trim(),
        manufacturer_name: input.manufacturer_name.trim(),
        category: input.category,
        dosage_form: input.dosage_form,
        strength: input.strength.trim(),
        pack_size: input.pack_size.trim(),
        mrp: Number(input.mrp),
        stock_quantity: Math.floor(Number(input.stock_quantity)),
        low_stock_threshold: 10,
        is_rx: Boolean(input.is_rx),
        is_active: true,
      })
      .select("id, brand_name, generic_name, salt_composition, manufacturer_name, category, dosage_form, strength, pack_size, mrp, stock_quantity, low_stock_threshold, is_rx, is_active, updated_at")
      .single();

    if (error || !data) {
      return { ok: false as const, error: error?.message || "Failed to insert medicine." };
    }

    await supabase.from("audit_logs").insert({
      entity_type: "medicine",
      entity_id: data.id,
      action: "CREATE",
      changed_fields: { brand_name: { old: null, new: data.brand_name } },
      performed_by: user.id,
    });

    revalidatePath("/admin/medicines");
    revalidatePath("/admin/stock");
    revalidatePath("/admin/dashboard");
    revalidatePath("/medicines");

    return {
      ok: true as const,
      data: {
        id: String(data.id),
        brand_name: String(data.brand_name),
        generic_name: String(data.generic_name),
        salt_composition: String(data.salt_composition),
        manufacturer_name: String(data.manufacturer_name),
        category: String(data.category),
        dosage_form: String(data.dosage_form),
        strength: String(data.strength),
        pack_size: String(data.pack_size),
        mrp: Number(data.mrp),
        stock_quantity: Number(data.stock_quantity),
        low_stock_threshold: Number(data.low_stock_threshold),
        is_rx: Boolean(data.is_rx),
        is_active: Boolean(data.is_active),
        updated_at: String(data.updated_at),
      },
    };
  } catch (err) {
    return {
      ok: false as const,
      error: err instanceof Error ? err.message : "Failed to save medicine.",
    };
  }
}

export async function updateMedicineFieldAction(
  id: string,
  field: "mrp" | "stock_quantity",
  oldVal: number,
  newVal: number
) {
  const { supabase, user } = await assertAdmin();
  if (Number.isNaN(newVal) || newVal < 0) {
    throw new Error("Value cannot be negative.");
  }

  const { error } = await supabase
    .from("medicines")
    .update({ [field]: newVal, updated_at: new Date().toISOString() })
    .eq("id", id);

  if (error) throw new Error(error.message);

  await supabase.from("audit_logs").insert({
    entity_type: "medicine",
    entity_id: id,
    action: field === "mrp" ? "PRICE_UPDATE" : "STOCK_UPDATE",
    changed_fields: { [field]: { old: oldVal, new: newVal } },
    performed_by: user.id,
  });

  revalidatePath("/admin/medicines");
  revalidatePath("/admin/stock");
  revalidatePath("/admin/dashboard");
  revalidatePath("/medicines");
}

export async function deleteMedicineAction(id: string, brandName: string) {
  const { supabase, user } = await assertAdmin();
  const { error } = await supabase.from("medicines").delete().eq("id", id);
  if (error) throw new Error(error.message);

  await supabase.from("audit_logs").insert({
    entity_type: "medicine",
    entity_id: id,
    action: "DELETE",
    changed_fields: { brand_name: { old: brandName, new: null } },
    performed_by: user.id,
  });

  revalidatePath("/admin/medicines");
  revalidatePath("/admin/stock");
  revalidatePath("/admin/dashboard");
  revalidatePath("/medicines");
}

export async function updateStockWithAuditAction(input: {
  id: string;
  brand_name: string;
  old_qty: number;
  new_qty: number;
  new_mrp: number;
  notes: string;
}) {
  const { supabase, user } = await assertAdmin();
  assertUuid(input.id);
  if (input.new_qty < 0 || input.new_mrp < 0) {
    throw new Error("Stock quantity and MRP cannot be negative.");
  }

  const { error } = await supabase
    .from("medicines")
    .update({
      stock_quantity: input.new_qty,
      mrp: input.new_mrp,
      updated_at: new Date().toISOString(),
    })
    .eq("id", input.id);

  if (error) throw new Error(error.message);

  await Promise.all([
    supabase.from("audit_logs").insert({
      entity_type: "medicine",
      entity_id: input.id,
      action: "WEEKLY_STOCK_UPDATE",
      changed_fields: {
        stock_quantity: { old: input.old_qty, new: input.new_qty },
        mrp: { old: null, new: input.new_mrp },
      },
      performed_by: user.id,
    }),
    supabase.from("stock_audits").insert({
      audited_by: user.email || "Admin",
      items_updated: 1,
      notes: `${input.brand_name}: ${input.old_qty} → ${input.new_qty}. ${input.notes}`.trim(),
    }),
  ]);

  revalidatePath("/admin/stock");
  revalidatePath("/admin/dashboard");
  revalidatePath("/medicines");
}

export async function updateEnquiryStatusAction(
  id: string,
  status: "Pending" | "Contacted" | "Resolved"
) {
  const { supabase } = await assertAdmin();
  const { error } = await supabase
    .from("enquiries")
    .update({ status })
    .eq("id", id);

  if (error) throw new Error(error.message);

  revalidatePath("/admin/enquiries");
  revalidatePath("/admin/dashboard");
}

export async function updateStoreSettingsAction(
  id: string,
  payload: {
    name: string;
    address: string;
    phone: string;
    whatsapp: string;
    email: string;
    license_number: string;
    license_holder: string;
  }
) {
  const { supabase } = await assertAdmin();
  const { error } = await supabase
    .from("store_settings")
    .update({ ...payload, updated_at: new Date().toISOString() })
    .eq("id", id);

  if (error) throw new Error(error.message);

  revalidatePath("/admin/settings");
  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/drug-licence");
  revalidatePath("/contact");
}

export async function updatePharmacistAction(
  id: string,
  payload: {
    name: string;
    qualification: string;
    registration_number: string;
  }
) {
  const { supabase } = await assertAdmin();
  const { error } = await supabase
    .from("pharmacists")
    .update(payload)
    .eq("id", id);

  if (error) throw new Error(error.message);

  revalidatePath("/admin/settings");
  revalidatePath("/pharmacist");
}
