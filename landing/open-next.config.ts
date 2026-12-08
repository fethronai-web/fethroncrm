import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

/**
 * Pages are prerendered at build time and never revalidated, so they are served straight from
 * Workers static assets. Cache interception answers those requests before Next.js loads, which keeps
 * CPU per request low (the Workers free plan allows 10 ms).
 */
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
