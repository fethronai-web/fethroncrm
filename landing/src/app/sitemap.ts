import type { MetadataRoute } from "next";
import { POSTS } from "@/content/blog";
import { FEATURES } from "@/content/features";
import { SAMPLE_LISTINGS, SCHOOLS } from "@/content/schools";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/features", "/pricing", "/faq", "/blog", "/about", "/contact", "/security", "/privacy", "/terms", "/refund-policy"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.7 })),
    ...FEATURES.map((f) => ({ url: `${site.url}/features/${f.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...POSTS.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.date, changeFrequency: "monthly" as const, priority: 0.6 })),
    // Parent pages join the sitemap once real partner schools replace the sample listings.
    ...(SAMPLE_LISTINGS ? [] : [{ url: `${site.url}/schools`, changeFrequency: "daily" as const, priority: 0.8 }, ...SCHOOLS.map((s) => ({ url: `${site.url}/schools/${s.slug}`, changeFrequency: "weekly" as const, priority: 0.6 }))]),
  ];
}
