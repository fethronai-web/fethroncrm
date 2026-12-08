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

## Deploy the landing site (Cloudflare Workers)
The landing runs on Cloudflare Workers through the OpenNext adapter, at https://crm.fethron.com (custom domain set in `landing/wrangler.jsonc`). DNS for `fethron.com` is on Cloudflare; the main company site (`fethron.com`, `www`, `aistudio`) stays on Vercel through DNS-only records.

```bash
cd landing
NEXT_PUBLIC_SITE_URL=https://crm.fethron.com NEXT_PUBLIC_CRM_URL=https://app.crm.fethron.com SITE_INDEXABLE=true npm run cf:deploy
```
- `NEXT_PUBLIC_CRM_URL` (portal URL) is **required** for a production build (`SITE_INDEXABLE=true`); the build fails without it.
- `SITE_INDEXABLE=true` only for production. Any other build is `noindex` with a disallow-all `robots.txt`.
- `npm run cf:preview` runs the production build locally in Cloudflare's runtime (workerd).
- Pages are prerendered and served from Workers static assets (`open-next.config.ts`), which keeps CPU per request low enough for the Workers free plan.
- Before going live with real schools: set `SAMPLE_LISTINGS = false` in `landing/src/content/schools.ts`, set the real WhatsApp number in `landing/src/lib/site.ts`, and forward `/api/contact` and `/api/school-lead` to the CRM (they currently log a masked line only).

Run `npm run check` in `landing/` (typecheck + lint + build) before pushing.

## Other folders
- `docs/` holds strategy (research, pricing), design (style tile, logo, references) and [ARCHITECTURE.md](docs/ARCHITECTURE.md).
- `scripts/` holds design-time asset generation with MiniMax (`gen-image.sh`). It uses the key from the root `.env.local`.
- `docs/design/originals/` keeps the full-resolution source images; `landing/public/images` holds the web-sized copies (≤2400px, JPEG q90).
