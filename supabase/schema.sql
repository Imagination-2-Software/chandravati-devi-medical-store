-- Enable trigram extension for typo-tolerant and partial medicine search
CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- Admin Users table for strict role verification
CREATE TABLE IF NOT EXISTS admin_users (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Helper function to verify if the current authenticated user is an admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admin_users WHERE user_id = auth.uid()
  );
$$;

CREATE TABLE IF NOT EXISTS store_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL DEFAULT 'Chandravati Devi Medical Store',
  tagline_en TEXT NOT NULL DEFAULT 'Trusted care, dispensed with precision.',
  tagline_hi TEXT NOT NULL DEFAULT 'विश्वसनीय देखभाल, सटीक सेवा के साथ।',
  address TEXT NOT NULL,
  phone TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  email TEXT NOT NULL,
  maps_url TEXT NOT NULL,
  opening_hours JSONB NOT NULL DEFAULT '{}'::jsonb,
  classification TEXT NOT NULL DEFAULT 'Retail Pharmacy (Uttar Pradesh)',
  license_number TEXT NOT NULL,
  license_holder TEXT NOT NULL,
  license_valid_until DATE NOT NULL,
  license_doc_path TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS pharmacists (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  registration_number TEXT NOT NULL,
  qualification TEXT NOT NULL DEFAULT 'B.Pharm, Registered Pharmacist',
  photo_url TEXT,
  bio_en TEXT,
  bio_hi TEXT,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS manufacturers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  contact_info TEXT,
  price_list_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS medicines (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_name TEXT NOT NULL,
  generic_name TEXT NOT NULL,
  salt_composition TEXT NOT NULL,
  manufacturer_id UUID REFERENCES manufacturers(id) ON DELETE SET NULL,
  manufacturer_name TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'General',
  dosage_form TEXT NOT NULL DEFAULT 'Tablet',
  strength TEXT NOT NULL,
  pack_size TEXT NOT NULL,
  mrp NUMERIC(10, 2) NOT NULL CHECK (mrp >= 0),
  stock_quantity INTEGER NOT NULL DEFAULT 0 CHECK (stock_quantity >= 0),
  low_stock_threshold INTEGER NOT NULL DEFAULT 10,
  is_rx BOOLEAN NOT NULL DEFAULT false,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_medicines_brand_trgm ON medicines USING GIN (brand_name gin_trgm_ops);
CREATE INDEX IF NOT EXISTS idx_medicines_generic_trgm ON medicines USING GIN (generic_name gin_trgm_ops);
CREATE INDEX IF NOT EXISTS idx_medicines_salt_trgm ON medicines USING GIN (salt_composition gin_trgm_ops);
CREATE INDEX IF NOT EXISTS idx_medicines_mfr_trgm ON medicines USING GIN (manufacturer_name gin_trgm_ops);

CREATE TABLE IF NOT EXISTS audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_type TEXT NOT NULL,
  entity_id UUID NOT NULL,
  action TEXT NOT NULL,
  changed_fields JSONB NOT NULL DEFAULT '{}'::jsonb,
  performed_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS stock_audits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  audited_by TEXT NOT NULL,
  audit_date DATE NOT NULL DEFAULT CURRENT_DATE,
  items_updated INTEGER NOT NULL DEFAULT 0,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  medicine_query TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Contacted', 'Resolved')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE store_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE pharmacists ENABLE ROW LEVEL SECURITY;
ALTER TABLE manufacturers ENABLE ROW LEVEL SECURITY;
ALTER TABLE medicines ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE stock_audits ENABLE ROW LEVEL SECURITY;
ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;

-- Public (anon + authenticated) Read Policies
CREATE POLICY "Public can read active medicines" ON medicines
  FOR SELECT TO anon, authenticated USING (is_active = true);

CREATE POLICY "Public can read active pharmacists" ON pharmacists
  FOR SELECT TO anon, authenticated USING (is_active = true);

CREATE POLICY "Public can read store settings" ON store_settings
  FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "Public can read manufacturer names" ON manufacturers
  FOR SELECT TO anon, authenticated USING (true);

-- Public can submit enquiries, but cannot read, update, or delete others' enquiries
CREATE POLICY "Public can insert enquiries" ON enquiries
  FOR INSERT TO anon, authenticated WITH CHECK (true);

-- Admin-Only Policies (verified via public.is_admin())
CREATE POLICY "Admins full access admin_users" ON admin_users
  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "Admins full access medicines" ON medicines
  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "Admins full access audit_logs" ON audit_logs
  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "Admins full access stock_audits" ON stock_audits
  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "Admins full access enquiries" ON enquiries
  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "Admins full access store_settings" ON store_settings
  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "Admins full access pharmacists" ON pharmacists
  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "Admins full access manufacturers" ON manufacturers
  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
