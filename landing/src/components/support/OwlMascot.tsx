import { cx } from "@/lib/cx";

/**
 * Hoot, the support mascot. Pure SVG; every state is CSS-only (transform/opacity) via `data-mood`:
 * idle = blinks · attentive = breathes, looks at the panel · thinking = tilts, looks up · happy = hop + wing flap · still = no motion.
 */
export type OwlMood = "idle" | "attentive" | "thinking" | "happy" | "still";

export function OwlMascot({ size = 44, mood = "idle", className }: { size?: number; mood?: OwlMood; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} data-mood={mood} className={cx("owl", className)} aria-hidden focusable="false">
      <g className="owl-figure">
        {/* ear tufts */}
        <path d="M15 17 L13 5 L24 12 Z" fill="#6e5236" />
        <path d="M49 17 L51 5 L40 12 Z" fill="#6e5236" />
        {/* body */}
        <path d="M32 8c14 0 22 10 22 24 0 15-9 26-22 26S10 47 10 32C10 18 18 8 32 8Z" fill="#8a6847" />
        {/* wings */}
        <path className="owl-wing-l" d="M11 33c-3 7-1 15 5 18 1-6 1-12-1-17-1-2-3-2-4-1Z" fill="#6e5236" />
        <path className="owl-wing-r" d="M53 33c3 7 1 15-5 18-1-6-1-12 1-17 1-2 3-2 4-1Z" fill="#6e5236" />
        {/* belly */}
        <path d="M32 34c8 0 13 6 13 13 0 6-6 10-13 10s-13-4-13-10c0-7 5-13 13-13Z" fill="#f1e4c8" />
        <path d="M27 42q2.5 2 5 0 2.5 2 5 0M29.5 48q2.5 2 5 0" fill="none" stroke="#d8c49d" strokeWidth="1.4" strokeLinecap="round" />
        {/* face discs */}
        <circle cx="23" cy="26" r="9.5" fill="#fbf4e4" />
        <circle cx="41" cy="26" r="9.5" fill="#fbf4e4" />
        {/* eyes: the outer group blinks, the inner group looks around */}
        <g className="owl-eyes">
          <g className="owl-pupils">
            <circle cx="23.5" cy="26.5" r="4.6" fill="#1f2a1b" />
            <circle cx="40.5" cy="26.5" r="4.6" fill="#1f2a1b" />
            <circle cx="25" cy="25" r="1.5" fill="#fff" />
            <circle cx="42" cy="25" r="1.5" fill="#fff" />
          </g>
        </g>
        {/* cheeks */}
        <ellipse className="owl-cheek" cx="16.5" cy="32.5" rx="2.6" ry="1.6" fill="#f0a58a" opacity="0.75" />
        <ellipse className="owl-cheek" cx="47.5" cy="32.5" rx="2.6" ry="1.6" fill="#f0a58a" opacity="0.75" />
        {/* beak */}
        <path d="M29.5 31h5l-2.5 4.2Z" fill="#e9a23b" />
      </g>
      {/* feet stay planted */}
      <path d="M26 57.5v2.5M28 57.5v2.5M36 57.5v2.5M38 57.5v2.5" stroke="#e9a23b" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
