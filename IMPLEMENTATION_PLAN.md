# Implementation Plan

A phased, local-first build plan aligned with [DESIGN.md](./DESIGN.md) and [AGENTS.md](./AGENTS.md).
Tooling: **Node v24 + pnpm** (monorepo root: `car-rental/`, with standalone `package.json` + `pnpm-lock.yaml` in `car-rental/frontend/` and `car-rental/studio/` so Cloudflare Pages auto-detects `pnpm` with its Root directory set to `frontend`).

---

## Phase 1: Next.js Frontend Foundation & Design System (`/frontend`)
**Goal:** Working static Next.js (App Router) + Tailwind CSS project with centralized light-theme tokens, bilingual UI dictionary, and offline Indonesian mock data.

- [ ] Scaffold `/frontend` with Next.js (App Router, `output: 'export'`, `images: { unoptimized: true }`) + Tailwind CSS + TypeScript + `shadcn/ui` (`pnpm dlx shadcn@latest init` with CSS variables).
- [ ] Customize `shadcn/ui` light-theme CSS variables in `frontend/app/globals.css` (`--background`, `--foreground`, `--primary`, `--radius`, etc., with `--primary` overrideable from `siteSettings.accentColor`), and add needed primitives to `frontend/components/ui/`.
- [ ] Configure App Router i18n route folders: Indonesian default (`frontend/app/`), English secondary (`frontend/app/en/`).
- [ ] Build UI dictionary in `frontend/i18n/` (`id.ts`, `en.ts`, and helper `t()`).
- [ ] Build utility helpers in `frontend/lib/`:
  - `formatIdr(amount)` → consistent `Rp 650.000` formatting.
  - `buildWhatsAppUrl(phone, message)` → properly encoded `https://wa.me/...` link for both 1-click card CTA and detailed booking form.
  - `data.ts` → unified data loader returning Sanity data when `NEXT_PUBLIC_SANITY_PROJECT_ID` is set, or graceful fallback mock data otherwise.
- [ ] Create offline local placeholder visuals in `frontend/public/images/` (hero + sample fleet) and realistic Indonesian airport-pickup mock data (*Bandara Rental* — e.g., Toyota Avanza, Innova Zenix, Honda Brio, Toyota HiAce with `12 Jam + Supir`, `Full Day + Supir`, and `Antar Jemput Bandara` packages in IDR).

**Verification:**
- `pnpm build` and `pnpm exec tsc --noEmit` pass with 0 errors.
- Local preview works 100% offline with zero broken images.

---

## Phase 2: Core Pages, Catalog Filters & WhatsApp Booking Flow
**Goal:** Complete mobile-first customer experience in Indonesian and English.

- [ ] Build shared layout & components:
  - Root `layout.tsx` + `Header.tsx` (logo, nav, ID/EN language switcher) + `Footer.tsx` (contact & WhatsApp CTA).
  - `CarCard.tsx` (photo, availability badge, seats/transmission specs, starting IDR with-driver price, 1-click WhatsApp CTA + detail link).
  - `WhatsAppBookingForm.tsx` (Client Component: package selector, pickup date, duration in days, pickup location / terminal bandara → opens `wa.me` with formatted summary in active language).
- [ ] Build Home pages (`/` and `/en/`):
  - Airport-pickup hero section, trust highlights (on-time pickup, transparent IDR pricing, professional drivers), featured fleet grid, and bottom WhatsApp CTA.
- [ ] Build Car Catalog pages (`/mobil` and `/en/cars`):
  - Instant client-side filtering by category (`mpv`, `suv`, `city`, `minibus`, `luxury`), transmission, seat capacity, and search query.
- [ ] Build Car Detail pages (`/mobil/[slug]` and `/en/cars/[slug]`, using `generateStaticParams()`):
  - Image gallery, vehicle specs, with-driver pricing packages table, quick WhatsApp booking form, and sticky mobile booking bar.

**Verification:**
- Test all routes (`/`, `/mobil`, `/mobil/[slug]`, `/en/`, `/en/cars`, `/en/cars/[slug]`).
- Verify filters update results accurately with empty-state handling.
- Verify 1-click card button and detail form generate valid, readable Indonesian and English `wa.me` URLs.
- Verify responsive layout on mobile (375px) and desktop viewports.

---

## Phase 3: Local Indonesian SEO, Open Graph & Structured Data
**Goal:** Search-ready for local Indonesian airport-pickup queries and clean link previews on WhatsApp/social media.

- [ ] Configure Next.js Metadata API (`metadata` / `generateMetadata`) for per-page `<title>`, `<meta name="description">`, canonical URL, and `alternates.languages` (`id`, `en`, `x-default`).
- [ ] Add Open Graph (`og:title`, `og:description`, `og:image`, `og:url`, `og:locale`) and Twitter Card metadata for crisp WhatsApp & social link previews.
- [ ] Add JSON-LD structured data:
  - `LocalBusiness` / `AutoRental` on Home.
  - `Product` / `Service` with IDR `Offer` pricing on Car Detail pages.
- [ ] Configure `frontend/app/sitemap.ts` and `frontend/app/robots.ts` (with `export const dynamic = 'force-static'`).
- [ ] Ensure descriptive Indonesian `alt` text on all fleet and hero images.

**Verification:**
- Inspect built HTML in `frontend/out/` to confirm valid canonical, `hreflang`, OG tags, and JSON-LD syntax.
- Confirm `sitemap.xml` and `robots.txt` are generated cleanly in `frontend/out/`.

---

## Phase 4: Sanity CMS Studio & Live Data Integration (`/studio`)
**Goal:** Non-technical-friendly Indonesian CMS studio ready to deploy free on `*.sanity.studio`.

- [ ] Scaffold `/studio` with Sanity Studio (standalone `pnpm` project).
- [ ] Create clean, Indonesian-labeled schemas in `studio/schemaTypes/`:
  - `car.ts` (name, slug, category, transmission, seats, images with hotspot, featured, available, description, `pricingPackages[]`).
  - `siteSettings.ts` (singleton: brandName, logo, accentColor, whatsappNumber, heroTitle, heroSubtitle, heroImage, address, email).
- [ ] Configure Studio desk structure so `Site Settings` opens directly as a singleton (preventing accidental duplicates by non-tech editors).
- [ ] Wire `@sanity/client` + `@sanity/image-url` (WebP/auto-format) into `frontend/lib/sanity.ts` and connect it to `data.ts`.
- [ ] Add `.env.example` documenting `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, and `NEXT_PUBLIC_SITE_URL`.

**Verification:**
- `studio` builds cleanly (`pnpm build` in `/studio`).
- `frontend` builds cleanly both **without** Sanity env vars (mock fallback) and **with** Sanity env vars.

---

## Phase 5: Free Deployment & Auto-Rebuild Pipeline
**Goal:** Live production site on Cloudflare Pages + hosted Sanity Studio with automatic rebuilds on publish.

- [ ] Create free Sanity project (`sanity.io/manage`) and add Google/email login for the non-tech client.
- [ ] Deploy Sanity Studio from `/studio` via `pnpm exec sanity deploy` → `https://<project>.sanity.studio`.
- [ ] Populate initial `siteSettings` and fleet cars in Sanity Studio.
- [ ] Connect GitHub repo to **Cloudflare Pages**:
  - Root directory (in Cloudflare Pages): `frontend` (inside `car-rental/`)
  - Build command: `pnpm build`
  - Output directory: `out`
  - Environment variables: `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `NEXT_PUBLIC_SITE_URL`
- [ ] Create a **Cloudflare Pages Deploy Hook** and register it as a **Sanity Webhook** (triggered on `create`, `update`, `delete`).

**Verification:**
- Edit a car's price or availability in Sanity Studio → click **Publish** → confirm Cloudflare Pages automatically rebuilds and reflects the change within ~30–60s.
- Share live URL in WhatsApp to confirm Open Graph preview title, description, and image render properly.
