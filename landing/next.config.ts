import type { NextConfig } from "next";

// A production deploy without the portal URL would send every "Start free trial" click to localhost.
if (process.env.SITE_INDEXABLE === "true" && !process.env.NEXT_PUBLIC_CRM_URL) {
  throw new Error("NEXT_PUBLIC_CRM_URL is required for production builds (e.g. https://app.crm.fethron.com).");
}

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" },
  // Structural CSP only (no script-src), so Next's inline scripts and JSON-LD keep working.
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'; upgrade-insecure-requests" },
];

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  devIndicators: { position: "bottom-left" },
  images: {
    formats: ["image/avif", "image/webp"],
    // Static imports are content-hashed, so optimized variants can be cached for a long time.
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
  experimental: { turbopackFileSystemCacheForDev: true },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Files in /public aren't hashed: cache a day, then revalidate in the background.
      { source: "/avatars/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] },
      { source: "/images/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] },
    ];
  },
};

export default config;

// Lets `next dev` use Cloudflare bindings (images, env) locally, like production.
if (process.env.NODE_ENV === "development") {
  void import("@opennextjs/cloudflare").then((m) => m.initOpenNextCloudflareForDev());
}
