import { createClient } from "@/lib/supabase/server";
import {
  INITIAL_MEDICINES,
  INITIAL_PHARMACIST,
  INITIAL_STORE_SETTINGS,
} from "@/lib/data/seed";

export async function getStorefrontData() {
  const supabase = await createClient();

  let store = INITIAL_STORE_SETTINGS;
  let pharmacist = INITIAL_PHARMACIST;
  let medicines = INITIAL_MEDICINES;

  if (supabase) {
    const [storeRes, pharmRes, medRes] = await Promise.all([
      supabase
        .from("store_settings")
        .select(
          "id, name, tagline_en, tagline_hi, address, phone, whatsapp, email, maps_url, opening_hours, classification, license_number, license_holder, license_valid_until"
        )
        .limit(1)
        .maybeSingle(),
      supabase
        .from("pharmacists")
        .select(
          "id, name, registration_number, qualification, photo_url, bio_en, bio_hi, is_active"
        )
        .eq("is_active", true)
        .limit(1)
        .maybeSingle(),
      supabase
        .from("medicines")
        .select(
          "id, brand_name, generic_name, salt_composition, manufacturer_name, category, dosage_form, strength, pack_size, mrp, stock_quantity, low_stock_threshold, is_rx, updated_at"
        )
        .eq("is_active", true)
        .order("brand_name", { ascending: true })
        .limit(50),
    ]);

    if (storeRes.data) store = storeRes.data;
    if (pharmRes.data) pharmacist = pharmRes.data;
    if (medRes.data && medRes.data.length > 0) medicines = medRes.data;
  }

  return { store, pharmacist, medicines };
}
