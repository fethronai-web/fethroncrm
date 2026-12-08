import type { Metadata } from "next";
import aboutImg from "../../../public/images/about-school.jpg";
import { CtaButton } from "@/components/ui/CtaButton";
import { Reveal } from "@/components/ui/Reveal";
import { CtaFooter } from "@/sections/CtaFooter";
import { Navbar } from "@/sections/Navbar";
import { PageHero } from "@/sections/PageHero";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About",
  description: "Fethron CRM is built by Fethron to give growing schools in India the tools big schools have, at a price small schools can afford.",
};

const VALUES = [
  { title: "Built for real schools", body: "We design for the office of a 400-student school in a small town, not a corporate campus. If it isn't simple on a budget Android phone, it isn't done." },
  { title: "Parents first", body: "Every message a parent receives should be clear, polite and in their language. That is how schools earn trust." },
  { title: "Fair and transparent", body: "Clear yearly pricing, no hidden charges, and your data always exportable. No lock-in." },
  { title: "Made in India, for India", body: "CBSE and State boards, Hindi and English, UPI, APAAR and DPDP: built around how Indian schools actually work." },
];

const HOW = [
  { when: "Listen", text: "We start from conversations with school owners, principals, accountants and admission counsellors." },
  { when: "Build", text: "We ship small, focused improvements every week, tested on low-cost phones and slow networks." },
  { when: "Support", text: "Real people help with setup, data import and training, in Hindi and English." },
];

export default function AboutPage() {
  return (
    <main>
      <Navbar variant="solid" />
      <PageHero
        eyebrow="About us"
        title={<>Big-school tools, <span className="text-forest-700">small-school price</span></>}
        subtitle="Fethron CRM exists because growing schools deserve the same admissions and management tools as the country's biggest chains, without the enterprise price tag."
        image={aboutImg}
        imageAlt="A small Indian school building in the morning"
      />

      {/* Manifesto */}
      <section className="container-x py-24">
        <Reveal as="p" className="mx-auto max-w-4xl font-display text-[1.7rem] leading-[1.3] font-medium tracking-[-0.02em] md:text-[2.4rem]">
          <span className="text-ink">Talk to any growing private school and you hear the same story: </span>
          <span className="text-ink/40">enquiries lost between WhatsApp and notebooks, fee reminders made one call at a time, four vendors for software, website and ads. </span>
          <span className="text-forest-700">We built one simple web app that fills seats and runs the school.</span>
        </Reveal>
      </section>

      {/* Values as numbered rows */}
      <section className="container-x pb-24">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <span className="eyebrow">What we believe</span>
            <h2 className="mt-5 text-4xl md:text-5xl">Four promises we build by</h2>
          </div>
          <ol className="divide-y divide-line border-y border-line">
            {VALUES.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 60} className="grid gap-3 py-7 sm:grid-cols-[72px_1fr]">
                <span className="font-display text-4xl font-semibold text-forest-700/30">0{i + 1}</span>
                <div>
                  <h3 className="text-2xl">{v.title}</h3>
                  <p className="mt-2 font-semibold text-ink-3">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* How we work: dark band */}
      <section className="p-2.5 pb-24 md:p-3 md:pb-24">
        <div className="rounded-[28px] bg-forest-900 text-white md:rounded-[36px]">
          <div className="container-x py-16 md:py-20">
            <h2 className="text-4xl text-white">How we work</h2>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {HOW.map((h, i) => (
                <Reveal key={h.when} delay={i * 80}>
                  <span className="block h-1 w-12 rounded-pill bg-lime-400" />
                  <p className="mt-5 font-display text-2xl font-semibold">{h.when}</p>
                  <p className="mt-2 font-semibold text-white/70">{h.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container-x pb-24">
        <Reveal className="flex flex-wrap items-center justify-between gap-6 rounded-[28px] bg-[linear-gradient(135deg,#e6eedc,#dbe8ee)] p-8 md:p-10">
          <div className="max-w-2xl">
            <span className="eyebrow">A Fethron product</span>
            <h2 className="mt-4 text-3xl">Built by Fethron</h2>
            <p className="mt-3 font-semibold text-ink-3">Fethron is a digital product studio that designs and engineers websites, apps and AI systems built to last. Fethron CRM is our product for schools.</p>
          </div>
          <CtaButton href="https://fethron.com" variant="secondary">Visit Fethron.com</CtaButton>
        </Reveal>
      </section>
      <CtaFooter />
    </main>
  );
}
