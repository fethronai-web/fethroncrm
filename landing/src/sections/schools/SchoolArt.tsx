import type { School } from "@/content/schools";
import { cx } from "@/lib/cx";

const PALETTE: Record<School["accent"], { sky: string; hill: string; wall: string; roof: string; trim: string }> = {
  forest: { sky: "#e6efd9", hill: "#c9dcae", wall: "#fbfaf5", roof: "#2e5428", trim: "#467a3b" },
  sky: { sky: "#dbe8ee", hill: "#bcd3dd", wall: "#fbfaf5", roof: "#2b5d73", trim: "#3f7f99" },
  peach: { sky: "#f8e6d8", hill: "#efcdb2", wall: "#fffaf4", roof: "#9a4a22", trim: "#c0683a" },
  butter: { sky: "#f5f1dc", hill: "#e6dca8", wall: "#fffdf3", roof: "#6b5a12", trim: "#a08a1c" },
};

/** Minimal school-building illustration for cards: hills, a gabled building, clock, door and flag. */
export function SchoolArt({ accent, className, label }: { accent: School["accent"]; className?: string; label?: string }) {
  const c = PALETTE[accent];
  return (
    <svg viewBox="0 0 320 150" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} className={cx("block aspect-[32/15] h-auto w-full", className)} preserveAspectRatio="xMidYMax slice">
      <rect width="320" height="150" fill={c.sky} />
      <circle cx="262" cy="34" r="14" fill="#fff" opacity="0.7" />
      <path d="M0 118 C 60 92, 120 96, 170 112 S 270 96, 320 108 V150 H0Z" fill={c.hill} />
      {/* flag */}
      <line x1="160" y1="18" x2="160" y2="44" stroke={c.roof} strokeWidth="2" strokeLinecap="round" />
      <path d="M161 19 h16 l-4 5 4 5 h-16z" fill={c.trim} />
      {/* wings */}
      <rect x="86" y="76" width="148" height="52" rx="4" fill={c.wall} stroke={c.roof} strokeOpacity="0.18" />
      <path d="M80 80 L160 44 L240 80 Z" fill={c.roof} />
      <path d="M118 80 L160 58 L202 80 Z" fill={c.trim} opacity="0.35" />
      {/* clock */}
      <circle cx="160" cy="68" r="7.5" fill={c.wall} />
      <path d="M160 63.5 V68 L163 70" stroke={c.roof} strokeWidth="1.6" fill="none" strokeLinecap="round" />
      {/* windows */}
      {[100, 122, 186, 208].map((x) => (
        <rect key={x} x={x} y="90" width="13" height="13" rx="2.5" fill={c.trim} opacity="0.55" />
      ))}
      {[100, 122, 186, 208].map((x) => (
        <rect key={`b${x}`} x={x} y="109" width="13" height="10" rx="2.5" fill={c.trim} opacity="0.35" />
      ))}
      {/* door */}
      <path d="M150 128 V104 a10 10 0 0 1 20 0 V128 Z" fill={c.roof} />
      <rect x="140" y="126" width="40" height="3" rx="1.5" fill={c.roof} opacity="0.4" />
      {/* trees */}
      <circle cx="54" cy="108" r="13" fill={c.trim} opacity="0.55" />
      <rect x="52.5" y="112" width="3" height="16" rx="1.5" fill={c.roof} opacity="0.6" />
      <circle cx="272" cy="112" r="10" fill={c.trim} opacity="0.45" />
      <rect x="270.5" y="114" width="3" height="14" rx="1.5" fill={c.roof} opacity="0.6" />
    </svg>
  );
}
