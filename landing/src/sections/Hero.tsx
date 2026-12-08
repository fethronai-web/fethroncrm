import Image from "next/image";
import { HeroIntro } from "@/components/ui/HeroIntro";
import heroImg from "../../public/images/hero.jpg";
import { CtaButton } from "@/components/ui/CtaButton";
import { site } from "@/lib/site";
import { Navbar } from "./Navbar";
import { AutomationPreview } from "./AutomationPreview";

export function Hero() {
  return (
    <section className="p-2.5 md:p-3">
      <div className="relative overflow-hidden rounded-[28px] md:rounded-[36px]">
        <Image src={heroImg} alt="" fill preload loading="eager" fetchPriority="high" placeholder="blur" sizes="100vw" className="object-cover object-[center_75%]" />
        {/* soft wash so nav and headline stay readable over the clouds */}
        <div className="absolute inset-0 bg-gradient-to-b from-surface/55 via-surface/10 to-transparent" />
        <div className="relative">
          <Navbar />
          <HeroIntro className="container-x pt-10 pb-0 text-center md:pt-16">
            <span data-hero className="eyebrow">Admission season 2027–28 is open</span>
            <h1 data-hero className="mx-auto mt-6 max-w-4xl text-[2.7rem] text-ink sm:text-6xl md:text-[5rem]">
              The all-in-one CRM
              <br />
              <span className="text-forest-700">built for schools.</span>
            </h1>
            <p data-hero className="mx-auto mt-5 max-w-3xl text-[1.02rem] leading-relaxed font-semibold text-ink-2 md:text-[1.12rem]">
              Fethron CRM brings your whole school into one simple web app. Capture admission enquiries from Facebook, Google and your website, follow up on WhatsApp, collect fees with automatic reminders, and share attendance and report cards with parents, all from one dashboard.
            </p>
            <div data-hero className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <CtaButton href={`${site.crmUrl}/admissions`}>Start 14-day free trial</CtaButton>
              <CtaButton href="/#features" variant="secondary">Take the tour</CtaButton>
            </div>
            <div className="mt-14 translate-y-10 md:mt-16 md:translate-y-14">
              <div data-hero>
              <AutomationPreview />
              </div>
            </div>
          </HeroIntro>
        </div>
      </div>
    </section>
  );
}
