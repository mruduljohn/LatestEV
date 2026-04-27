-- LatestEV Initial Schema
-- Run this in Supabase SQL Editor

-- Vehicles table
CREATE TABLE IF NOT EXISTS vehicles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  brand TEXT NOT NULL,
  model TEXT NOT NULL,
  variant TEXT,
  body_type TEXT,
  image_url TEXT,

  -- Price
  ex_showroom_price_lakhs DECIMAL,

  -- Range & Battery
  battery_capacity_kwh DECIMAL,
  claimed_range_km INTEGER,
  real_world_range_km INTEGER,
  battery_type TEXT,

  -- Performance
  power_kw DECIMAL,
  power_bhp DECIMAL,
  torque_nm INTEGER,
  zero_to_hundred DECIMAL,
  top_speed_kmph INTEGER,

  -- Charging
  ac_charge_time_hours DECIMAL,
  dc_fast_charge_time_min INTEGER,
  charge_port_type TEXT,
  home_charging_support BOOLEAN DEFAULT true,

  -- Dimensions
  length_mm INTEGER,
  width_mm INTEGER,
  height_mm INTEGER,
  wheelbase_mm INTEGER,
  ground_clearance_mm INTEGER,
  boot_space_litres INTEGER,
  kerb_weight_kg INTEGER,

  -- Features
  has_adas BOOLEAN DEFAULT false,
  has_connected_car BOOLEAN DEFAULT false,
  has_sunroof BOOLEAN DEFAULT false,
  airbag_count INTEGER,
  infotainment_screen_inches DECIMAL,

  -- Warranty
  vehicle_warranty_years INTEGER,
  vehicle_warranty_km INTEGER,
  battery_warranty_years INTEGER,
  battery_warranty_km INTEGER,

  -- Meta
  is_available BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_vehicles_brand ON vehicles(brand);
CREATE INDEX IF NOT EXISTS idx_vehicles_slug ON vehicles(slug);

-- Articles table
CREATE TABLE IF NOT EXISTS articles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  summary TEXT,
  source_url TEXT UNIQUE NOT NULL,
  source_name TEXT,
  image_url TEXT,
  category TEXT DEFAULT 'general',
  published_at TIMESTAMPTZ,
  fetched_at TIMESTAMPTZ DEFAULT now(),
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_articles_published ON articles(published_at DESC);
CREATE INDEX IF NOT EXISTS idx_articles_category ON articles(category);

-- Row Level Security
ALTER TABLE vehicles ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public read vehicles" ON vehicles;
CREATE POLICY "Public read vehicles" ON vehicles FOR SELECT USING (true);

ALTER TABLE articles ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public read articles" ON articles;
CREATE POLICY "Public read articles" ON articles FOR SELECT USING (true);
