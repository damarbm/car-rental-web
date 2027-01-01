## Summary
Initialize `shadcn/ui` in `frontend/` and refresh the light-theme CSS color tokens for the design system.
- Added `shadcn/ui` config (`frontend/components.json`), `cn` helper (`frontend/lib/utils.ts`), and the `Button` primitive (`frontend/components/ui/button.tsx`).
- Updated `frontend/app/globals.css` with Tailwind/shadcn theme tokens and refreshed root color variables, and updated `frontend/app/layout.tsx` and `frontend/package.json` (`@base-ui/react`, `class-variance-authority`, `cn`, `lucide-react`, `shadcn`, `tw-animate-css`).
- Marked Section 2 (Design System & Theme Tokens) tasks complete in `TODO.md` and added `.github/pull_request_template.md`.

## Type of Change
- [x] Feature
- [ ] Bug fix
- [ ] Refactor / chore
- [x] Docs / CMS schema
- [ ] SEO / content / copy

## Related Issue / TODO
- `TODO.md` — Section 2: Design System & Theme Tokens (`shadcn/ui` + CSS Variables)

## Checklist
- [ ] `make check` passes (`lint`, `typecheck`, and static `build`)
- [x] No runtime Sanity API calls added (site stays 100% static with `output: 'export'`)
- [ ] Works with fallback/mock data when `NEXT_PUBLIC_SANITY_PROJECT_ID` is unset (if applicable)
- [ ] Indonesian (`/`) and English (`/en/`) copy + IDR (`Rp`) formatting updated (if UI changed)
- [x] `TODO.md` updated (if completing a tracked item)
