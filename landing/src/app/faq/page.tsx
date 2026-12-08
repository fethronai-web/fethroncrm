import type { Metadata } from "next";
import faqImg from "../../../public/images/pages/faq.jpg";
import { FAQ_CATEGORIES } from "@/content/faq";
import { CtaButton } from "@/components/ui/CtaButton";
import { CtaFooter } from "@/sections/CtaFooter";
import { FaqExplorer } from "@/sections/FaqExplorer";
import { Navbar } from "@/sections/Navbar";
import { PageHero } from "@/sections/PageHero";

export const metadata: Metadata = { alternates: { canonical: "/faq" },
  title: "FAQ",
  description: "Answers about setup, pricing, Facebook leads, WhatsApp, parents and data security in Fethron CRM.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_CATEGORIES.flatMap((c) => c.items).map((i) => ({
    "@type": "Question",
    name: i.q,
    acceptedAnswer: { "@type": "Answer", text: i.a },
  })),
};

export default function FaqPage() {
  return (
    <main>
      <Navbar variant="solid" />
      <PageHero
        eyebrow="Help & FAQ"
        title={<>Questions schools <span className="text-forest-700">ask us most</span></>}
        subtitle="Setup, pricing, admissions, WhatsApp and data security: everything in one place."
        image={faqImg}
        imageAlt="Speech bubbles representing questions and answers"
      />
      <section className="container-x pt-16 pb-24">
        <FaqExplorer />
        <div className="mt-20 flex flex-wrap items-center justify-between gap-4 rounded-[28px] bg-forest-900 p-8 text-white md:p-10">
          <div>
            <p className="font-display text-2xl font-semibold">Still have a question?</p>
            <p className="font-semibold text-white/70">Talk to a real person. We reply on WhatsApp and email.</p>
          </div>
          <CtaButton href="/contact" size="sm" variant="secondary">Contact us</CtaButton>
        </div>
      </section>
      <CtaFooter />
      {/* biome-ignore lint/security/noDangerouslySetInnerHtml: static, trusted JSON-LD for search engines */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}
