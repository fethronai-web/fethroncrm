/**
 * Public site config. NEXT_PUBLIC_SITE_URL and NEXT_PUBLIC_CRM_URL are set at build time
 * (Cloudflare build variables / .env.production), so canonicals, sitemap and OG links are never localhost.
 */

export const site = {
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3002").replace(/\/$/, ""),
  crmUrl: (process.env.NEXT_PUBLIC_CRM_URL ?? "http://localhost:3001").replace(/\/$/, ""),
  whatsapp: "https://wa.me/910000000000", // TODO: real sales number before launch
  email: "hello@fethron.com",
} as const;

/** Only the production deployment may be indexed (SITE_INDEXABLE=true at build); previews and local builds are noindex. */
export const indexable = process.env.SITE_INDEXABLE === "true";
