import { POSTS } from "@/content/blog";
import { FAQ_CATEGORIES } from "@/content/faq";
import { FEATURES } from "@/content/features";
import { PLANS, TRIAL_DAYS } from "@/content/plans";
import { formatINR } from "@/lib/format";
import { BRAND_FACTS } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamic = "force-static";

/** /llms.txt — a plain-Markdown map of the site for AI assistants (llmstxt.org convention). */
export function GET() {
  const plans = PLANS.map((p) =>
    p.priceYearly === null
      ? `- ${p.name}: custom pricing. ${p.tagline}.`
      : `- ${p.name}: ${formatINR(p.priceYearly)}/year (about ${formatINR(Math.round(p.priceYearly / 12))}/month), up to ${p.studentCap?.toLocaleString("en-IN")} students. ${p.tagline}.`,
  ).join("\n");
  const body = `# Fethron CRM

> ${BRAND_FACTS.description}

Made by Fethron (https://fethron.com). Built for private schools in India (CBSE, ICSE and State boards), in English and Hindi. Runs in any web browser on phones, tablets and laptops; no app download needed. ${TRIAL_DAYS}-day free trial. Prices exclude 18% GST and are billed yearly.

## Pricing
${plans}
- Every plan includes the full admissions CRM.

## Features
${FEATURES.map((f) => `- [${f.name}](${site.url}/features/${f.slug}): ${f.summary}`).join("\n")}

## Key pages
- [Pricing](${site.url}/pricing): plans, comparison and add-ons
- [FAQ](${site.url}/faq): setup, billing, WhatsApp, data security
- [Security](${site.url}/security): data protection and DPDP readiness
- [About](${site.url}/about)
- [Contact / demo](${site.url}/contact)

## Guides
${POSTS.map((p) => `- [${p.title}](${site.url}/blog/${p.slug}): ${p.excerpt}`).join("\n")}

## Frequently asked questions
${FAQ_CATEGORIES.flatMap((c) => c.items).map((i) => `### ${i.q}\n${i.a}`).join("\n\n")}
`;
  return new Response(body, { headers: { "content-type": "text/markdown; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
