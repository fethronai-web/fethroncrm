"use client";

import { ArrowDown01Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { type KeyboardEvent, useEffect, useId, useRef, useState } from "react";
import { cx } from "@/lib/cx";
import { Icon } from "./Icon";

interface SelectProps {
  name: string;
  label: string;
  options: readonly string[];
  placeholder?: string;
  defaultValue?: string;
  className?: string;
  /** Optional: react to a pick (filters). The hidden input still carries the value for forms. */
  onChange?: (value: string) => void;
  /** Slightly shorter field for dense forms (popups). */
  compact?: boolean;
}

/**
 * Styled replacement for <select>: a button + listbox (WAI-ARIA select-only combobox pattern).
 * Keyboard: ↑/↓, Home/End, Enter/Space to pick, Esc to close, type a letter to jump.
 * A hidden input carries the value, so it works with FormData like a native select.
 */
export function Select({ name, label, options, placeholder = "Select", defaultValue = "", className, onChange, compact = false }: SelectProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(defaultValue);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  // Long lists (cities) get a filter box; short ones keep the plain select feel.
  const searchable = options.length > 10;
  const q = query.trim().toLowerCase();
  const shown = q ? options.filter((o) => o.toLowerCase().includes(q)) : options;

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    if (searchable) searchRef.current?.focus({ preventScroll: true });
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open, searchable]);

  // Keep the highlighted option in view while moving with the keyboard.
  useEffect(() => {
    if (open) listRef.current?.querySelector<HTMLElement>(`[data-i="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const openList = () => { setQuery(""); setActive(Math.max(0, options.indexOf(value))); setOpen(true); };
  const close = (refocus = true) => { setOpen(false); if (refocus) buttonRef.current?.focus(); };
  const pick = (o: string | undefined) => {
    if (o === undefined) return;
    setValue(o);
    onChange?.(o);
    close();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    const last = shown.length - 1;
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        open ? setActive((a) => Math.min(last, a + 1)) : openList();
        break;
      case "ArrowUp":
        e.preventDefault();
        open ? setActive((a) => Math.max(0, a - 1)) : openList();
        break;
      case "Home":
        if (open && !searchable) { e.preventDefault(); setActive(0); }
        break;
      case "End":
        if (open && !searchable) { e.preventDefault(); setActive(last); }
        break;
      case "Enter":
        e.preventDefault();
        open ? pick(shown[active]) : openList();
        break;
      case " ":
        if (searchable && open) break; // typing a space in the filter
        e.preventDefault();
        open ? pick(shown[active]) : openList();
        break;
      case "Escape":
        if (open) { e.preventDefault(); close(); }
        break;
      case "Tab":
        setOpen(false);
        break;
      default:
        if (!searchable && e.key.length === 1) {
          const i = options.findIndex((o) => o.toLowerCase().startsWith(e.key.toLowerCase()));
          if (i >= 0) open ? setActive(i) : setValue(options[i] ?? "");
        }
    }
  };

  return (
    <div ref={rootRef} className={cx("relative grid gap-1.5", className)}>
      <span id={`${id}-label`} className="text-sm font-bold text-ink-2">{label}</span>
      <input type="hidden" name={name} value={value} />
      <button
        ref={buttonRef}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={`${id}-label`}
        aria-activedescendant={open && !searchable && shown[active] !== undefined ? `${id}-opt-${active}` : undefined}
        onClick={() => (open ? close(false) : openList())}
        onKeyDown={onKeyDown}
        className={cx(
          cx("flex w-full items-center justify-between gap-3 rounded-[14px] bg-cloud px-4 text-left font-semibold outline-none transition-shadow", compact ? "h-11" : "h-12"),
          open
            ? "shadow-[inset_0_0_0_2px_var(--color-forest-600)]"
            : "shadow-[inset_0_0_0_1px_var(--color-line)] focus-visible:shadow-[inset_0_0_0_2px_var(--color-forest-600)]",
        )}
      >
        <span className={cx("truncate", value ? "text-ink" : "text-ink-3")}>{value || placeholder}</span>
        <Icon icon={ArrowDown01Icon} size={18} className={cx("shrink-0 text-ink-3 transition-transform duration-200", open && "rotate-180")} />
      </button>

      {/* Rendered only while open: a hidden list would still add scroll height inside dialogs. */}
      {open && (
        <div className="select-list absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-[18px] bg-surface shadow-[0_0_0_1px_var(--color-line),0_24px_48px_-24px_rgb(27_51_24/0.45)]">
          {searchable && (
            <div className="p-1.5 pb-0">
              <input
                ref={searchRef}
                value={query}
                onChange={(e) => { setQuery(e.target.value); setActive(0); }}
                onKeyDown={onKeyDown}
                maxLength={40}
                placeholder="Type to search"
                aria-label={`Search ${label.toLowerCase()}`}
                aria-controls={`${id}-list`}
                aria-activedescendant={shown[active] !== undefined ? `${id}-opt-${active}` : undefined}
                className="h-10 w-full rounded-[12px] border-0 bg-cloud px-3 text-[0.95rem] font-semibold text-ink outline-none shadow-[inset_0_0_0_1px_var(--color-line)] focus:shadow-[inset_0_0_0_2px_var(--color-forest-600)]"
              />
            </div>
          )}
          <div ref={listRef} id={`${id}-list`} role="listbox" aria-labelledby={`${id}-label`} data-lenis-prevent className="scroll-slim grid max-h-64 gap-0.5 overflow-y-auto overscroll-contain p-1.5">
            {shown.length === 0 && <p className="px-3 py-2.5 text-sm font-semibold text-ink-3">No match for "{query.trim()}"</p>}
            {shown.map((o, i) => {
              const selected = o === value;
              return (
                // biome-ignore lint/a11y/useKeyWithClickEvents: keyboard is handled on the combobox / filter input (aria-activedescendant)
                <div
                  key={o}
                  tabIndex={-1}
                  id={`${id}-opt-${i}`}
                  data-i={i}
                  role="option"
                  aria-selected={selected}
                  onPointerEnter={() => setActive(i)}
                  onClick={() => pick(o)}
                  className={cx(
                    "flex shrink-0 cursor-pointer items-center justify-between gap-3 rounded-[12px] px-3 py-2.5 text-[0.95rem] font-semibold transition-colors",
                    i === active ? "bg-mist text-ink" : "text-ink-2",
                    selected && "text-forest-700",
                  )}
                >
                  {o}
                  {selected && <Icon icon={Tick02Icon} size={17} className="shrink-0 text-forest-700" />}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
