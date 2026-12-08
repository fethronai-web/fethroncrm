/**
 * Structured data (schema.org JSON-LD) builders.
 * Search engines AND AI answer engines read these to understand who we are, what the product
 * costs and what questions it answers. Keep facts here identical to the visible page content.
 */
import { PLANS } from "@/content/plans";
import { site } from "./site";

export const ORG_ID = `${site.url}#organization`;

export const BRAND_FACTS = {
  name: "Fethron CRM",
  description:
    "Fethron CRM is an all-in-one admissions CRM and school management web app for Indian schools. It captures admission enquiries from Facebook, Google and the school website, follows up on WhatsApp, collects fees online with automatic reminders, and manages attendance, exams and report cards.",
  priceFrom: 19999,
  priceTo: 54999,
  trialDays: 14,
};

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: "Fethron",
    url: "https://fethron.com",
    logo: `${site.url}/icon.svg`,
    email: site.email,
    areaServed: "IN",
    brand: { "@type": "Brand", name: "Fethron CRM" },
  };
}

export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Fethron CRM",
    url: site.url,
    inLanguage: "en-IN",
    publisher: { "@id": ORG_ID },
  };
}

export function softwareLd() {
  const priced = PLANS.filter((p) => p.priceYearly !== null);
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: BRAND_FACTS.name,
    description: BRAND_FACTS.description,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "School management software, Admissions CRM",
    operatingSystem: "Web browser (Android, iOS, Windows, macOS)",
    url: site.url,
    publisher: { "@id": ORG_ID },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "INR",
      lowPrice: BRAND_FACTS.priceFrom,
      highPrice: BRAND_FACTS.priceTo,
      offerCount: priced.length,
      offers: priced.map((p) => ({
        "@type": "Offer",
        name: p.name,
        price: p.priceYearly,
        priceCurrency: "INR",
        description: `${p.tagline}. Up to ${p.studentCap} students. Billed yearly, excl. GST.`,
        url: `${site.url}/pricing`,
      })),
    },
  };
}

export function faqLd(items: Array<{ q: string; a: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };
}

export function breadcrumbLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${site.url}${it.path}` })),
  };
}
