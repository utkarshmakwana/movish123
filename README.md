# Movish Recycling LLP — Gujarat RVSF Website & SEO Platform

Production-ready, bilingual (English & Gujarati `/gu/`), mobile-first hub-and-spoke website for **Movish Recycling LLP**, an authorised Registered Vehicle Scrapping Facility (RVSF) in Ahmedabad serving Gujarat.

## Key Features Implemented

- **4-Step Instant-Estimate Lead Magnet**: One-tap vehicle categories, Gujarat RTO registration prefix auto-detection, city/pincode selector, mobile verification + DPDP Act consent, 3-line *"Why this price"* breakdown, Gujarat road-tax rebate & registration waiver on one result screen, 48-hour quote validity, printable PDF summary, and pre-filled WhatsApp RC/photo handoff.
- **Hub-and-Spoke SEO Architecture**:
  - 6 Vehicle Money Pages (`/scrap-car/`, `/scrap-bike-scooter/`, `/scrap-auto-rickshaw/`, `/scrap-truck/`, `/scrap-bus/`, `/scrap-electric-vehicle/`)
  - 24 Unique Gujarat City & GIDC Pages (`/vehicle-scrapping/<city>/`) across Tiers 1–4 with local RTO offices & official codes
  - Process, Benefits, Sample CoD, RC Deregistration, Pickup & Gujarat Policy Guide pages
  - Interactive **Document & Eligibility Checker** (lost RC, active loan, accident, missing parts)
  - **Live 4-Stage Status Tracker** (`/track-status/`)
  - **Scrap, Sell, or Repair** 12–20 year vehicle decision calculator (`/scrap-sell-or-repair/`)
  - **B2B Fleet & Car Dealer Partner** portal (`/fleet-and-dealers/`)
  - 7 Gujarat-specific Blog Guides with worked local examples & 24 topic-grouped FAQs
  - Full `/gu/` Gujarati mirror with English lowercase URLs and automatic `hreflang` + JSON-LD (`LocalBusiness`, `Service`, `BreadcrumbList`, `Article`, `FAQPage`).

## Before Going Live (Customize 2 Files)

1. **`src/data/siteConfig.ts`** — Update phone number, WhatsApp number, exact Ahmedabad plant address, RVSF Registration Number, GPCB Consent Number, and partner OEM discount terms.
2. **`src/data/rateCard.ts`** — Adjust `scrapSteelRateInrPerKg`, per-category kerb weights, city tier adjustments, and condition deductions to match your live metal rate card.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Uploading to GitHub & Deploying

```bash
git init
git add .
git commit -m "Initial Movish Recycling LLP Gujarat RVSF website"
git branch -M main
git remote add origin https://github.com/<your-org>/movish-recycling-website.git
git push -u origin main
```

### Recommended Hosting (Zero-Config SPA Routing Included)

- **Vercel**: Import the GitHub repository directly (`vercel.json` SPA rewrites included).
- **Netlify / Cloudflare Pages**: Connect the GitHub repo, set build command `npm run build` and publish directory `dist` (`public/_redirects` included).
- Set `VITE_LEAD_WEBHOOK_URL` in your hosting environment variables to stream every estimate, fleet, and contact form submission into Google Sheets or your CRM.
