# Phase 1: Next.js Foundation & Learning Checklist (`/frontend`)

Aligned with [IMPLEMENTATION_PLAN.md](./IMPLEMENTATION_PLAN.md) (Phase 1).

## 0. Quick Primer (if brand new to Next.js)
- [x] Skim the App Router mental model (Server vs. Client Components, file-based routing) — [Next.js Learn](https://nextjs.org/learn) & [Project Structure](https://nextjs.org/docs/app/getting-started/project-structure)

## 1. Scaffold `/frontend` & Configure Static Export
- [x] Initialize Next.js (App Router, TypeScript, Tailwind CSS) inside `frontend/` using `pnpm create next-app@latest` — [Installation](https://nextjs.org/docs/app/getting-started/installation)
- [x] Set `output: 'export'` and `images: { unoptimized: true }` in `frontend/next.config.ts` so `pnpm build` outputs static files to `frontend/out/` — [Static Exports](https://nextjs.org/docs/app/guides/static-exports) & [`images.unoptimized`](https://nextjs.org/docs/app/api-reference/config/next-config-js/images#unoptimized)

## 2. Design System & Theme Tokens (`shadcn/ui` + CSS Variables)
- [x] Initialize `shadcn/ui` inside `frontend/` with `pnpm dlx shadcn@latest init` (enable CSS variables) — [shadcn/ui Next.js Installation](https://ui.shadcn.com/docs/installation/next) & [CLI Docs](https://ui.shadcn.com/docs/cli)
- [ ] Customize the generated light-theme CSS variables (`--background`, `--foreground`, `--primary`, `--radius`, etc.) in `frontend/app/globals.css` so `--primary` can be overridden from `siteSettings.accentColor` — [shadcn/ui Theming](https://ui.shadcn.com/docs/theming) & [Tailwind Theme Variables](https://tailwindcss.com/docs/theme)
- [ ] Add only the base primitives you need as you go (e.g. `pnpm dlx shadcn@latest add button card badge input select`), stored in `frontend/components/ui/`

## 3. App Router Bilingual Folders (`/` and `/en/`)
- [ ] Create root `frontend/app/layout.tsx` and placeholder `page.tsx` files for `/`, `/mobil`, `/en`, and `/en/cars` — [Layouts and Pages](https://nextjs.org/docs/app/getting-started/layouts-and-pages)
- [ ] Note: with `output: 'export'`, dynamic routes like `/mobil/[slug]` require `generateStaticParams()` — [Dynamic Routes](https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes)

## 4. UI Dictionary (`frontend/i18n/`)
- [ ] Create `id.ts`, `en.ts`, and a small `t()` lookup helper (no i18n middleware needed since static export has no server middleware) — [Next.js i18n Guide](https://nextjs.org/docs/app/guides/internationalization)

## 5. Utility Helpers (`frontend/lib/`)
- [ ] `formatIdr(amount)` using built-in `Intl.NumberFormat('id-ID', ...)` — [MDN `Intl.NumberFormat`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat)
- [ ] `buildWhatsAppUrl(phone, message)` using `encodeURIComponent` with `https://wa.me/` — [WhatsApp Click to Chat Docs](https://faq.whatsapp.com/5913398998672934)
- [ ] `data.ts` checking `process.env.NEXT_PUBLIC_SANITY_PROJECT_ID` to fall back to local mock data — [Next.js Environment Variables](https://nextjs.org/docs/app/guides/environment-variables)

## 6. Local Images & Mock Data (`frontend/public/images/`)
- [ ] Place placeholder hero/car images in `frontend/public/images/` and reference them from `/` (e.g. `/images/avanza.webp`, without `/public`) — [Next.js `public` Folder](https://nextjs.org/docs/app/api-reference/file-conventions/public-folder)
- [ ] Verify with `pnpm exec tsc --noEmit && pnpm build` inside `frontend/`.
