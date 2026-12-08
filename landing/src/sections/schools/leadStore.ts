"use client";

import { useSyncExternalStore } from "react";

/**
 * Remembers on this device that the parent already sent a request (the page shows "request sent")
 * Only the class and city are kept, never name or phone.
 */
const BOOKED = "fethron:parent-request";
export interface Booked { at: string; className: string; city: string; matched: number }

const listeners = new Set<() => void>();
const emit = () => { for (const l of listeners) l(); };
let cache: { raw: string | null; value: Booked | null } = { raw: null, value: null };

function read(): Booked | null {
  const raw = localStorage.getItem(BOOKED);
  if (raw !== cache.raw) {
    let value: Booked | null = null;
    try { value = raw ? (JSON.parse(raw) as Booked) : null; } catch { value = null; }
    cache = { raw, value };
  }
  return cache.value;
}
function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => (e.key === BOOKED ? cb() : undefined);
  window.addEventListener("storage", onStorage);
  return () => { listeners.delete(cb); window.removeEventListener("storage", onStorage); };
}

/** undefined until hydrated, then the saved request or null. */
export const useBooked = () => useSyncExternalStore(subscribe, read, () => undefined);

export const leadStore = {
  book(b: Booked) { localStorage.setItem(BOOKED, JSON.stringify(b)); emit(); },
  reset() { localStorage.removeItem(BOOKED); emit(); },
};
