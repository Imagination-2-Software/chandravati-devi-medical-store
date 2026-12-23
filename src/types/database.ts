export type AvailabilityStatus = "In Stock" | "Low Stock" | "Out of Stock";

export interface PublicMedicine {
  id: string;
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
  low_stock_threshold: number;
  is_rx: boolean;
  updated_at: string;
}

export interface AdminMedicine extends PublicMedicine {
  manufacturer_id?: string | null;
  is_active: boolean;
}

export interface PublicStoreSettings {
  id: string;
  name: string;
  tagline_en: string;
  tagline_hi: string;
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  maps_url: string;
  opening_hours: Record<string, string>;
  classification: string;
  license_number: string;
  license_holder: string;
  license_valid_until: string;
}

export interface Pharmacist {
  id: string;
  name: string;
  registration_number: string;
  qualification: string;
  photo_url: string | null;
  bio_en: string | null;
  bio_hi: string | null;
  is_active: boolean;
}

export interface AuditLog {
  id: string;
  entity_type: string;
  entity_id: string;
  action: string;
  changed_fields: Record<string, { old: unknown; new: unknown }>;
  performed_by: string | null;
  created_at: string;
}

export interface CustomerEnquiry {
  id: string;
  customer_name: string;
  phone: string;
  medicine_query: string;
  status: "Pending" | "Contacted" | "Resolved";
  created_at: string;
}
