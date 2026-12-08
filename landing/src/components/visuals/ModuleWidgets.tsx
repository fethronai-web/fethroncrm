import { CheckmarkCircle02Icon, WhatsappIcon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/Icon";

/* Small animated product widgets shown over photos (home features, feature pages). */
export function Bars() {
  const h = [38, 52, 44, 70, 58, 92, 66];
  return (
    <div className="float-card w-60 p-4">
      <p className="text-xs font-bold text-ink-3">Enquiries this week</p>
      <p className="font-display text-2xl font-semibold"><span className="anim-count" style={{ "--to": 142 } as React.CSSProperties} /></p>
      <div className="mt-3 flex h-20 items-end gap-2">
        {h.map((v, i) => <span key={i} className={`anim-bar flex-1 rounded-md ${i === 5 ? "bg-forest-700" : "bg-forest-100"}`} style={{ height: `${v}%`, "--i": i } as React.CSSProperties} />)}
      </div>
    </div>
  );
}

export function FeeRing() {
  return (
    <div className="float-card flex w-60 items-center gap-4 p-4">
      <svg viewBox="0 0 36 36" className="size-16 -rotate-90" aria-hidden>
        <circle cx="18" cy="18" r="15" fill="none" stroke="var(--color-forest-100)" strokeWidth="5" />
        <circle className="anim-ring" cx="18" cy="18" r="15" fill="none" stroke="var(--color-forest-700)" strokeWidth="5" strokeLinecap="round" strokeDasharray="94.2" strokeDashoffset="17" style={{ "--to": 17 } as React.CSSProperties} />
      </svg>
      <div>
        <p className="font-display text-2xl font-semibold"><span className="anim-count" style={{ "--to": 82 } as React.CSSProperties} />%</p>
        <p className="text-xs font-bold text-ink-3">fees collected on time</p>
      </div>
    </div>
  );
}

export function LeadPing() {
  return (
    <div className="anim-lead float-card grid w-64 gap-2 p-4">
      <div className="flex items-center gap-3">
        <span className="anim-pulse grid size-9 place-items-center rounded-xl bg-sky-100 text-sky-700"><Icon icon={WhatsappIcon} size={18} /></span>
        <div>
          <p className="font-display text-sm font-semibold">New lead · Facebook</p>
          <p className="text-xs font-semibold text-ink-3">Riya Verma · Class 3</p>
        </div>
      </div>
      <p className="anim-reply flex items-center gap-1.5 rounded-xl bg-lime-100 px-3 py-2 text-xs font-bold text-lime-800">
        <Icon icon={CheckmarkCircle02Icon} size={15} /> WhatsApp reply sent in 42 sec
      </p>
    </div>
  );
}

export function Attendance() {
  return (
    <div className="float-card w-60 p-4">
      <p className="text-xs font-bold text-ink-3">Attendance today</p>
      <p className="font-display text-2xl font-semibold"><span className="anim-count" style={{ "--to": 96 } as React.CSSProperties} />%</p>
      <div className="mt-3 grid grid-cols-7 gap-1.5">
        {Array.from({ length: 21 }, (_, i) => (
          <span key={i} className={`anim-cell aspect-square rounded-md ${i === 4 || i === 13 ? "bg-berry-100" : "bg-forest-100"}`} style={{ "--i": i } as React.CSSProperties} />
        ))}
      </div>
    </div>
  );
}


function WhatsAppChat() {
  return (
    <div className="float-card grid w-64 gap-2 p-3">
      <div className="flex items-center gap-2 border-b border-line pb-2">
        <span className="grid size-7 place-items-center rounded-full bg-[#25D366] text-white"><Icon icon={WhatsappIcon} size={14} /></span>
        <p className="text-xs font-bold">Sunrise Public School</p>
      </div>
      <p className="anim-up w-fit max-w-[90%] rounded-xl rounded-tl-sm bg-[#e7f3dd] px-3 py-2 text-[0.72rem] font-semibold" style={{ "--i": 1 } as React.CSSProperties}>
        <span lang="hi">नमस्ते!</span> Riya's fee of ₹2,500 is due on 10 Jan. Pay in one tap ↓
      </p>
      <p className="anim-up w-fit rounded-lg bg-forest-700 px-3 py-1.5 text-[0.7rem] font-bold text-white" style={{ "--i": 3 } as React.CSSProperties}>Pay with UPI</p>
      <p className="anim-up ml-auto w-fit rounded-xl rounded-tr-sm bg-surface px-3 py-2 text-[0.72rem] font-semibold shadow-[inset_0_0_0_1px_var(--color-line)]" style={{ "--i": 5 } as React.CSSProperties}>Paid, thank you 🙏</p>
    </div>
  );
}

function WebsiteMini() {
  return (
    <div className="float-card w-64 overflow-hidden">
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
        <span className="size-2 rounded-full bg-berry-500/60" /><span className="size-2 rounded-full bg-butter-400" /><span className="size-2 rounded-full bg-forest-500/70" />
        <span className="ml-2 truncate rounded-md bg-cloud px-2 py-0.5 text-[0.62rem] font-semibold text-ink-3">sunrisepublicschool.in</span>
      </div>
      <div className="p-3">
        <p className="font-display text-sm font-semibold">Admissions open 2027–28</p>
        <div className="mt-2 grid gap-1.5">
          <span className="anim-up h-7 rounded-md bg-cloud shadow-[inset_0_0_0_1px_var(--color-line)]" style={{ "--i": 1 } as React.CSSProperties} />
          <span className="anim-up h-7 rounded-md bg-cloud shadow-[inset_0_0_0_1px_var(--color-line)]" style={{ "--i": 2 } as React.CSSProperties} />
          <span className="anim-up flex h-7 items-center justify-center rounded-md bg-forest-700 text-[0.68rem] font-bold text-white" style={{ "--i": 3 } as React.CSSProperties}>Enquire now</span>
        </div>
      </div>
    </div>
  );
}

const BY_SLUG: Record<string, () => React.JSX.Element> = {
  "admissions-crm": Bars,
  "lead-capture": LeadPing,
  whatsapp: WhatsAppChat,
  fees: FeeRing,
  academics: Attendance,
  website: WebsiteMini,
};

/** The animated UI widget for a feature module (wrap in <InView> to play the animation). */
export function ModuleWidget({ slug }: { slug: string }) {
  const W = BY_SLUG[slug] ?? Bars;
  return <W />;
}
