# Architecture & conventions

## 1. Folder layout: feature-first, not file-type-first

```
crm/src/
  app/                 Routes only (thin). Pages import a feature screen and render it.
    (portal)/          Signed-in area: shell layout, error boundary, per-route loading skeletons
    (portal)/[module]  Friendly "coming soon" page for modules not built yet (never a 404)
  features/<name>/     Everything for one feature lives together:
    types.ts           API contract (later generated from the Rust OpenAPI spec)
    api.ts             React Query hooks + query keys (the only place that calls the API)
    mocks.ts           In-memory API with the same paths and error codes as the real backend
    messages.ts        User-facing copy for this feature's error codes (en + hi)
    constants.ts       Labels, colour tones, enums
    components/        Screen + parts. Each component exports its own Skeleton.
  components/
    ui/                Design system: Button, Field, Badge, Skeleton, States, Toaster/notify, Icon
    brand/             Logo, BrandMark (also the loader), BootLoader
    shell/             Sidebar, top bar, nav config
  lib/                 App-wide plumbing: http, api, errors, logger, query-client, format, env
  mocks/registry.ts    One line per feature to plug its mocks in
  styles/              tokens.css (Tailwind @theme), base, components, brand

landing/src/
  app/                 Routes (/, /pricing …)
  sections/            One file per page section (Hero, Features, Pricing …)
  components/          ui (CtaButton, Icon, Reveal, SmoothScroll) + brand
  content/             Copy & plan data
```

**File size rule:** one file per meaningful unit, aiming for 80–300 lines. A component and its skeleton live in the same file. Tiny helpers stay in the file that uses them. There are no `utils.ts` dumping grounds and no one-function-per-file scattering. Split a file once it grows past about 400 lines or holds two unrelated responsibilities.

## 2. Errors: the user never sees a raw error
- Everything thrown is normalised into `AppError { code, status, requestId, retryable, fieldErrors }` (`lib/errors.ts`).
- The UI shows `userMessage(err)`, a friendly English or Hindi message looked up by `code`. Features register their own codes in `messages.ts`.
- **Policy** (`lib/query-client.ts`):
  - First load fails → inline `<ErrorState>` with Retry and a copyable Support ID.
  - Background refresh fails → a quiet toast, and the old data stays on screen.
  - Mutation fails → toast. Validation errors go next to the fields instead.
- Route crashes are caught by `error.tsx` (the shell stays visible), and root crashes by `global-error.tsx`.
- Backend contract: RFC 7807 `problem+json` with a stable `code`, plus an `x-request-id` header on every response.

## 3. Logging & debugging
- `createLogger("scope")` is used everywhere (`lib/logger.ts`).
  - **Dev:** coloured, scoped console output.
  - **Prod:** warn+ only, as structured events sent to a transport (Sentry / OTel later).
- PII (phones, emails, tokens, Aadhaar/APAAR) is redacted before anything is logged.
- Every request carries an `x-request-id`. The same id appears in the browser log, the toast's "Copy ID" action and the Rust `tracing` span. One id lets you find a bug end to end.
- The last 100 log events stay in memory (`getRecentLogs()`) for a future "Report a problem" button.
- **Mock failure injection**, to test error UX in the browser console:
  `localStorage.setItem("fethron:mock-fail", "*")` or a single route key like `"GET /v1/admissions/leads"`.

## 4. Loading: no blank states
- Every data component ships a skeleton shaped like the real content (`LeadsTableSkeleton`, `SummaryTilesSkeleton` …).
- Routes have `loading.tsx` with the page skeleton. The branded loader is for app boot and sign-in only.
- Filters use `keepPreviousData` (no skeleton flash), and stage changes are optimistic with rollback.
- Empty data → `<EmptyState>` with guidance. Unbuilt modules → `<ComingSoon>`.

## 5. Motion budget
- **Portal:** 120–260ms fades only, no bounces, native scroll (fast on cheap phones).
- **Landing:**
  - GSAP ScrollSmoother on desktop.
  - Native scroll on touch devices.
  - Gentle reveal for content below the fold.
- Both honour `prefers-reduced-motion`.

## 6. Icons, imagery, brand
- **Icons:** Hugeicons (free set, stroke-rounded) via `<Icon icon={…} />`. No hand-drawn icons.
- **Images:** generated at design time with MiniMax `MiniMax-H3-Image` (`scripts/gen-image.sh`) and committed under `public/`.
  - The browser never calls MiniMax.
  - AI faces are used only in product mock-ups, never as testimonials.
- **Logo:** "ribbon f" `BrandMark`. `animated` turns it into the loader, and hover only lifts the dot.

## 7. Local speed
- Turbopack dev with a filesystem cache, so restarts don't recompile.
- `npm run dev` warms every route right after start. Add new routes to `scripts/dev.mjs`.
- The dev script refuses to start if the port is taken (instead of silently hitting another app).
