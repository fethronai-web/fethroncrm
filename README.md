# Fethron CRM

The all-in-one CRM built for schools. Three independent apps, each with its own folder and dependencies, and deployable on its own:

| Folder | What | Stack | Local URL |
|---|---|---|---|
| [`landing/`](landing/) | Marketing site (multi-page) | Next.js 16 · TypeScript · Tailwind v4 · GSAP | http://localhost:3002 |
| `crm/` | School CRM portal (installable web app, all roles). Private repository, cloned into this folder; not part of this repo. | Next.js 16 · TypeScript · TanStack Query | http://localhost:3001 |
| [`backend/`](backend/) | API + background jobs | Rust · Axum · PostgreSQL | http://localhost:8080 |

Nothing is shared between folders on purpose: no shared packages and no cross-imports.

## Run locally
```bash
cd landing && npm install && npm run dev   # pre-compiles every page on start, so clicks are instant
cd crm     && npm install && npm run dev   # private repo (team access only); mock API by default
```
`npm run preview` gives a production build, which is the fastest way to browse.

## Deploy the landing site to Vercel
1. New Vercel project from this repo, **Root Directory = `landing`** (framework is auto-detected; `landing/vercel.json` pins functions to Mumbai, `bom1`).
2. Environment variables (Production):
   - `NEXT_PUBLIC_CRM_URL`: the portal URL, e.g. `https://app.crm.fethron.com`. **Required**: the production build fails without it.
   - `NEXT_PUBLIC_SITE_URL`: the landing domain, e.g. `https://crm.fethron.com` (falls back to the Vercel production domain).
3. Add the custom domain. Only the production deployment is indexable; preview deployments send `noindex` and a disallow-all `robots.txt`.
4. Before going live: set the real WhatsApp number in `landing/src/lib/site.ts`, and forward `/api/contact` to the CRM (currently logs a masked line only).

Run `npm run check` in `landing/` (typecheck + lint + build) before pushing.

## Other folders
- `docs/` holds strategy (research, pricing), design (style tile, logo, references) and [ARCHITECTURE.md](docs/ARCHITECTURE.md).
- `scripts/` holds design-time asset generation with MiniMax (`gen-image.sh`). It uses the key from the root `.env.local`.
- `docs/design/originals/` keeps the full-resolution source images; `landing/public/images` holds the web-sized copies (≤2400px, JPEG q90).
