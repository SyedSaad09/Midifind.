-- ==========================================
-- Medified Supabase Setup & Seed Script
-- Copy and run this entire script in your Supabase SQL Editor
-- ==========================================

-- 1. Create Tables
CREATE TABLE public.hospitals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  location TEXT NOT NULL,
  address TEXT NOT NULL,
  latitude DOUBLE PRECISION NOT NULL,
  longitude DOUBLE PRECISION NOT NULL,
  distance_km DOUBLE PRECISION NOT NULL,
  phone TEXT NOT NULL,
  is_online BOOLEAN DEFAULT TRUE,
  login_id TEXT UNIQUE NOT NULL,
  region TEXT NOT NULL DEFAULT 'India',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.bed_availability (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  hospital_id UUID REFERENCES public.hospitals(id) ON DELETE CASCADE,
  bed_type TEXT NOT NULL,
  total_beds INT NOT NULL,
  available_beds INT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('AVAILABLE', 'MODERATE', 'CRITICAL')),
  last_updated TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Turn on Row Level Security (RLS)
ALTER TABLE public.hospitals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bed_availability ENABLE ROW LEVEL SECURITY;

-- 3. Create public Read Policies (Anyone can see the beds)
CREATE POLICY "Public profiles are viewable by everyone." 
ON public.hospitals FOR SELECT USING (true);

CREATE POLICY "Public bed availability is viewable by everyone." 
ON public.bed_availability FOR SELECT USING (true);

-- 4. Enable Realtime capabilities so clients immediately see bed updates
alter publication supabase_realtime add table public.bed_availability;

-- 5. Seed Data (Regional Hospitals)
INSERT INTO public.hospitals (id, name, location, address, latitude, longitude, distance_km, phone, is_online, login_id, region)
VALUES 
  ('11111111-1111-1111-1111-111111111111', 'AIIMS Delhi', 'Ansari Nagar', 'Ansari Nagar, New Delhi', 28.5672, 77.2100, 0, '+91 11-26588500', true, 'AIIMS_DEL', 'Delhi'),
  ('22222222-2222-2222-2222-222222222222', 'Lilavati Hospital', 'Bandra West', 'Bandra West, Mumbai', 19.0514, 72.8282, 0, '+91 22-26751000', true, 'LILA_MUM', 'Mumbai'),
  ('33333333-3333-3333-3333-333333333333', 'Manipal Hospital', 'Old Airport Road', 'HAL Old Airport Rd, Bangalore', 12.9592, 77.6444, 0, '+91 80-25024444', true, 'MANI_BLR', 'Bangalore');

-- Seed Bed Availability for Yashoda
INSERT INTO public.bed_availability (hospital_id, bed_type, total_beds, available_beds, status) VALUES 
('11111111-1111-1111-1111-111111111111', 'ICU', 20, 2, 'CRITICAL'),
('11111111-1111-1111-1111-111111111111', 'Oxygen', 50, 15, 'AVAILABLE'),
('11111111-1111-1111-1111-111111111111', 'Ventilator', 10, 1, 'CRITICAL'),
('11111111-1111-1111-1111-111111111111', 'General', 100, 45, 'AVAILABLE');

-- Seed Bed Availability for Icon
INSERT INTO public.bed_availability (hospital_id, bed_type, total_beds, available_beds, status) VALUES 
('22222222-2222-2222-2222-222222222222', 'ICU', 15, 0, 'CRITICAL'),
('22222222-2222-2222-2222-222222222222', 'Oxygen', 40, 5, 'MODERATE'),
('22222222-2222-2222-2222-222222222222', 'Cardiac', 10, 3, 'MODERATE'),
('22222222-2222-2222-2222-222222222222', 'General', 80, 20, 'AVAILABLE');

-- Seed Bed Availability for Global
INSERT INTO public.bed_availability (hospital_id, bed_type, total_beds, available_beds, status) VALUES 
('33333333-3333-3333-3333-333333333333', 'ICU', 25, 8, 'AVAILABLE'),
('33333333-3333-3333-3333-333333333333', 'Oxygen', 60, 2, 'CRITICAL'),
('33333333-3333-3333-3333-333333333333', 'Oncology', 15, 4, 'MODERATE'),
('33333333-3333-3333-3333-333333333333', 'General', 120, 10, 'MODERATE');

-- IMPORTANT: You will also temporarily allow authenticated/unauthenticated users 
-- to UPDATE for demo purposes, or manage it securely through Supabase Auth later.
CREATE POLICY "Allow demo updates" ON public.bed_availability FOR UPDATE USING (true);
