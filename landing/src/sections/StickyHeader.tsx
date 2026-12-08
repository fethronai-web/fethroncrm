"use client";

import { useEffect, useRef } from "react";
import { Navbar } from "./Navbar";

const START = 440; // px scrolled before the header starts to appear
const RANGE = 200; // px over which it grows from compact to full size

/**
 * Floating glass header driven by scroll position (not a show/hide toggle): grows from a compact
 * pill to full width as you scroll past the hero, and reverses on the way up, with no jumps.
 * Event-driven (no per-frame loop): one rAF-throttled scroll listener, and it only touches the DOM
 * when the value actually changes.
 */
export function StickyHeader() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let last = -1;
    let frame = 0;
    const apply = (y: number) => {
      const t = Math.min(1, Math.max(0, (y - START) / RANGE));
      const p = Math.round(t * t * (3 - 2 * t) * 1000) / 1000; // smoothstep
      if (p === last) return;
      last = p;
      el.style.setProperty("--p", String(p));
      const on = p > 0.6;
      el.style.pointerEvents = on ? "auto" : "none";
      el.setAttribute("aria-hidden", on ? "false" : "true");
    };
    // Lenis scrolls the real window, so native scroll events carry the smoothed position.
    const onNative = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => apply(window.scrollY));
    };
    apply(window.scrollY);
    window.addEventListener("scroll", onNative, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onNative);
    };
  }, []);

  return (
    <div ref={ref} className="pointer-events-none fixed inset-x-0 top-3 z-50 px-3" style={{ "--p": 0 } as React.CSSProperties} aria-hidden>
      <div
        className="mx-auto origin-top"
        style={{
          maxWidth: "calc(720px + var(--p) * 480px)",
          opacity: "var(--p)",
          transform: "translate3d(0, calc((1 - var(--p)) * -14px), 0) scale(calc(0.94 + var(--p) * 0.06))",
        }}
      >
        <Navbar variant="floating" />
      </div>
    </div>
  );
}
