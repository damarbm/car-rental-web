# Car Rental Website — Architecture & Design Specification

## 1. Overview
A fast, static car rental website with a non-technical-friendly CMS, bilingual UI (Indonesian default + English), IDR pricing, and instant WhatsApp booking—deployed on **100% free** hosting.

---

## 2. Tech Stack & Free Hosting

| Layer | Choice | Why | Free Tier Limits |
| :--- | :--- | :--- | :--- |
| **Frontend** | **Next.js (App Router)** + **Tailwind CSS** + **shadcn/ui** | Static HTML/CSS/JS (`output: 'export'`), React/TypeScript ecosystem, accessible UI primitives, fast page loads | N/A |
| **Frontend Hosting** | **Cloudflare Pages** | Commercial use allowed, global CDN, unlimited bandwidth | 500 builds/month |
| **CMS** | **Sanity CMS** | Google/email login (no GitHub needed), built-in image CDN | 20 users, 10k docs, 10GB assets, 100GB bandwidth/mo |
| **Admin Studio** | **Sanity Hosted Studio** (`yourbrand.sanity.studio`) | Managed from `/studio` in this repo, zero bloat on public site | Free with Sanity |
| **Publishing** | **Sanity Webhook → Cloudflare Deploy Hook** | Static rebuild on publish (~30–60s), zero runtime API usage | Within 500 builds/mo |

---

## 3. Repository Structure (Monorepo)

```text
car-rental/
├── frontend/               # Next.js frontend (deployed to Cloudflare Pages)
│   ├── app/                # App Router: / (ID) and /en/ (EN) routes
│   ├── components/         # Header, Footer, CarCard, WhatsAppBookingForm, ui/
│   ├── i18n/               # Indonesian (default) & English UI dictionaries
│   ├── lib/                # Sanity client, image URL builder, currency & WhatsApp helpers
│   └── package.json
├── studio/                 # Sanity Studio (deployed to *.sanity.studio)
│   ├── schemaTypes/        # car.ts, siteSettings.ts
│   ├── sanity.config.ts
│   └── package.json
└── DESIGN.md
```

---

## 4. Pages & Routing (i18n)

- **Default language:** Indonesian (`/`), **Secondary:** English (`/en/`).
- **Currency:** Always **IDR (`Rp`)**, formatted consistently across both languages.
- **CMS content:** Indonesian-only in Sanity (keeps editing simple for non-technical staff); UI labels, navigation, filters, booking form, and WhatsApp message templates are translated via the dictionary.

| Page | Indonesian (Default) | English |
| :--- | :--- | :--- |
| **Home** | `/` | `/en/` |
| **Car Catalog** | `/mobil` | `/en/cars` |
| **Car Detail** | `/mobil/[slug]` | `/en/cars/[slug]` |

---

## 5. Sanity CMS Data Model

### `car` (Document)
- `name` (string, required) — e.g. *Toyota Avanza*
- `slug` (slug, required)
- `category` (string: `mpv` | `suv` | `city` | `minibus` | `luxury`)
- `transmission` (string: `manual` | `automatic`)
- `seats` (number)
- `images` (array of images with hotspot/crop)
- `featured` (boolean) — Show on Home page
- `available` (boolean) — Toggle availability
- `description` (text, Indonesian)
- `pricingPackages` (array of objects):
  - `label` (string) — e.g. *12 Jam + Supir*, *Full Day + Supir*, *All-In (BBM + Supir)*
  - `priceIdr` (number) — Price in IDR
  - `notes` (string, optional) — e.g. *Belum termasuk BBM & tol*

### `siteSettings` (Singleton Document)
- `brandName` (string)
- `logo` (image)
- `accentColor` (string, optional hex) — Overrides default CSS accent token
- `whatsappNumber` (string) — International format without `+`, e.g. `6281234567890`
- `heroTitle` (string, Indonesian)
- `heroSubtitle` (string, Indonesian)
- `heroImage` (image)
- `address` (string, optional)
- `email` (string, optional)

---

## 6. WhatsApp Booking Flow

1. **Car Card (Catalog & Home):**
   - Displays photo, name, specs (seats, transmission), starting with-driver price (`Rp ...`), and a **1-click "Pesan via WhatsApp" / "Book via WhatsApp"** button.
2. **Car Detail Page:**
   - Image gallery, specs, and pricing packages table.
   - **Quick Booking Form:**
     - Package selector (from `pricingPackages`)
     - Pickup date
     - Duration (days)
     - Pickup location
   - Submitting opens `https://wa.me/<whatsappNumber>?text=<encoded_summary>` in a new tab with a pre-filled message in the active UI language (ID or EN).

---

## 7. Visual Style & Theming
- **Default:** Clean, modern light theme (white/slate surfaces, high-contrast typography, subtle shadows).
- **Customizable in code:** `shadcn/ui` CSS variables in `frontend/app/globals.css` (`--primary`, `--background`, `--foreground`, `--radius`, etc.).
- **Customizable in Sanity:** `brandName`, `logo`, `heroImage`, and optional `accentColor` from `siteSettings`.

---

## 8. Deployment & Publish Workflow
1. **Sanity Studio:** Run `pnpm exec sanity deploy` inside `/studio` → hosted free at `https://<your-project>.sanity.studio`.
2. **Cloudflare Pages:** Connect GitHub repo, set root directory to `frontend` (inside `car-rental/`), build command `pnpm build`, output directory `out`, and add `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, and `NEXT_PUBLIC_SITE_URL` env vars.
3. **Auto-Rebuild:** Create a **Deploy Hook** in Cloudflare Pages, then add it as a **Webhook** in Sanity (`sanity.io/manage`) triggered on `create`, `update`, and `delete`.
