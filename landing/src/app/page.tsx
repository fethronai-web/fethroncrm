import { JsonLd } from "@/components/seo/JsonLd";
import { FEATURED_FAQ } from "@/content/faq";
import { faqLd, softwareLd } from "@/lib/seo";
import { AtAGlance } from "@/sections/AtAGlance";
import { CtaFooter } from "@/sections/CtaFooter";
import { Faq } from "@/sections/Faq";
import { Features } from "@/sections/Features";
import { Hero } from "@/sections/Hero";
import { HowItWorks } from "@/sections/HowItWorks";
import { Inside } from "@/sections/Inside";
import { Numbers } from "@/sections/Numbers";
import { Pricing } from "@/sections/Pricing";
import { Statement } from "@/sections/Statement";

export default function Home() {
  return (
    <main>
      <Hero />
      <Statement />
      <Numbers />
      <Inside />
      <Features />
      <HowItWorks />
      <Pricing />
      <AtAGlance />
      <Faq />
      <CtaFooter />
      <JsonLd data={[softwareLd(), faqLd(FEATURED_FAQ)]} />
    </main>
  );
}
