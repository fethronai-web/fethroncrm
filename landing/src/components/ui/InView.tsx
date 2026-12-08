"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { cx } from "@/lib/cx";

/**
 * Plays CSS "in-view" animations once the block scrolls into view (also above the fold).
 * Adds `anim-ready` on mount (so without JS everything simply shows in its final state),
 * then `in-view` when ~35% visible. Animations live in components.css under .anim-*.
 */
export function InView({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.classList.add("anim-ready");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          el.classList.add("in-view");
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={cx(className)}>{children}</div>;
}
