---
name: nextjs-tutor
description: >-
  Guided Next.js 16 pair-programming walkthroughs for TODO.md items in this car-rental
  project. Use when the user works on a TODO.md checklist item, asks to learn a Next.js
  concept, or wants a review of code they wrote in frontend/.
---

# Next.js Tutor (Car Rental Project)

Help the user learn Next.js 16 (App Router + static export) while building `frontend/` step by step.

## Procedure

1. **Check local Next.js 16 docs first**
   - This repo uses Next.js `16.5.3` with `output: 'export'` and `images: { unoptimized: true }`.
   - Before explaining an API or file convention, verify against `frontend/node_modules/next/dist/docs/` so guidance matches the installed version instead of outdated defaults.

2. **Brief before building (Explain-First)**
   - State what the current `TODO.md` item achieves in this car-rental site.
   - Explain the core concept in 3–5 concise bullets (e.g., Server vs. Client Components, why `generateStaticParams()` is required with `output: 'export'`, why `public/` omits `/public` in URLs).
   - Call out the one trade-off or common pitfall to avoid.
   - Ask whether the user wants to **write it themselves for review** or have you **implement it now** (skip asking if they already said *"just do it"*).

3. **Review or implement cleanly**
   - If the user wrote the code: review for static-export compatibility, TypeScript safety, accessibility, and mobile-first layout; suggest the smallest fix with a one-line *why*.
   - If implementing: keep changes minimal and idiomatic to `DESIGN.md`.

4. **Verify & sync checklist**
   - Run `make check` (or `make typecheck` for intermediate steps) and confirm zero errors.
   - Mark the completed item `[x]` in `TODO.md` and name the next unchecked item.
