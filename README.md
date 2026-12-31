# Car Rental Web

A fast, static website for an airport-pickup and with-driver car rental service in Indonesia. Built for 100% free-tier commercial hosting, with a bilingual UI (Indonesian default at `/` and English at `/en/`), transparent IDR (`Rp`) pricing, and instant WhatsApp booking.

## Tech Stack

| Layer | Technology | Status |
| :--- | :--- | :--- |
| **Frontend** | Next.js 16 (App Router, static export), React 19, TypeScript, Tailwind CSS v4 | In progress (`frontend/`) |
| **Package Manager** | pnpm (`Node 24+`) | Active |
| **CMS & Admin Studio** | Sanity CMS + Sanity Hosted Studio | Planned (Phase 4) |
| **Hosting & CI/CD** | Cloudflare Pages + Sanity Webhook → Deploy Hook | Planned (Phase 5) |

## Project Structure

```text
car-rental/
├── frontend/               # Next.js static site (Cloudflare Pages root)
│   ├── app/                # App Router pages (/ and /en/)
│   ├── public/             # Static assets & local placeholder images
│   ├── next.config.ts      # Static export (output: 'export') config
│   └── package.json
├── studio/                 # Sanity Studio (planned — Phase 4)
├── DESIGN.md               # Architecture, data model & hosting spec
├── IMPLEMENTATION_PLAN.md  # Phased build plan
├── TODO.md                 # Current phase checklist
└── LICENSE                 # MIT License
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v24+
- [pnpm](https://pnpm.io/) v12+

### Run Locally (`frontend/`)

```bash
cd frontend
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). The site is designed to run offline with local mock data when Sanity environment variables are not configured.

### Build & Lint

```bash
cd frontend
pnpm lint
pnpm build   # Outputs static site to frontend/out/
```

## Deployment (Planned — Phases 4–5)

- **Frontend (Cloudflare Pages):** Connect this repository with root directory `frontend`, build command `pnpm build`, and output directory `out`.
- **CMS (Sanity Studio):** Deploy from `studio/` with `pnpm exec sanity deploy` to `*.sanity.studio`.
- **Auto-Rebuild:** Connect a Sanity publish webhook to a Cloudflare Pages Deploy Hook.

See [DESIGN.md](./DESIGN.md) for environment variables and full setup details.

## Documentation

- [DESIGN.md](./DESIGN.md) — Architecture, CMS schema, i18n routing, and WhatsApp booking flow
- [IMPLEMENTATION_PLAN.md](./IMPLEMENTATION_PLAN.md) — Phased implementation roadmap
- [TODO.md](./TODO.md) — Active checklist

## License

[MIT](./LICENSE) © 2026 Damar
