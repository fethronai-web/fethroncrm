import { CheckmarkCircle02Icon } from "@hugeicons/core-free-icons";
import Image from "next/image";
import flowers from "../../public/images/feature-flowers.jpg";
import { ADMISSION_BOOSTER, PLANS, TRIAL_DAYS } from "@/content/plans";
import { CtaButton } from "@/components/ui/CtaButton";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { cx } from "@/lib/cx";
import { formatINR } from "@/lib/format";
import { site } from "@/lib/site";

const HIGHLIGHTS: Record<string, { lead: string; items: string[] }> = {
  seed: {
    lead: "Everything you need to start",
    items: [
      "Full advanced admissions CRM, unlimited users",
      "Facebook, Instagram & Google leads in one pipeline",
      "Online UPI fee payments with instant receipts",
      "WhatsApp fee reminders and absence alerts",
      "Attendance, exams and report cards",
      "Transport, certificates and ID cards",
      "Parent web app on any phone",
    ],
  },
  bloom: {
    lead: "Everything in Seed, plus",
    items: [
      "School website on your own domain",
      "Online admission form linked to the CRM",
      "WhatsApp auto-reply to new enquiries in 60 seconds",
      "3 months of Meta ads management every admission season",
      "Live bus GPS for parents",
      "Staff attendance and payroll",
      "Owner dashboard and priority support",
    ],
  },
  enterprise: {
    lead: "Everything in Bloom, plus",
    items: [
      "All branches in one dashboard",
      "Central admissions across branches",
      "A website for every branch",
      "Ads management through the full season",
      "Custom roles and audit log",
      "Tally export and biometric devices",
      "On-site training and a dedicated account manager",
    ],
  },
};

export function Pricing({ showHeading = true }: { showHeading?: boolean }) {
  const plans = PLANS;
  return (
    <section id="pricing" className="container-x scroll-mt-24 pb-24">
      <div className={showHeading ? "text-center" : "hidden"}>
        <span className="eyebrow">Pricing</span>
        <h2 className="mx-auto mt-5 max-w-xl text-4xl md:text-5xl">Simple, yearly pricing</h2>
        <p className="mx-auto mt-4 max-w-lg font-semibold text-ink-3">{TRIAL_DAYS}-day free trial. One yearly invoice. Prices exclude 18% GST.</p>
      </div>

      <div className="mt-12 grid items-stretch gap-4 lg:grid-cols-3">
        {plans.map((p, i) => {
          const featured = !!p.popular;
          const custom = p.priceYearly === null;
          const yearly = p.priceYearly ?? 0;
          return (
            <Reveal
              key={p.id}
              delay={i * 80}
              className={cx(
                "relative h-full overflow-hidden rounded-[28px] p-7",
                featured ? "bg-surface text-ink shadow-[0_0_0_2px_var(--color-forest-600),0_40px_70px_-34px_rgb(27_51_24/0.6)]" : "tile",
              )}
            >
              {featured && (
                <>
                  <Image src={flowers} alt="" fill placeholder="blur" sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-b from-surface/35 via-surface/55 to-surface/85" />
                </>
              )}
              <div className="relative">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl">{p.name}</h3>
                  {featured && <span className="rounded-pill bg-forest-700 px-3 py-1 text-xs font-extrabold text-white">Most popular</span>}
                </div>
                <p className={cx("mt-1 min-h-10 text-sm font-semibold", featured ? "text-ink-2" : "text-ink-3")}>
                  {p.tagline}{p.studentCap ? ` · up to ${p.studentCap.toLocaleString("en-IN")} students` : ""}
                </p>
                {custom ? (
                  <>
                    <p className="mt-6 font-display text-[2.6rem] font-semibold tracking-tight">Custom</p>
                    <p className="text-sm font-semibold text-ink-3">Quoted for your school or group</p>
                  </>
                ) : (
                  <>
                    <p className="mt-6 font-display text-[2.6rem] font-semibold tracking-tight">
                      {formatINR(Math.round(yearly / 12))}
                      <span className={cx("text-base font-semibold", "text-ink-3")}>/month</span>
                    </p>
                    <p className={cx("text-sm font-semibold", featured ? "text-ink-2" : "text-ink-3")}>{formatINR(yearly)} billed yearly + GST</p>
                  </>
                )}
                <CtaButton href={custom ? "/contact" : `${site.crmUrl}/admissions`} size="sm" variant={featured ? "primary" : "secondary"}
                  className="mt-6 w-full justify-between"
                >
                  {custom ? "Talk to us" : "Start free trial"}
                </CtaButton>
                <p className={cx("mt-7 text-xs font-extrabold tracking-wide uppercase", featured ? "text-forest-700" : "text-ink-3")}>{HIGHLIGHTS[p.id]?.lead}</p>
                <ul className="mt-3 grid gap-2.5">
                  {(HIGHLIGHTS[p.id]?.items ?? []).map((h) => (
                    <li key={h} className={cx("flex items-start gap-2 text-[0.93rem] font-semibold", featured ? "text-ink" : "text-ink-2")}>
                      <Icon icon={CheckmarkCircle02Icon} size={18} className={cx("mt-0.5 shrink-0", "text-forest-600")} /> {h}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="tile mt-4 flex flex-wrap items-center gap-x-8 gap-y-3 px-7 py-5">
        <p className="font-display text-lg font-semibold">On Seed and need more admissions?</p>
        <p className="text-sm font-semibold text-ink-3">
          Add the <span className="font-bold text-ink">{ADMISSION_BOOSTER.name}</span>: {ADMISSION_BOOSTER.months} months of Meta ads management for {formatINR(ADMISSION_BOOSTER.priceSeason)} per season.
        </p>
        <a href="/pricing#compare" className="text-sm font-bold text-forest-700 underline underline-offset-4 md:ml-auto">Compare all features</a>
      </Reveal>
    </section>
  );
}
