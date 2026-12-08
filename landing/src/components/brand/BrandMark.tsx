import { cx } from "@/lib/cx";

type Tone = "color" | "light";
const PALETTE: Record<Tone, { stem: string; bar: string; dot: string }> = {
  color: { stem: "#2E5428", bar: "#5A8A45", dot: "#B3C443" },
  light: { stem: "#FBFAF5", bar: "#D3DFC4", dot: "#C8D45E" },
};

const STEM = "M17.5 43.5V19c0-6.1 4.9-11 11-11h2";
const BAR = "M10.5 24.5H26";

interface BrandMarkProps {
  tone?: Tone;
  /** Turns the logo into a loader: stem draws, bar follows, dot pops. */
  animated?: boolean;
  size?: number;
  /** Provide when the mark stands alone as a link/icon. */
  title?: string;
  className?: string;
}

/**
 * Fethron CRM mark — "ribbon f".
 * One flowing stroke for the f; the crossbar passes *behind* the stem (masked gap → ribbon overlap);
 * the lime dot is the spark / the student. Works from 16px favicon to hero size.
 */
export function BrandMark({ tone = "color", animated = false, size = 32, title, className }: BrandMarkProps) {
  const c = PALETTE[tone];
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      className={cx("mark", animated && "is-animated", className)}
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
    >
      <defs>
        {/* Identical content in every instance, so a shared id is safe. */}
        <mask id="fethron-bar-gap" maskUnits="userSpaceOnUse" x="0" y="0" width="48" height="48">
          <rect width="48" height="48" fill="#fff" />
          <path d={STEM} fill="none" stroke="#000" strokeWidth="12.5" strokeLinecap="round" />
        </mask>
      </defs>
      <path className="m-bar" d={BAR} fill="none" stroke={c.bar} strokeWidth="8" strokeLinecap="round" mask="url(#fethron-bar-gap)" />
      <path className="m-stem" d={STEM} fill="none" stroke={c.stem} strokeWidth="8" strokeLinecap="round" />
      <circle className="m-dot" cx="39.5" cy="8" r="4.25" fill={c.dot} />
    </svg>
  );
}
