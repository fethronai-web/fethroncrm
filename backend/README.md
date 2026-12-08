# Fethron CRM: backend (Rust)

> Not scaffolded yet: Rust isn't installed on this machine (`rustup` → https://rustup.rs).
> The CRM runs against in-memory mocks with the **same paths and error codes** until this is up.

## Planned layout (Cargo workspace, feature-first)
```
backend/
  Cargo.toml                 workspace
  crates/
    platform/                config, telemetry (tracing + OTel), AppError → problem+json,
                             request-id middleware, db pool, auth, tenancy (Postgres RLS)
    features/                one module per feature, same names as crm/src/features:
      admissions/            mod.rs · routes.rs · service.rs · repo.rs · model.rs
      fees/  attendance/  …
    server/                  bin: Axum 0.8 router, state, graceful shutdown
    worker/                  bin: jobs (WhatsApp sends, reminders, Typst PDFs)
  migrations/                sqlx migrations
```

## Contract with the frontend
- Errors: `application/problem+json` → `{ type, title, status, code, detail, errors?, request_id }`
- Every response carries `x-request-id` (echoed from the client or generated).
- Endpoints mirror `crm/src/features/*/mocks.ts`, e.g. `GET /v1/admissions/leads?stage=&q=`.
