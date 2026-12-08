"use client";

import { useEffect } from "react";

/**
 * Scroll-spy for a `.tree` table of contents. Marks the section being read as `data-active` and every
 * section above it as `data-passed`, so the branches fill top-down while you scroll (hover still works).
 * One rAF-throttled native scroll listener (Lenis drives the real window scroll), DOM touched only on change.
 */
export function TocSpy({ listId, offset = 0.3 }: { listId: string; offset?: number }) {
  useEffect(() => {
    const list = document.getElementById(listId);
    if (!list) return;
    const items = Array.from(list.children) as HTMLElement[];
    const targets = items.map((li) => {
      const hash = li.querySelector("a")?.getAttribute("href") ?? "";
      return hash.startsWith("#") ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    });
    list.setAttribute("data-spy", "");

    let current = -2;
    let frame = 0;
    const update = () => {
      const line = window.innerHeight * offset;
      let idx = -1;
      targets.forEach((t, i) => {
        if (t && t.getBoundingClientRect().top <= line) idx = i;
      });
      if (idx === current) return;
      current = idx;
      items.forEach((li, i) => {
        li.toggleAttribute("data-passed", i < idx);
        if (i === idx) li.setAttribute("data-active", "true");
        else li.removeAttribute("data-active");
        const a = li.querySelector("a");
        if (i === idx) a?.setAttribute("aria-current", "location");
        else a?.removeAttribute("aria-current");
      });
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      list.removeAttribute("data-spy");
    };
  }, [listId, offset]);

  return null;
}
