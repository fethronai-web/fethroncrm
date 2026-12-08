import type { MetadataRoute } from "next";
import { indexable, site } from "@/lib/site";

/**
 * Open to search engines AND AI answer engines (ChatGPT, Claude, Perplexity, Gemini, Copilot…),
 * so Fethron CRM can be found and cited. Only internal API routes are excluded.
 */
const AI_AND_SEARCH_BOTS = [
  "Googlebot", "Bingbot", "Google-Extended", "GPTBot", "OAI-SearchBot", "ChatGPT-User",
  "ClaudeBot", "Claude-User", "Claude-SearchBot", "PerplexityBot", "Perplexity-User",
  "Applebot", "Applebot-Extended", "DuckDuckBot", "YandexBot", "CCBot", "Meta-ExternalAgent",
];

export default function robots(): MetadataRoute.Robots {
  // Preview deployments must never be indexed (duplicate content on *.vercel.app).
  if (!indexable) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [
      ...AI_AND_SEARCH_BOTS.map((userAgent) => ({ userAgent, allow: "/", disallow: "/api/" })),
      { userAgent: "*", allow: "/", disallow: "/api/" },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
