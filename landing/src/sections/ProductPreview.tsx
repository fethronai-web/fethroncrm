import {
  Add01Icon, Calendar03Icon, Call02Icon, DashboardSquare01Icon, Facebook01Icon, Globe02Icon, GoogleIcon,
  Notification01Icon, RupeeIcon, Search01Icon, Settings02Icon, UserMultiple02Icon, WhatsappIcon,
} from "@hugeicons/core-free-icons";
import Image from "next/image";
import { BrandMark } from "@/components/brand/BrandMark";
import { Icon, type IconData } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";

type SourceKey = "facebook" | "website" | "whatsapp" | "google";
const SOURCES: Record<SourceKey, { icon: IconData; label: string; tile: string }> = {
  facebook: { icon: Facebook01Icon, label: "Facebook ad", tile: "bg-[#1877F2] text-white" },
  google: { icon: GoogleIcon, label: "Google ad", tile: "bg-white text-[#EA4335] ring-1 ring-line" },
  website: { icon: Globe02Icon, label: "Website", tile: "bg-forest-700 text-white" },
  whatsapp: { icon: WhatsappIcon, label: "WhatsApp", tile: "bg-[#25D366] text-white" },
};

const STAGES = ["New", "Contacted", "Visit", "Offered", "Admitted"];

const LEADS: Array<{ parent: string; child: string; photo: string; source: SourceKey; stage: number; chip: string; owner: string; time: string }> = [
  { parent: "Sunita Verma", child: "Riya · Class 3", photo: "/avatars/parent-1.jpg", source: "facebook", stage: 0, chip: "bg-lime-100 text-lime-800", owner: "/avatars/admin.jpg", time: "2m" },
  { parent: "Manoj Yadav", child: "Kabir · Class 8", photo: "/avatars/parent-2.jpg", source: "website", stage: 2, chip: "bg-sky-100 text-sky-700", owner: "/avatars/parent-3.jpg", time: "18m" },
  { parent: "Pooja Singh", child: "Ananya · UKG", photo: "/avatars/parent-3.jpg", source: "whatsapp", stage: 4, chip: "bg-forest-50 text-forest-700", owner: "/avatars/admin.jpg", time: "1h" },
  { parent: "Rajesh Thakur", child: "Rudra · Class 6", photo: "/avatars/parent-4.jpg", source: "google", stage: 1, chip: "bg-butter-100 text-butter-800", owner: "/avatars/parent-3.jpg", time: "3h" },
];

const STATS = [
  { label: "Enquiries", value: "142", delta: "+18%", icon: UserMultiple02Icon, tile: "bg-forest-700 text-white", area: "M0 30 L10 26 L20 27 L30 19 L40 21 L50 12 L60 14 L70 5 L70 36 L0 36Z", line: "M0 30 L10 26 L20 27 L30 19 L40 21 L50 12 L60 14 L70 5" },
  { label: "Visits booked", value: "38", delta: "+9%", icon: Calendar03Icon, tile: "bg-sky-700 text-white", area: "M0 28 L10 29 L20 22 L30 24 L40 17 L50 19 L60 11 L70 12 L70 36 L0 36Z", line: "M0 28 L10 29 L20 22 L30 24 L40 17 L50 19 L60 11 L70 12" },
  { label: "Fees collected", value: "₹4.2L", delta: "+24%", icon: RupeeIcon, tile: "bg-butter-400 text-forest-900", area: "M0 31 L10 28 L20 29 L30 21 L40 16 L50 18 L60 8 L70 6 L70 36 L0 36Z", line: "M0 31 L10 28 L20 29 L30 21 L40 16 L50 18 L60 8 L70 6" },
];

const FOLLOW_UPS = [
  { time: "10:30", title: "Campus visit", who: "Manoj Yadav", icon: Calendar03Icon, tone: "bg-sky-100 text-sky-700" },
  { time: "12:00", title: "Call back", who: "Rajesh Thakur", icon: Call02Icon, tone: "bg-butter-100 text-butter-800" },
  { time: "16:15", title: "Send fee details", who: "Pooja Singh", icon: WhatsappIcon, tone: "bg-forest-50 text-forest-700" },
];

/** A static, lightweight replica of the CRM (pure HTML/CSS: sharp on every screen, no screenshot to maintain). */
export function ProductPreview() {
  return (
    <div className="mx-auto flex w-full max-w-6xl overflow-hidden rounded-[22px] bg-surface text-left shadow-[0_40px_80px_-40px_rgb(27_51_24/0.55),0_0_0_1px_var(--color-line)]" aria-hidden>
      {/* Rail */}
      <div className="hidden w-16 shrink-0 flex-col items-center gap-2 border-r border-line bg-cloud/60 py-4 sm:flex">
        <BrandMark size={26} />
        <div className="mt-3 grid gap-1.5">
          {[DashboardSquare01Icon, UserMultiple02Icon, Calendar03Icon, RupeeIcon, WhatsappIcon].map((ic, i) => (
            <span key={i} className={cx("relative grid size-10 place-items-center rounded-xl", i === 1 ? "bg-forest-700 text-white shadow-[0_8px_16px_-8px_rgb(46_84_40/0.8)]" : "text-ink-3")}>
              <Icon icon={ic} size={19} />
              {i === 4 && <span className="absolute -top-0.5 -right-0.5 grid size-4 place-items-center rounded-full bg-berry-500 text-[0.55rem] font-extrabold text-white">3</span>}
            </span>
          ))}
        </div>
        <span className="mt-auto grid size-10 place-items-center text-ink-3"><Icon icon={Settings02Icon} size={19} /></span>
      </div>

      <div className="min-w-0 flex-1">
        {/* Header */}
        <div className="flex items-center gap-2 border-b border-line px-4 py-3 sm:gap-3 sm:px-5 sm:py-3.5">
          <div>
            <p className="font-display text-[1.05rem] font-semibold leading-tight">Admissions</p>
            <p className="text-xs font-semibold text-ink-3">Season 2027–28<span className="hidden sm:inline"> · Sunrise Public School</span></p>
          </div>
          <div className="ml-auto hidden h-9 w-52 items-center gap-2 rounded-xl bg-cloud px-3 text-xs font-semibold text-ink-3 shadow-[inset_0_0_0_1px_var(--color-line)] lg:flex">
            <Icon icon={Search01Icon} size={15} /> Search enquiries
          </div>
          <span className="relative ml-auto grid size-9 place-items-center rounded-xl text-ink-2 shadow-[inset_0_0_0_1px_var(--color-line)] lg:ml-0">
            <Icon icon={Notification01Icon} size={17} />
            <span className="absolute top-2 right-2 size-1.5 rounded-full bg-berry-500" />
          </span>
          <span className="hidden items-center gap-1.5 rounded-xl bg-forest-700 px-3 py-2 text-xs font-bold text-white sm:flex">
            <Icon icon={Add01Icon} size={14} strokeWidth={2.4} /> Add enquiry
          </span>
          <Image src="/avatars/admin.jpg" alt="" width={36} height={36} className="size-9 rounded-xl object-cover" />
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-5 p-3 sm:p-5 lg:grid-cols-[minmax(0,1fr)_240px]">
          <div className="min-w-0">
            {/* Stats */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {STATS.map((s, i) => (
                <div key={s.label} className="relative min-w-0 overflow-hidden rounded-2xl bg-surface p-2.5 shadow-[inset_0_0_0_1px_var(--color-line)] sm:p-4">
                  <div className="flex items-center gap-2">
                    <span className={cx("hidden size-7 shrink-0 place-items-center rounded-lg sm:grid", s.tile)}><Icon icon={s.icon} size={15} /></span>
                    <p className="truncate text-[0.65rem] font-bold text-ink-3 sm:text-xs">{s.label}</p>
                  </div>
                  <div className="mt-3 flex items-end justify-between gap-2">
                    <div>
                      <p className="font-display text-[1.2rem] font-semibold leading-none tracking-tight sm:text-[1.7rem]">{s.value}</p>
                      <p className="mt-1.5 text-xs font-bold text-forest-600">{s.delta} <span className="font-semibold text-ink-3">this week</span></p>
                    </div>
                    <svg viewBox="0 0 70 36" className="hidden h-10 w-20 sm:block" aria-hidden>
                      <defs>
                        <linearGradient id={`pp-area-${i}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0" stopColor="var(--color-forest-600)" stopOpacity="0.28" />
                          <stop offset="1" stopColor="var(--color-forest-600)" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path d={s.area} fill={`url(#pp-area-${i})`} />
                      <path d={s.line} fill="none" stroke="var(--color-forest-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div className="mt-5 flex gap-1.5 overflow-hidden">
              {[["All", 142], ["New", 12], ["Follow-ups", 8], ["Visits", 5]].map(([t, n], i) => (
                <span key={t} className={cx("flex items-center gap-1.5 rounded-pill px-3 py-1.5 text-xs font-bold whitespace-nowrap", i === 0 ? "bg-ink text-white" : "text-ink-2 shadow-[inset_0_0_0_1px_var(--color-line)]")}>
                  {t} <span className={cx("rounded-pill px-1.5 text-[0.65rem]", i === 0 ? "bg-white/20" : "bg-mist")}>{n}</span>
                </span>
              ))}
            </div>

            {/* Leads */}
            <div className="mt-3 overflow-hidden rounded-2xl shadow-[inset_0_0_0_1px_var(--color-line)]">
              {LEADS.map((l) => {
                const src = SOURCES[l.source];
                return (
                  <div key={l.parent} className="grid grid-cols-[1fr_auto] items-center gap-3 border-b border-line px-4 py-3 last:border-b-0 sm:grid-cols-[1.4fr_1fr_1.2fr_auto]">
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="relative shrink-0">
                        <Image src={l.photo} alt="" width={38} height={38} className="size-[38px] rounded-full object-cover" />
                        <span className={cx("absolute -right-1 -bottom-1 grid size-[18px] place-items-center rounded-full ring-2 ring-surface", src.tile)}>
                          <Icon icon={src.icon} size={10} strokeWidth={2.2} />
                        </span>
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-bold">{l.parent}</span>
                        <span className="block truncate text-xs font-semibold text-ink-3">{l.child}</span>
                      </span>
                    </span>
                    <span className="hidden items-center gap-2 text-xs font-semibold text-ink-2 sm:flex">
                      <span className={cx("grid size-6 place-items-center rounded-md", src.tile)}><Icon icon={src.icon} size={13} strokeWidth={2} /></span>
                      {src.label}
                    </span>
                    {/* Pipeline progress */}
                    <span className="hidden min-w-0 sm:block">
                      <span className="flex gap-1">
                        {STAGES.map((st, i) => (
                          <span key={st} className={cx("h-1.5 flex-1 rounded-pill", i <= l.stage ? "bg-forest-600" : "bg-mist")} />
                        ))}
                      </span>
                      <span className={cx("mt-1.5 inline-block rounded-md px-1.5 py-0.5 text-[0.68rem] font-extrabold", l.chip)}>{STAGES[l.stage]}</span>
                    </span>
                    <span className="flex items-center gap-2">
                      <Image src={l.owner} alt="" width={22} height={22} className="hidden size-[22px] rounded-full object-cover ring-2 ring-surface sm:block" />
                      <span className="w-7 text-right text-xs font-semibold text-ink-3">{l.time}</span>
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Today's follow-ups */}
          <div className="hidden rounded-2xl bg-cloud p-4 shadow-[inset_0_0_0_1px_var(--color-line)] lg:block">
            <p className="font-display text-sm font-semibold">Today's follow-ups</p>
            <p className="text-xs font-semibold text-ink-3">3 tasks · Priya M.</p>
            <ol className="relative mt-4 grid gap-4 before:absolute before:top-2 before:bottom-2 before:left-[15px] before:w-px before:bg-line">
              {FOLLOW_UPS.map((f) => (
                <li key={f.time} className="relative flex gap-3">
                  <span className={cx("relative grid size-8 shrink-0 place-items-center rounded-lg", f.tone)}><Icon icon={f.icon} size={15} /></span>
                  <span className="min-w-0">
                    <span className="block text-xs font-bold">{f.title}</span>
                    <span className="block truncate text-[0.7rem] font-semibold text-ink-3">{f.who} · {f.time}</span>
                  </span>
                </li>
              ))}
            </ol>
            <div className="mt-5 rounded-xl bg-forest-700 p-3 text-white">
              <p className="text-[0.7rem] font-semibold text-white/75">Conversion this season</p>
              <p className="mt-0.5 font-display text-xl font-semibold">18.4%</p>
              <span className="mt-2 block h-1.5 overflow-hidden rounded-pill bg-white/20"><span className="block h-full w-[18.4%] rounded-pill bg-lime-300" /></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
