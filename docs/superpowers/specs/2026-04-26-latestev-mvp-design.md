# LatestEV — MVP Design Spec

## Context

LatestEV is a **second-hand EV selling platform** (like Cars24/Spinny) exclusively for electric vehicles in the Indian market. The client needs an MVP/proof-of-concept with a polished landing page and two functional pages: EV Car Comparison and EV News.

The landing page establishes the brand and marketplace positioning. The comparison and news pages are the PoC deliverables — fully functional, data-backed, and production-ready.

---

## Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 15 (App Router, TypeScript) |
| Styling | Tailwind CSS 4 |
| UI Components | skiper-ui (free), reactbits, shadcn/ui primitives |
| Backend/DB | Supabase (project: `hnritdbaszesqqxmbvvv`) |
| News Automation | Supabase Edge Functions + pg_cron |
| Deployment | Vercel |
| Font | Inter (via `next/font/google`) |
| Icons | Lucide React |
| Animations | Framer Motion + reactbits components |

### Key Dependencies

```
next, react, react-dom, typescript
tailwindcss, @tailwindcss/postcss
@supabase/supabase-js, @supabase/ssr
framer-motion, lucide-react, clsx, tailwind-merge
```

Reactbits components are copy-paste (not an npm package) — copied into `src/components/ui/reactbits/`.

Skiper-ui components installed via: `npx shadcn add @skiper-ui/<component-name>`

---

## Design System

### Visual Identity

- **Theme:** Light, clean, minimal — inspired by Apple.com and OpenAI.com
- **No emojis** anywhere in the UI
- **Background:** `#ffffff` (white)
- **Surface:** `#fafbfc`
- **Card BG:** `#f8faf9`
- **Primary Green:** `#16a34a` (used for accents, badges, gradient text)
- **Green Light:** `#f0fdf4` / `#dcfce7` (backgrounds, tags)
- **Text Primary:** `#0f172a` (slate-900)
- **Text Muted:** `#64748b` (slate-500)
- **Text Faint:** `#94a3b8` (slate-400)
- **Border:** `#f1f5f9` (slate-100)
- **Font:** Inter — weights 400, 500, 600, 700, 800, 900
- **Headings:** tight letter-spacing (-0.03em to -0.04em), heavy weight (800-900)
- **Buttons:** pill-shaped (border-radius: 999px), dark primary, outlined secondary
- **Cards:** 16px border-radius, subtle 1px border, elevation on hover
- **Spacing:** very generous — 96px between major sections

### Reactbits Components to Use

| Component | Where |
|-----------|-------|
| `gradient-text` | Hero heading ("go electric.") |
| `count-up` | Stats section numbers |
| `animated-content` / `fade-content` | Scroll reveal on sections |
| `spotlight-card` | Car listing cards |
| `blur-text` | Section headers (subtle entrance) |
| `star-border` or `border-glow` | Featured/highlighted cards |
| `scroll-reveal` | Section entrance animations |

---

## Pages

### 1. Landing Page (`/`)

**Purpose:** Establish LatestEV as a premium pre-owned EV marketplace.

**Sections (top to bottom):**

1. **Navbar** — Logo "LatestEV", links: Buy, Sell, Compare, News. CTA: "List Your EV". Sticky, blurred backdrop.
2. **Hero** — Large heading: "The smarter way to go electric." with gradient green text. Subtext about certified pre-owned EVs. Two CTAs: "Browse Cars" (primary), "Sell Your EV" (secondary). Badge: "India's first pre-owned EV platform".
3. **Gradient strip** — Subtle 1px green gradient divider.
4. **Stats** — 500+ Verified EVs, 15 Brands, 150+ Cities, 98% Happy Buyers. Animated count-up.
5. **How It Works** — 3 steps: Find your match, Inspect & test drive, Own it. Clean numbered layout.
6. **Featured Listings** — 3 car cards with image placeholder, name, year/km/color, range, battery health, price. Hover elevation effect.
7. **Why LatestEV** — 3 value prop cards with SVG icons: Battery Health Report, 200-Point Inspection, 7-Day Returns.
8. **CTA** — "Ready to go electric?" with Browse button.
9. **Footer** — Logo, nav links, copyright.

**Data:** Static/dummy content for MVP. Featured listings are hardcoded or pulled from Supabase if car data is seeded.

**Rendering:** SSG, `revalidate: 3600`

---

### 2. Car Comparison Page (`/compare`)

**Purpose:** Allow users to compare 2 EVs side-by-side with detailed specs.

**Flow:**
1. User lands on `/compare` — sees two car selector dropdowns
2. User selects Car A and Car B from dropdown/combobox (searchable)
3. URL updates to `/compare?car1=<slug>&car2=<slug>` (query params, not dynamic routes — simpler for MVP)
4. Page shows side-by-side comparison

**Layout:**
- **Top:** Two car selectors side by side
- **Car Headers:** Car image centered above each column, car name, starting price
- **Comparison Sections** (grouped):
  - **Price & Variants** — ex-showroom price, variants available
  - **Range & Battery** — battery capacity (kWh), claimed range (km), real-world range, battery type
  - **Performance** — power (kW/bhp), torque (Nm), 0-100 km/h, top speed
  - **Charging** — AC charging time, DC fast charging time, charging port type, home charging support
  - **Dimensions** — length, width, height, wheelbase, ground clearance, boot space, kerb weight
  - **Features** — infotainment, ADAS, connected car, sunroof, airbags, etc.
  - **Warranty** — vehicle warranty, battery warranty

**Comparison UX:**
- Each spec row shows both values side by side
- The "better" value is highlighted in green (where applicable — higher range = better, lower price = better, etc.)
- Specs where comparison doesn't apply (e.g., color options) show without highlighting
- A config object defines `higherIsBetter: true/false/null` for each spec

**Data Source:** All EV specs stored in Supabase `vehicles` table. Comprehensive list of all EVs available in India.

**Rendering:** Client-side data fetching (car selection is interactive). Vehicle list can be SSG-fetched.

---

### 3. EV News Page (`/news`)

**Purpose:** Display latest EV news articles, updated daily via automated scraping.

**Layout:**
- **Header:** "Latest EV News" with subtitle
- **Category tabs/filters:** All, Industry, Launches, Policy, Technology (optional for MVP — can start with just "All")
- **Article grid:** Cards in a responsive grid (3 columns desktop, 2 tablet, 1 mobile)
- **Each article card:** Thumbnail image, category tag, headline, summary (2-3 lines), source, publish date
- **Click behavior:** Links to original source (external link). We store summary + link, not full article content (avoids copyright issues)

**Data Source:** `articles` table in Supabase, populated daily by Edge Function.

**Rendering:** ISR with `revalidate: 3600` (hourly)

---

## Database Schema (Supabase)

### `vehicles` table

```sql
CREATE TABLE vehicles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  brand TEXT NOT NULL,
  model TEXT NOT NULL,
  variant TEXT,
  body_type TEXT, -- SUV, Sedan, Hatchback
  image_url TEXT,
  
  -- Price
  ex_showroom_price_lakhs DECIMAL,
  
  -- Range & Battery
  battery_capacity_kwh DECIMAL,
  claimed_range_km INTEGER,
  real_world_range_km INTEGER,
  battery_type TEXT, -- Lithium-ion, LFP, etc.
  
  -- Performance
  power_kw DECIMAL,
  power_bhp DECIMAL,
  torque_nm INTEGER,
  zero_to_hundred DECIMAL, -- seconds
  top_speed_kmph INTEGER,
  
  -- Charging
  ac_charge_time_hours DECIMAL,
  dc_fast_charge_time_min INTEGER, -- 0-80%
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
  
  -- Features (booleans)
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

CREATE INDEX idx_vehicles_brand ON vehicles(brand);
CREATE INDEX idx_vehicles_slug ON vehicles(slug);
```

### `articles` table

```sql
CREATE TABLE articles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  summary TEXT,
  source_url TEXT UNIQUE NOT NULL, -- dedup key
  source_name TEXT, -- "Economic Times", "Autocar India", etc.
  image_url TEXT,
  category TEXT DEFAULT 'general', -- industry, launch, policy, technology
  published_at TIMESTAMPTZ,
  fetched_at TIMESTAMPTZ DEFAULT now(),
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_articles_published ON articles(published_at DESC);
CREATE INDEX idx_articles_category ON articles(category);
CREATE UNIQUE INDEX idx_articles_source_url ON articles(source_url);
```

### Row Level Security

Both tables: enable RLS, add policy for anonymous read access (public data).

```sql
ALTER TABLE vehicles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read vehicles" ON vehicles FOR SELECT USING (true);

ALTER TABLE articles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read articles" ON articles FOR SELECT USING (true);
```

---

## News Scraping Pipeline

### Supabase Edge Function: `fetch-news`

**Trigger:** pg_cron, runs daily at 6:00 AM IST

**Sources (free):**
1. **Google News RSS** — `https://news.google.com/rss/search?q=electric+vehicle+India&hl=en-IN`
2. **NewsAPI.org** (free tier, 100 req/day) — query: "electric vehicle India" OR "EV India"
3. **EV-specific RSS feeds** — if available (e.g., ElectricVehicleWeb.in RSS)

**Pipeline:**
1. Fetch from all sources in parallel
2. Parse RSS (XML) and API JSON responses
3. Extract: title, summary, source_url, source_name, image_url, published_at
4. Deduplicate using `source_url` (UPSERT with ON CONFLICT)
5. Basic category classification (keyword matching: "launch"/"unveil" = launch, "policy"/"subsidy"/"FAME" = policy, etc.)
6. Insert into `articles` table
7. Optionally trigger Vercel on-demand revalidation for `/news`

**Edge Function runtime:** Deno (Supabase Edge Functions standard)

---

## EV Data Seeding

A one-time Node.js script (`scripts/seed-vehicles.ts`) that:
1. Contains a curated, manually verified JSON of all EVs in India
2. Inserts into the `vehicles` table via Supabase client
3. Can be re-run to update (uses UPSERT on slug)

**Vehicles to include (comprehensive India market, ~40-50 cars):**

| Brand | Models |
|-------|--------|
| Tata | Nexon EV (all variants), Punch EV, Curvv EV, Tiago EV, Tigor EV |
| MG | ZS EV, Comet EV, Windsor EV |
| Hyundai | Ioniq 5, Creta EV |
| Mahindra | XUV400, XEV 9e, BE 6e |
| BYD | Atto 3, Seal, e6 |
| Kia | EV6, EV9 |
| BMW | iX1, i4, i7, iX |
| Mercedes | EQA, EQB, EQS |
| Audi | e-tron, Q8 e-tron |
| Volvo | XC40 Recharge, C40 Recharge |
| Citroen | eC3 |
| JSW MG | Cloud EV |
| Others | As available at build time |

All specs will be manually verified against official sources (manufacturer websites, Autocar India, CarDekho) before seeding.

---

## Project Structure

```
src/
  app/
    layout.tsx          # Root layout — Inter font, metadata, nav, footer
    page.tsx            # Landing page (/)
    compare/
      page.tsx          # Car comparison page (/compare)
    news/
      page.tsx          # News listing page (/news)
    globals.css         # Tailwind imports + custom styles
  components/
    layout/
      navbar.tsx
      footer.tsx
    landing/
      hero.tsx
      stats.tsx
      how-it-works.tsx
      featured-listings.tsx
      why-section.tsx
      cta-section.tsx
    compare/
      car-selector.tsx  # Searchable combobox
      comparison-table.tsx
      comparison-section.tsx
      spec-row.tsx
    news/
      news-card.tsx
      news-grid.tsx
    ui/
      reactbits/        # Copy-pasted reactbits components
        gradient-text.tsx
        count-up.tsx
        animated-content.tsx
        spotlight-card.tsx
        blur-text.tsx
  lib/
    supabase/
      client.ts         # Browser client
      server.ts         # Server client
    queries/
      vehicles.ts       # getVehicles, getVehicleBySlug, getVehiclePair
      articles.ts       # getArticles, getArticlesByCategory
    constants/
      spec-sections.ts  # Comparison config: sections, labels, higherIsBetter
    utils.ts            # cn() helper
scripts/
  seed-vehicles.ts      # One-time data seeding script
supabase/
  functions/
    fetch-news/
      index.ts          # Edge Function for daily news fetching
  migrations/
    001_initial_schema.sql
tailwind.config.ts
next.config.ts
.env.local              # NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY
```

---

## Verification Plan

1. **Landing page:** `npm run dev` — verify all sections render, animations work, responsive on mobile
2. **Car comparison:** Select 2 cars, verify all spec sections display, green highlighting works, data matches source
3. **News page:** Verify articles render from Supabase, sorted by date, category badges show
4. **News Edge Function:** Invoke manually via Supabase dashboard, verify new articles appear in DB
5. **Data integrity:** Cross-check 5 random cars' specs against manufacturer websites
6. **Lighthouse:** Run audit — target 90+ performance, 100 accessibility
7. **Mobile:** Test all 3 pages on mobile viewport
8. **Deploy:** Push to Vercel, verify production build works
