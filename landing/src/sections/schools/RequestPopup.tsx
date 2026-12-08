"use client";

import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Icon } from "@/components/ui/Icon";
import type { School } from "@/content/schools";
import { useBooked } from "./leadStore";
import { ParentRequestForm } from "./ParentRequestForm";

/**
 * Opens every time a schools page loads (reloads included), a moment after it appears. Parents who
 * already sent a request see it framed as "another school or child".
 * The same form is always on the page, so closing loses nothing.
 */
export function RequestPopup({ school }: { school?: School }) {
  const booked = useBooked();
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const panel = useRef<HTMLDivElement>(null);

  const hydrated = booked !== undefined;
  useEffect(() => {
    if (!hydrated) return;
    const t = window.setTimeout(() => setOpen(true), 1500);
    return () => window.clearTimeout(t);
  }, [hydrated]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const back = document.activeElement as HTMLElement | null;
    window.setTimeout(() => panel.current?.querySelector<HTMLElement>("button, input")?.focus({ preventScroll: true }), 50);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeRef.current();
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); back?.focus?.({ preventScroll: true }); };
  }, [open]);

  function close() {
    setOpen(false);
  }
  const closeRef = useRef(close);
  closeRef.current = close;

  if (!open) return null;
  return createPortal(
    <div className="fixed inset-0 z-[70] grid items-end sm:place-items-center sm:p-6">
      <button type="button" aria-label="Close" tabIndex={-1} onClick={close} className="popup-backdrop absolute inset-0 bg-ink/40 backdrop-blur-[2px]" />
      <div ref={panel} role="dialog" aria-modal="true" aria-labelledby="parent-popup-title"
        className="popup-panel relative flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-[30px] bg-surface shadow-[0_40px_90px_-30px_rgb(27_51_24/0.5)] sm:max-w-xl sm:rounded-[30px]">
        <div className="flex items-start gap-3 bg-[linear-gradient(180deg,#dbe8ee_0%,#eef1e6_100%)] px-5 pt-5 pb-4 sm:px-6">
          <div className="min-w-0 flex-1">
            <p className={school ? "eyebrow" : "eyebrow hidden sm:inline-flex"}>{school ? school.name : "Free for parents"}</p>
            <h2 id="parent-popup-title" className={`text-xl leading-tight text-balance sm:mt-2.5 sm:text-2xl ${school ? "mt-2.5" : ""}`}>
              {school ? "Want a call from this school?" : booked && !sent ? "Looking for another school or another child?" : "Tell us what you need. Schools that fit will call you."}
            </h2>
          </div>
          <button type="button" onClick={close} aria-label="Close" className="grid size-10 shrink-0 place-items-center rounded-full bg-surface/80 text-ink-2 hover:bg-surface"><Icon icon={Cancel01Icon} size={18} /></button>
        </div>
        <div data-lenis-prevent className="scroll-slim overflow-y-auto overscroll-contain px-5 pt-4 pb-5 sm:px-6">
          <ParentRequestForm school={school} idPrefix="popup" onBooked={() => setSent(true)} />
          {sent && <button type="button" onClick={close} className="btn btn-secondary mt-2 w-full justify-center">Done</button>}
        </div>
      </div>
    </div>,
    document.body,
  );
}
