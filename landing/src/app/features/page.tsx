import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FEATURES } from "@/content/features";
import { CtaButton } from "@/components/ui/CtaButton";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/site";
import { CtaFooter } from "@/sections/CtaFooter";
import { HowItWorks } from "@/sections/HowItWorks";
import { Navbar } from "@/sections/Navbar";
import { PageHero } from "@/sections/PageHero";

export const metadata: Metadata = { alternates: { canonical: "/features" },
  title: "Features",
  description: "Admissions CRM, Facebook & Google lead sync, WhatsApp messaging, fees, attendance, report cards and a school website, in one web app.",
};

export default function FeaturesPage() {
  return (
    <main>
      <Navbar variant="solid" />
      <PageHero
        eyebrow="Features"
        title={<>Everything your school runs on, <span className="text-forest-700">in one place</span></>}
        subtitle="From the first admission enquiry to the last report card of the year, Fethron CRM replaces the patchwork of apps, Excel sheets and WhatsApp groups."
      >
        <CtaButton href={`${site.crmUrl}/admissions`}>Start 14-day free trial</CtaButton>
      </PageHero>

      {/* Bento: mixed sizes and orientations instead of a uniform card grid */}
      <section className="container-x py-20">
        <div className="grid gap-4 md:grid-cols-6">
          {FEATURES.map((f, i) => {
            const layout = ["md:col-span-4", "md:col-span-2", "md:col-span-2", "md:col-span-2", "md:col-span-2", "md:col-span-6"][i] ?? "md:col-span-2";
            const horizontal = i === 0 || i === 5;
            return (
              <Reveal key={f.slug} delay={(i % 3) * 80} className={`group ${layout}`}>
                <Link
                  href={`/features/${f.slug}`}
                  className={`tile grid h-full overflow-hidden p-2 ${horizontal ? "md:grid-cols-[1.1fr_1fr]" : ""}`}
                >
                  <div className={`relative overflow-hidden rounded-[18px] ${horizontal ? "aspect-[16/10] md:aspect-auto md:min-h-[300px]" : "aspect-[16/10]"}`}>
                    <Image src={f.image} alt={`${f.name} in Fethron CRM`} fill placeholder="blur" sizes={horizontal ? "(min-width: 768px) 60vw, 100vw" : "(min-width: 768px) 33vw, 100vw"} className="object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                    {f.plan !== "Seed" && <span className="absolute top-3 right-3 rounded-pill bg-surface/95 px-2.5 py-1 text-xs font-extrabold text-ink-2">From {f.plan}</span>}
                  </div>
                  <div className={`flex flex-col ${horizontal ? "justify-center p-5 md:p-8" : "px-4 pt-4 pb-5"}`}>
                    <span className="grid size-10 place-items-center rounded-xl bg-surface text-forest-700"><Icon icon={f.icon} size={20} /></span>
                    <h2 className={`mt-4 ${horizontal ? "text-2xl md:text-3xl" : "text-xl"}`}>{f.name}</h2>
                    <p className="mt-2 text-[0.95rem] font-semibold text-ink-3">{f.summary}</p>
                    {horizontal && (
                      <ul className="mt-4 grid gap-2">
                        {f.highlights.slice(0, 3).map((h) => (
                          <li key={h} className="flex items-center gap-2 text-sm font-bold text-ink-2"><span className="size-1.5 rounded-full bg-forest-600" />{h}</li>
                        ))}
                      </ul>
                    )}
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-forest-700 transition-all group-hover:gap-2.5">
                      Explore {f.name} <Icon icon={ArrowRight02Icon} size={16} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      <HowItWorks />
      <CtaFooter />
    </main>
  );
}
