import { ArrowRight02Icon, CheckmarkCircle02Icon } from "@hugeicons/core-free-icons";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FEATURES, featureBySlug } from "@/content/features";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CtaButton } from "@/components/ui/CtaButton";
import { HeroIntro } from "@/components/ui/HeroIntro";
import { Icon } from "@/components/ui/Icon";
import { InView } from "@/components/ui/InView";
import { Reveal } from "@/components/ui/Reveal";
import { ModuleWidget } from "@/components/visuals/ModuleWidgets";
import { cx } from "@/lib/cx";
import { site } from "@/lib/site";
import { CtaFooter } from "@/sections/CtaFooter";
import { FaqList } from "@/sections/Faq";
import { Navbar } from "@/sections/Navbar";

export const dynamicParams = false;
export function generateStaticParams() {
  return FEATURES.map((f) => ({ slug: f.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const f = featureBySlug((await params).slug);
  if (!f) return {};
  return {
    title: `${f.name}: ${f.tagline}`,
    description: f.summary,
    alternates: { canonical: `/features/${f.slug}` },
    openGraph: { images: [f.image.src] },
  };
}

export default async function FeaturePage({ params }: Props) {
  const f = featureBySlug((await params).slug);
  if (!f) notFound();
  const related = FEATURES.filter((x) => x.slug !== f.slug).slice(0, 3);
  const crumbs = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Features", item: `${site.url}/features` },
    { "@type": "ListItem", position: 2, name: f.name, item: `${site.url}/features/${f.slug}` },
  ] };

  return (
    <main>
      <Navbar variant="solid" />

      {/* Hero: copy + photo with the module's live widget */}
      <section className="p-2.5 pt-0 md:p-3 md:pt-0">
        <div className="rounded-[28px] bg-[linear-gradient(180deg,#dbe8ee_0%,#eef1e6_60%,var(--color-surface)_100%)] md:rounded-[36px]">
          <HeroIntro className="container-x grid items-center gap-10 pt-12 pb-16 md:pt-20 md:pb-24 lg:grid-cols-[1fr_1.05fr]">
            <div>
              <div data-hero className="[&_ol]:justify-start"><Breadcrumbs items={[{ label: "Features", href: "/features" }, { label: f.name }]} /></div>
              <p data-hero className="mt-6 inline-flex items-center gap-2 rounded-pill bg-surface px-3 py-1.5 text-sm font-bold text-forest-700 shadow-[0_0_0_1px_var(--color-line)]">
                <Icon icon={f.icon} size={17} /> {f.name}
              </p>
              <h1 data-hero className="mt-5 text-[2.3rem] leading-[1.05] sm:text-5xl lg:text-[3.4rem]">{f.tagline}</h1>
              <p data-hero className="mt-5 max-w-xl text-lg leading-relaxed font-semibold text-ink-2">{f.summary}</p>
              <div data-hero className="mt-8 flex flex-wrap items-center gap-3">
                <CtaButton href={`${site.crmUrl}/admissions`}>Start 14-day free trial</CtaButton>
                <CtaButton href="/contact" variant="secondary">Book a demo</CtaButton>
              </div>
              <p data-hero className="mt-4 text-sm font-semibold text-ink-3">Included from the <span className="font-bold text-ink">{f.plan}</span> plan · No card needed</p>
            </div>
            <div data-hero className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] shadow-[0_40px_80px_-40px_rgb(27_51_24/0.55)]">
                <Image src={f.image} alt={`${f.name} in a school office`} fill preload placeholder="blur" sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </div>
              <InView className="absolute -bottom-8 left-4 sm:left-auto sm:-right-4 lg:-left-10 lg:right-auto">
                <ModuleWidget slug={f.slug} />
              </InView>
            </div>
          </HeroIntro>
        </div>
      </section>

      {/* At a glance */}
      <section className="container-x pt-20 pb-6">
        <h2 className="sr-only">At a glance</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {f.highlights.map((h, i) => (
            <Reveal key={h} delay={i * 60} className="tile flex items-start gap-3 p-5">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-surface text-forest-700"><Icon icon={CheckmarkCircle02Icon} size={18} /></span>
              <span className="pt-1.5 text-[0.95rem] font-bold text-ink">{h}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Zig-zag detail sections */}
      <section className="container-x grid gap-16 py-16 md:gap-24 md:py-24">
        {f.sections.map((s, i) => (
          <div key={s.title} className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
            <Reveal className={cx(i % 2 === 1 && "md:order-2")}>
              <span className="font-display text-sm font-semibold text-forest-700/60">0{i + 1}</span>
              <h2 className="mt-2 text-3xl leading-tight md:text-[2.4rem]">{s.title}</h2>
              <p className="mt-4 text-[1.05rem] leading-relaxed font-semibold text-ink-3">{s.body}</p>
              <ul className="mt-6 grid gap-3">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-[0.98rem] font-semibold text-ink-2">
                    <Icon icon={CheckmarkCircle02Icon} size={19} className="mt-0.5 shrink-0 text-forest-600" /> {p}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={90}>
              {i === 1 ? (
                <div className="relative aspect-[4/3] overflow-hidden rounded-[28px]">
                  <Image src={f.image} alt="" fill placeholder="blur" sizes="(min-width: 768px) 50vw, 100vw" className="scale-125 object-cover object-[70%_50%]" />
                </div>
              ) : (
                <InView className="grid aspect-[4/3] place-items-center rounded-[28px] bg-[radial-gradient(120%_90%_at_30%_20%,#e6eedc_0%,#dfe6d3_45%,#d3ddd8_100%)] p-6">
                  <div className="scale-110 md:scale-125"><ModuleWidget slug={f.slug} /></div>
                </InView>
              )}
            </Reveal>
          </div>
        ))}
      </section>

      {/* Mid-page CTA */}
      <section className="container-x pb-20">
        <Reveal className="flex flex-col items-start justify-between gap-6 rounded-[28px] bg-forest-700 p-8 text-white md:flex-row md:items-center md:p-10">
          <div>
            <p className="font-display text-2xl font-semibold md:text-3xl">See {f.name} with your own data</p>
            <p className="mt-1 font-semibold text-white/80">14-day free trial. We import your Excel for free.</p>
          </div>
          <CtaButton href={`${site.crmUrl}/admissions`} variant="secondary">Start free trial</CtaButton>
        </Reveal>
      </section>

      {/* Module FAQ */}
      <section className="container-x pb-24">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="eyebrow">Questions</span>
            <h2 className="mt-5 text-4xl">{f.name}: common questions</h2>
            <p className="mt-3 font-semibold text-ink-3">Can't find your answer? <Link href="/contact" className="text-forest-700 underline underline-offset-4">Talk to us</Link>.</p>
          </div>
          <FaqList items={f.faqs} />
        </div>
      </section>

      {/* Related */}
      <section className="container-x pb-24">
        <h2 className="text-3xl">Works great with</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {related.map((r) => (
            <Link key={r.slug} href={`/features/${r.slug}`} className="tile group overflow-hidden p-2">
              <div className="relative aspect-[16/9] overflow-hidden rounded-[16px]">
                <Image src={r.image} alt="" fill placeholder="blur" sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
              </div>
              <div className="flex items-center gap-3 px-3 pt-3 pb-3">
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-lg font-semibold">{r.name}</span>
                  <span className="block truncate text-sm font-semibold text-ink-3">{r.tagline}</span>
                </span>
                <Icon icon={ArrowRight02Icon} size={18} className="text-forest-700 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CtaFooter />
      {/* biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
    </main>
  );
}
