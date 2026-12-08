# School CRM — Research & Production Blueprint

_Research date: 8 Dec 2026 · Target market assumed: India (K-12, CBSE / ICSE / State boards) · Brand name "EduBubble" is a placeholder_

> **About the sources:** most pricing figures come from vendor or agency blogs, because Indian ERP vendors rarely publish prices. Treat every number as an estimate and confirm with 2–3 real quotes before launch. Check library versions again with `cargo add` / `pnpm add` on the day we scaffold.

---

## 1. Competitor landscape

| Competitor | Positioning | Strengths | Gaps we can attack |
|---|---|---|---|
| **Entab CampusCare** | Enterprise ERP for large CBSE schools, 15+ yrs | Deep fee accounting, mature | Expensive (≈ ₹1.5–3L/yr), rollouts up to 2 months, mobile UX only average |
| **Fedena** | Open-source origin ERP | Customizable, self-hostable | Dated UI, basic app, reported no native WhatsApp |
| **Edunext** | Cloud K-12 ERP + LMS | Strong fee management | Limited WhatsApp, little board-specific detail |
| **MyClassboard** | Mid-size schools, strong in South India | Separate CBSE/State/IB/Cambridge gradebooks | Per-student pricing, generic UX |
| **Teachmint** | Started as a teaching platform | Brand reach, free tier | Now focused on classroom hardware; ERP depth in finance and transport is reportedly secondary |
| **Skolaro** | Small and mid private schools | Fees with instalments and auto-dunning, parent communication | No named Indian board support |
| **Meritto (NoPaperForms)** | Admission CRM, mostly colleges | Strong enquiry and admission funnel | Pricey (reported $8k–30k/yr); not a school ERP |
| **ExtraaEdge / Xale / TeleCRM / LeadSquared** | Generic or education CRMs | Lead management, telecalling | No ERP; per-user pricing (₹499–5,000/user/month) |
| **Schoolites / Class ON** (newer, "AI-first") | ERP with WhatsApp AI agents | AI admission replies, result analytics | Young, unproven; their claims are self-reported |

**The gap in the market:** schools currently buy four separate things: an ERP, an admission CRM, a website from an agency, and a Meta ads agency. Leads from ads and the website often end up in Excel or WhatsApp instead of a CRM. Class ON's own marketing claims "most school ERPs in India do NOT have a built-in admission CRM." **Our wedge is one yearly bill covering ERP + admission CRM + website + ads, where every lead is tracked from click to admission to fee paid.** No one sells that combination today.

**How we stand out:**
1. **Closed-loop admission attribution.** Ad → lead → WhatsApp reply in 60 seconds → campus visit → admission → first fee. We send results back to Meta through the Conversions API, so Meta optimises for real admissions instead of form fills.
2. **A website built into the product**, not an agency project. It's multi-tenant, uses themes, and its forms post directly into the CRM.
3. **3D bubble UI** that still runs fast on ₹8k Android phones. The heavy 3D appears only on marketing pages; the portal uses CSS-only depth.
4. **WhatsApp-first.** Indian parents live on WhatsApp, and competitors are weak there.
5. **Fast onboarding.** A 14-day trial, Excel import, live in under a week. Entab's rollout reportedly takes about 2 months.

---

## 2. Pricing research (summary — full visual in `pricing-incentives.html`)

| Item | 2026 market range (India) |
|---|---|
| School ERP | ₹100–500 / student / yr; small schools ₹20k–75k/yr; mid-size ₹75k–2.5L/yr |
| Admission CRM | ₹499–1,500 / user / month; enterprise suites from ~US$8k/yr |
| School website (agency) | ~₹1.5L–7.5L one-time (vendor source; budget builders are far cheaper) |
| Meta CPL — school admissions | ~₹100–300 mainstream; ₹400–1,000 premium/boarding |
| WhatsApp API (India) | Marketing ≈ ₹0.86/msg; utility ≈ ₹0.115–0.145; service replies free |
| Payment gateway | ~2% + GST platform fee (Razorpay edu); UPI network MDR is zero |
| SMS | Hidden markup is common: 25–30 paise vs a market rate of 11–14 paise. Our edge: pass-through pricing |

**Target segment: Tier-2 / Tier-3 private schools** (fees ≈ ₹800–4,000/month, 200–1,500 students). Budget ERPs here cost ₹4–12/student/month or a flat ₹9–15k/yr. Meta CPL is ₹100–400.

**Recommended plans (yearly only, excl. GST). Revised 8 Dec 2026 for Tier-2/3:**

| Plan | Students | Price/yr | Per month | Main bundle |
|---|---|---|---|---|
| Seed | ≤ 300 | ₹14,999 | ₹1,250 | **Full advanced admission CRM** (Meta/Google leads, pipeline, follow-ups, reports) + fees & WhatsApp dues reminders, attendance, report cards, parent web app. **No website** |
| **Bloom** ⭐ | ≤ 800 | ₹29,999 | ₹2,500 | + 6-page website + own domain, online admission form, online fees, transport, certificates |
| Campus Pro | ≤ 1,500 | ₹54,999 | ₹4,583 | + 3 months Meta ads management, WhatsApp auto-reply, custom site, bus GPS, payroll |
| Group | 2+ branches | from ₹35/student | — | Central dashboard and admissions |
| **Admission Booster** (add-on) | — | ₹14,999 / season | — | 3 months ads management for Seed and Bloom (ad spend paid to Meta) |

Extra students cost ₹40 each. Margins only work with volume: self-serve trials, Hindi demo videos and district channel partners. Lead the sales pitch with fees, WhatsApp and report cards. Advanced modules stay hidden behind a "simple mode".

**Incentives:**
- 14-day trial with no card, plus a live website preview by day 7
- Founding School offer: 25% off for the first 25 schools, with the price locked for 3 renewals
- Early-bird: 14 months for the price of 12 if signed before 31 Jan 2027
- Switch-over bonus: free migration and up to 3 free months
- Referral: 1 free month for each side
- Lead-cost promise
- Renewal price lock
- All discounts together are capped at 35%

**Ad spend is always paid by the school directly to Meta.** We never resell it.

---

## 3. Compliance & India-specific requirements (must be designed in from day 1)

| Requirement | Status (Dec 2026) | What the product must do |
|---|---|---|
| **DPDP Act 2023 + DPDP Rules 2025** | Notified 13 Nov 2025; most substantive duties apply from **~13 May 2027**. MeitY has floated shortening the timeline to 12 months. | Consent ledger (purpose, timestamp, version); privacy notice; data-principal rights (access, correct, erase, export); breach workflow (notify the board and affected users); retention policies; grievance officer page |
| **Children's data (Sec 9, Rule 10)** | Verifiable parental consent is needed. Schools get a narrow exemption (Fourth Schedule) for educational activities and child safety only. | Parent-verified consent (OTP to a known parent number, using data the school already holds); **no behavioural tracking or ads aimed at students**; marketing consent kept separate from educational processing |
| **APAAR ID / UDISE+** | CBSE requires APAAR IDs for LOC/registration from the 2026-27 session; schools must keep their IT systems ready | APAAR ID field on students, UDISE+ format exports, validation |
| **TRAI DLT (SMS)** | Mandatory | Template registry with DLT template IDs, header/entity ID per school |
| **GST invoicing** | Mandatory | Our SaaS invoices with GSTIN; fee receipts in each school's format |
| **RTE 25% quota** | State-specific | Seat category tracking in admissions, lottery support |
| **NEP 2020 Holistic Progress Card (PARAKH)** | Being rolled out | Configurable report-card engine (CBSE, state boards, HPC) |
| **Meta ad policy** | Ongoing | Target parents 18+, consent checkbox on lead forms, privacy link |
| **Data residency** | Not mandatory, but it builds trust | Host in AWS ap-south-1 (Mumbai) / ap-south-2 (Hyderabad) |

> Confirm DPDP specifics with a lawyer. The sources were compliance-vendor blogs, not the gazette text (G.S.R. 846(E)).

---

## 4. Complete feature map

### 4.1 Public side
- **Marketing landing page** (our SaaS): 3D bubble hero, product tour, pricing (from `pricing-incentives.html`), ROI calculator, trial signup, demo booking, case studies, blog (SEO), Hindi/English.
- **School websites (multi-tenant)**: theme gallery, drag-and-section editor, pages (About, Academics, Admissions, Fees, Gallery, Events, Notices, Careers, Contact, Mandatory Public Disclosure for CBSE), custom domain + auto SSL, SEO and schema.org `School`, admission enquiry and application forms → CRM, WhatsApp click-to-chat, Google Maps, analytics, Meta Pixel + CAPI.

### 4.2 Admission CRM
- Lead capture from Meta Lead Ads (webhook), Google Ads lead forms, website forms, WhatsApp, walk-ins, phone (IVR/missed call), QR posters, and bulk CSV
- Duplicate detection (parent phone plus child name)
- Pipeline: Enquiry → Contacted → Visit scheduled → Visited → Test/Interaction → Offered → Fee paid → Admitted / Lost (with reasons)
- Auto-assignment rules (round-robin, by grade or branch), SLA timers, follow-up tasks, call logging, notes
- WhatsApp templates and AI assistant (answers FAQs about fees, transport and timings, books visits); a human handover is always available
- Online application form → document upload → entrance test scheduling → offer letter → admission fee payment → **one-click conversion to a student record**
- Campaign and source attribution, cost per lead and cost per admission dashboards, counsellor leaderboard
- Conversion events sent back to Meta CAPI
- Seat matrix per grade, waitlist, RTE quota, sibling linking

### 4.3 School ERP
- **Students:** profiles, guardians, documents, APAAR ID, house/section, promotions, TC/bonafide/character certificates (PDF), alumni
- **Fees:** fee structures, instalments, concessions/scholarships, late fines, sibling discounts, online payment (UPI, cards, net-banking), receipts, dues reminders (WhatsApp/SMS), defaulter lists, refunds, Tally export
- **Attendance:** daily/period-wise, teacher web app, biometric/RFID integration, absent alerts to parents
- **Academics:** classes, subjects, timetable builder (clash detection), substitutions, lesson plans, homework, syllabus tracking
- **Exams:** exam schedules, mark entry, grading schemes (CBSE, State, HPC), report cards (PDF), result analytics
- **Staff/HR:** staff records, leave, attendance, payroll (PF/ESI/TDS basics), payslips
- **Transport:** routes, stops, vehicles, live GPS from the driver's phone (web app kept open with Wake Lock) or a hardware tracker, parent live tracking, transport fees
- **Communication:** notices, circulars, events calendar, PTM booking, broadcast (WhatsApp/SMS/push/email), parent–teacher chat with moderation
- **Others:** library, inventory, hostel, visitor management, front-office, gate pass
- **Analytics:** principal dashboard (admissions, fee collection, attendance, academic performance)

### 4.4 Apps & roles
Roles: Platform super-admin (us), Group admin, Principal, School admin, Accountant, Admission counsellor, Teacher, Transport manager, Driver, Parent, Student. Fine-grained RBAC with an audit log.
Apps: **no native app.** One installable, responsive web app (PWA) for every role and device: admin, teacher, parent, student, driver. It opens straight from WhatsApp links, can be added to the home screen, works offline for attendance and supports web push. An optional Play Store listing can come later as a TWA wrapper of the same web app.

### 4.5 Platform (our internal ops)
Tenant provisioning, plan and limit enforcement, trials, yearly billing with GST invoices, usage metering (students, WhatsApp credits), feature flags, impersonation (audited), support desk, status page.

---

## 5. Tech stack (verified current as of late 2026)

### Frontend — TypeScript
| Concern | Choice | Notes |
|---|---|---|
| Monorepo | **pnpm workspaces + Turborepo** | Shared UI, types and generated API client |
| Marketing site + school websites | **Next.js 16** (App Router, React 19.2) | SSR/ISR for SEO; multi-tenant routing by host header |
| Admin/staff portal | **Next.js 16** (same stack, separate app) | One framework to learn; portal pages are client-heavy |
| Styling | **Tailwind CSS v4** (CSS-first config) | Design tokens in CSS variables |
| Components | **shadcn/ui** (Radix primitives) | Accessible; restyled into the bubble theme |
| 3D | **React Three Fiber v9 + drei** | Marketing hero only, lazy-loaded, with a static fallback on low-end devices |
| Motion | **Motion** (formerly Framer Motion) | Spring "bubble" interactions; respects `prefers-reduced-motion` |
| Data | **TanStack Query** + **TanStack Table** | Server state and big data grids |
| Forms | **react-hook-form + zod** | Shared validation schemas |
| Charts | **ECharts** or **Recharts** | Dashboards |
| i18n | **next-intl** | English + Hindi first, regional later |
| Mobile | **PWA only (no native app)**: Serwist service worker, Web App Manifest, Web Push (VAPID), IndexedDB offline queue | One codebase for phone, tablet and laptop |
| API client | **Generated from OpenAPI** (`openapi-typescript` / `orval`) | End-to-end types from Rust |
| Tests | **Vitest**, **Playwright** | Unit + E2E |

### Backend — Rust
| Concern | Choice | Notes |
|---|---|---|
| Runtime | **Tokio** | |
| Web framework | **Axum 0.8.x** (0.8.9 latest on crates.io) | Pin the minor version; 0.9 is in development with breaking changes |
| Middleware | **tower / tower-http** | CORS, compression, tracing, timeouts, rate limits |
| DB access | **SQLx** (compile-time checked SQL) | Preferred over SeaORM 2.0 for exact control over multi-tenant SQL and RLS. Confirm 0.8 vs 0.9 on crates.io at scaffold time |
| Database | **PostgreSQL 17/18** | Row-Level Security per `tenant_id`; partitioning for attendance and messages |
| Cache / rate limit / pub-sub | **Valkey/Redis** (`fred` or `redis` crate) | |
| Background jobs | **Postgres-backed queue** (`SKIP LOCKED`) or **apalis** | Reminders, WhatsApp sends, webhooks, PDF generation |
| Auth | **argon2** passwords; **OTP login** for parents; short-lived JWT + rotating refresh tokens (or opaque sessions in Valkey) | TOTP 2FA for admins |
| Validation | **garde** or **validator** | |
| OpenAPI | **utoipa** | Feeds the TS client generator |
| PDF | **Typst** (Rust-native) | Report cards, receipts, TCs, offer letters — fast and template-driven |
| Search | Postgres FTS → **Meilisearch** (Rust) later | Student and lead search |
| Files | S3-compatible (AWS S3 Mumbai / Cloudflare R2) via presigned URLs | |
| Realtime | Axum WebSockets / SSE | Bus GPS, chat, live lead feed |
| Observability | **tracing + OpenTelemetry** → Grafana / Loki / Tempo | |
| Errors | `thiserror` (lib) + `anyhow` (bin) mapped to RFC 7807 problem+json | |
| Tests | `cargo nextest`, `sqlx::test`, testcontainers | |

### Integrations
- **Meta Lead Ads:** Page subscribed to `leadgen` webhooks (Graph API v25.x). The webhook only sends a `leadgen_id`, so we fetch fields with a Page token (`leads_retrieval`, `pages_show_list`, `pages_manage_ads`), then send stage changes back via the **Conversions API (CRM integration)**.
- **WhatsApp Cloud API** (direct from Meta, no reseller markup): templates, 24-hour service window, webhooks. Watch the INR billing migration for Indian WABAs.
- **Google Ads** lead form webhooks and offline conversion import.
- **Payments:** Razorpay / Cashfree. Each school uses its own merchant account (fees go straight to the school; we never hold funds). Webhook signature verification and idempotency keys.
- **SMS:** DLT-compliant provider (MSG91 / Gupshup etc.).
- **Email:** AWS SES.
- **Biometric/RFID:** device vendor push APIs. **Tally** export.

### Infra & DevOps
Docker → AWS ap-south-1 (ECS Fargate or EKS later) with RDS Postgres (Multi-AZ, PITR), ElastiCache Valkey, S3, CloudFront. Alternatively start cheaper on a single beefy VM plus managed Postgres. CI on GitHub Actions (fmt, clippy `-D warnings`, nextest, sqlx offline check, Vitest, Playwright, `cargo audit`/`cargo deny`, image scan). IaC with Terraform/OpenTofu. Zero-downtime migrations (expand/contract). Daily restore drills.

### Security baseline
Tenant isolation via Postgres RLS **plus** a `tenant_id` in every query (defence in depth); OWASP ASVS L2; CSP/HSTS; field-level encryption for sensitive IDs (Aadhaar/APAAR); audit log for every write; rate limiting; signed webhooks; secrets in AWS Secrets Manager; least-privilege IAM; regular pen-test before launch.

---

### Web app limits (and how we handle them)
| Limit | Approach |
|---|---|
| Background GPS stops when the screen is off | Driver keeps the web app open (Wake Lock), or a hardware GPS tracker posts to our API |
| iPhone push needs a home-screen install (iOS 16.4+) | WhatsApp/SMS fallback. Tier-2/3 parents are mostly on Android |
| Biometric/RFID devices | Device pushes to our API server-side, so no browser access is needed |
| iOS may clear unused offline storage | Server is the source of truth, and the cache refills on next open |

---

## 6. Architecture

```
                ┌──────────────── Cloudflare / CloudFront (CDN, WAF) ────────────────┐
                │                                                                    │
     edububble.in (marketing)     *.edububble.site / custom domains     app.edububble.in (portal)
                │                         (school websites)                     │
                └──────────── Next.js 16 apps (SSR/ISR, TypeScript) ────────────┘
                                          │  typed client (OpenAPI)
                                          ▼
                              ┌────────────────────────┐
  Meta webhooks ─────────────▶│   Rust API (Axum 0.8)  │◀──── Parent / Teacher / Driver (web app, PWA)
  WhatsApp webhooks ─────────▶│  auth · RBAC · tenants │
  Razorpay webhooks ─────────▶│  modules (crm, erp...) │
                              └──────┬──────────┬──────┘
                                     │          │ enqueue
                          ┌──────────▼───┐  ┌───▼──────────────┐
                          │ PostgreSQL   │  │ Rust worker(s)   │── WhatsApp / SMS / Email
                          │ (RLS, PITR)  │  │ jobs, PDFs(Typst)│── Meta CAPI, Google OCI
                          └──────────────┘  └──────────────────┘
                          Valkey (cache, rate limit, pub/sub)   S3 (documents, media)
```

Backend layout: a modular monolith (one deployable, many crates). Microservices are premature at this stage.

```
crates/
  api/          axum routers, extractors, OpenAPI
  domain/       pure business logic per module (admissions, fees, attendance...)
  db/           sqlx queries + migrations
  jobs/         worker binary
  integrations/ meta, whatsapp, razorpay, sms, email
  pdf/          typst templates
  common/       errors, config, telemetry, auth
apps/
  web/          Next.js marketing + school sites
  portal/       Next.js CRM/ERP portal
packages/
  ui/           bubble design system (shadcn-based)
  api-client/   generated TS client
  config/       eslint, tsconfig, tailwind preset
```

---

## 7. Design direction — "3D bubble"

- **Visual language:** soft spherical "bubbles" made from radial gradients, specular highlights and inner shadows; glassmorphism cards (`backdrop-filter`); a pastel-vivid palette (violet `#7C5CFF`, sky `#3FA9FF`, mint `#2FD3A6`, peach `#FF9F7A`, pink `#FF6FB5`); large radii (24–28px); Plus Jakarta Sans.
- **Where real 3D (WebGL) is used:** only the landing hero and the empty/celebration states (e.g. "Admission confirmed!"). It's lazy-loaded and disabled under `prefers-reduced-motion`, on low memory, or on save-data connections.
- **Portal UX rules:** CSS-only depth (fast on cheap Android phones), dense-but-calm data tables, a command palette (Ctrl+K), one-tap actions for teachers (attendance in 3 taps), WCAG 2.2 AA contrast, Hindi-ready typography, offline-tolerant attendance entry.
- `pricing-incentives.html` is already styled in this language and works as the first design reference.

---

## 8. Build roadmap (realistic — production quality, no shortcuts)

| Phase | Scope | Est. duration* |
|---|---|---|
| **0. Foundations** | Monorepo, CI/CD, Rust skeleton (auth, tenants, RBAC, audit, RLS), design system, OpenAPI → TS client | 2–3 weeks |
| **1. Admission CRM + Website** (sellable MVP for the 2027 season) | Lead capture (web, Meta, WhatsApp, CSV), pipeline, assignment, follow-ups, WhatsApp templates, school website builder + themes, landing page, trials, billing | 6–8 weeks |
| **2. Core ERP** | Students, guardians, fees + payments + receipts, attendance, notices, parent PWA | 6–8 weeks |
| **3. Academics** | Timetable, homework, exams, report cards (Typst), certificates | 4–6 weeks |
| **4. Ops modules** | Transport + GPS, staff/HR/payroll, library, inventory, visitor | 6–8 weeks |
| **5. Intelligence** | WhatsApp AI assistant, Meta CAPI feedback loop, analytics and forecasting | 4 weeks |
| **6. Hardening** | DPDP tooling complete, pen-test, load test, DR drills, low-end device testing | ongoing |

\*Rough estimates for a small focused team, assuming the AI writes most of the code. **The order matters:** admission CRM + website first, because it's what schools buy in Oct–Mar and it matches the pricing pitch.

---

## 9. Decisions needed from you
1. **Brand name and domain** (replace "EduBubble").
2. **Confirm the market is India only** (affects INR, GST, DPDP, boards, languages).
3. **Hosting budget:** AWS Mumbai (recommended) or a cheaper VPS start.
4. **Who runs the Meta ads service:** in-house marketer(s) or a partner agency. This drives the margin on Bloom and Campus Pro.
5. **First pilot schools:** 2–3 friendly schools to test against before public launch.

---

## Sources
- School ERP pricing: [Approids](https://www.approids.com/blog/school-erp-pricing-india-2026/), [Inkwelly](https://inkwelly.com/en/articles/school-erp-per-student-pricing-india), [Vapstech](https://vapstech.com/how-much-does-school-erp-software-cost-in-india/), [AOWSM](https://aowsm.in/school-management-software-price-cost-in-india.html), [Extramarks](https://www.extramarks.com/blogs/schools/school-erp-software-for-indian-schools-complete-guide-2026/)
- Competitors: [Vawsum comparison](https://vawsum.com/best-school-management-software-in-india/), [ProSolutions top 10](https://www.prosolutionserp.com/blog/top-10-school-management-systems-india), [Edunodex](https://edunodex.in/blog/best-school-management-software-india/), [Shikshanetra](https://shikshanetra.com/blog/best-school-erp-software-india), [Teachmint – Capterra](https://capterra.com/p/163105/Teachmint/), [Teachmint – TrustRadius](https://www.trustradius.com/products/teachmint/pricing), [Class ON](https://classonapp.com/resources/blogs/best-school-erp-software-in-india-2026-complete-guide-for-principals-trustees), [Schoolites](https://schoolites.com/ai-school-management-software), [Meritto school CRM](https://www.meritto.com/school-crm-dom-lp-1-book-a-demo/)
- Admission CRMs: [Xale](https://www.xale.in/crm-for-schools), [SoftwareFinder – Meritto](https://softwarefinder.com/crm/meritto), [Capterra – ExtraaEdge vs Meritto](https://www.capterra.com/compare/184015-250169/ExtraaEdge-vs-Comprehensive-Admission-Suite), [TeleCRM](https://telecrm.in/blog/crm-for-educational-institutions/)
- Meta ads CPL: [Inqrise](https://inqrise.in/blog/facebook-lead-ads-education-india-guide/), [Brand Chanakya](https://brandchanakya.in/school-digital-marketing-cost-in-india/), [Quvanta](https://www.quvanta.com/blog/meta-ads-cost-india), [Sotros](https://sotrosinfotech.com/blog/meta-ads-cost-per-lead-education-india-southeast-asia-2026/), [Socialmasla](https://socialmasla.com/blog/meta-ads-cost-in-india/)
- Meta APIs: [Lead Ads webhooks](https://developers.facebook.com/documentation/ads-commerce/marketing-api/guides/lead-ads/quickstart/webhooks-integration), [Retrieving leads](https://developers.facebook.com/documentation/ads-commerce/marketing-api/guides/lead-ads/retrieving), [CAPI CRM integration](https://developers.facebook.com/documentation/ads-commerce/conversions-api/conversion-leads-integration/crm-integration/1-connecting-your-crm-with-lead-ads)
- WhatsApp pricing: [Meta pricing docs](https://developers.facebook.com/docs/whatsapp/pricing), [MyOperator](https://myoperator.com/blog/whatsapp-business-api-pricing-india-2026), [AiSensy](https://m.aisensy.com/blog/whatsapp-api-new-pricing/)
- Payments: [Razorpay – education pricing](https://razorpay.com/blog/payment-gateway-pricing-for-schools-edtech-ngos-and-government-bodies-in-india/), [Business Today on education UPI MDR](https://www.businesstoday.in/personal-finance/news/story/are-school-college-fee-payments-exempt-from-standard-upi-mdr-heres-the-answer-555734-2026-09-15)
- Websites: [ColorWhistle](https://colorwhistle.com/website-cost-features/school-website-cost-india/), [Hostinger India](https://www.hostinger.com/in/tutorials/website-cost)
- DPDP: [dcomply – rules text](https://dpdpa.dcomply.in/rules/), [SUMS](https://sumsapplication.com/dpdp-rules-2025-explained-for-schools/), [Codesnag](https://www.codesnag.ai/blogs/dpdp-childrens-data-verifiable-parental-consent-schools-edtech), [Edacify](https://edacify.com/blog/dpdp-act-compliance-for-schools)
- APAAR/UDISE+: [CBSE circular](https://www.cbse.gov.in/cbsenew/documents/Circular_Implementation_APAAR_ID_24012025_HINDI.pdf), [Careers360](https://news.careers360.com/cbse-board-exams-apaar-id-class-9-11-loc-registration-2026-27-two-level-10-maths-social-science-2028/amp)
- Stack: [Axum on docs.rs](https://docs.rs/crate/axum/latest), [Axum releases](https://github.com/tokio-rs/axum/releases), [SeaORM 2.0](https://www.sea-ql.org/blog/2026-01-12-sea-orm-2.0/), [Next.js 16](https://nextjs.org/blog/next-16), [R3F changelog](https://whatsnew.fyi/product/react-three-fiber)
