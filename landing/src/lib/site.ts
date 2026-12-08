/**
 * Public site config. On Vercel the canonical URL falls back to the project's production domain,
 * so canonicals, sitemap and OG links are never "localhost" even if NEXT_PUBLIC_SITE_URL is missing.
 */
const vercelHost = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? (vercelHost ? `https://${vercelHost}` : "http://localhost:3002")).replace(/\/$/, ""),
  crmUrl: (process.env.NEXT_PUBLIC_CRM_URL ?? "http://localhost:3001").replace(/\/$/, ""),
  whatsapp: "https://wa.me/910000000000", // TODO: real sales number before launch
  email: "hello@fethron.com",
} as const;

/** Only the production deployment may be indexed; Vercel preview and local builds are noindex. */
export const indexable = process.env.VERCEL_ENV ? process.env.VERCEL_ENV === "production" : process.env.NODE_ENV === "production";
