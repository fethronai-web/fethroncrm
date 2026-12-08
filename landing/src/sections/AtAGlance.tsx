import {
  Calendar03Icon, DashboardSquare01Icon, Facebook01Icon, LanguageSkillIcon, LaptopPhoneSyncIcon, RupeeIcon,
  SchoolIcon, ShieldUserIcon,
} from "@hugeicons/core-free-icons";
import { BrandMark } from "@/components/brand/BrandMark";
import { Icon, type IconData } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { cx } from "@/lib/cx";

/**
 * Answer-first block (AEO/GEO): a plain, quotable definition plus key facts in visible HTML.
 * Search snippets and AI assistants lift exactly this kind of content for questions like
 * "what is the best CRM for schools in India" or "how much does school software cost".
 */
const FACTS: Array<{ icon: IconData; k: string; v: string; tone: string; wide?: boolean }> = [
  { icon: DashboardSquare01Icon, tone: "bg-forest-700 text-white", k: "What it is", v: "Admissions CRM + school management software", wide: true },
  { icon: SchoolIcon, tone: "bg-sky-100 text-sky-700", k: "Built for", v: "Private schools in India: CBSE, ICSE, State boards", wide: true },
  { icon: RupeeIcon, tone: "bg-butter-100 text-butter-800", k: "Price", v: "From ₹19,999/year (≈ ₹1,667/month)" },
  { icon: Calendar03Icon, tone: "bg-lime-100 text-lime-800", k: "Free trial", v: "14 days, no card" },
  { icon: LaptopPhoneSyncIcon, tone: "bg-peach-100 text-peach-800", k: "Works on", v: "Any phone, tablet or laptop" },
  { icon: LanguageSkillIcon, tone: "bg-sky-100 text-sky-700", k: "Languages", v: "English and Hindi" },
  { icon: Facebook01Icon, tone: "bg-forest-50 text-forest-700", k: "Lead sources", v: "Facebook, Instagram, Google, website, WhatsApp" },
  { icon: ShieldUserIcon, tone: "bg-mist text-ink", k: "Data", v: "Stored in India, DPDP-ready consent" },
];

export function AtAGlance() {
  return (
    <section aria-labelledby="what-is" className="p-2.5 pb-24 md:p-3 md:pb-24">
      <div className="relative overflow-hidden rounded-[28px] bg-[linear-gradient(150deg,#eef1e6_0%,#e6ece2_45%,#e1eaee_100%)] md:rounded-[36px]">
        <div aria-hidden className="pointer-events-none absolute -top-40 -left-32 size-[520px] rounded-full bg-[radial-gradient(circle,rgb(255_255_255/0.7),transparent_65%)]" />

        <div className="relative container-x grid grid-cols-[minmax(0,1fr)] gap-12 py-16 md:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-pill bg-surface px-3 py-1.5 text-sm font-bold text-ink-2 shadow-[0_0_0_1px_var(--color-line)]">
              <BrandMark size={18} /> At a glance
            </span>
            <h2 id="what-is" className="mt-6 text-4xl md:text-5xl">What is Fethron CRM?</h2>
            <p className="mt-6 font-display text-[1.35rem] leading-snug font-medium text-ink md:text-[1.6rem]">
              Fethron CRM is an all-in-one <span className="text-forest-700">admissions CRM and school management web app</span> for Indian schools.
            </p>
            <p className="mt-5 text-[1.05rem] leading-relaxed font-semibold text-ink-3">
              It brings every admission enquiry from Facebook, Google and your website into one pipeline, replies to parents on WhatsApp,
              collects fees online with automatic reminders, and manages attendance, exams and report cards. It is made by Fethron for
              growing private schools that want more admissions and less paperwork, without enterprise pricing.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <dl className="grid grid-cols-2 gap-3">
              {FACTS.map((f) => (
                <div key={f.k} className={cx("rounded-[20px] bg-surface p-4 shadow-[0_0_0_1px_var(--color-line),0_14px_30px_-26px_rgb(27_51_24/0.5)] md:p-5", f.wide && "col-span-2")}>
                  <dt className="flex items-center gap-2.5 text-xs font-extrabold tracking-wide text-ink-3 uppercase">
                    <span className={cx("grid size-7 place-items-center rounded-lg", f.tone)}><Icon icon={f.icon} size={15} /></span>
                    {f.k}
                  </dt>
                  <dd className="mt-2.5 font-display text-[1.05rem] leading-snug font-semibold text-ink md:text-lg">{f.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
