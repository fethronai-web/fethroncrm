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
}

/**
 * Styled replacement for <select>: a button + listbox (WAI-ARIA select-only combobox pattern).
 * Keyboard: ↑/↓, Home/End, Enter/Space to pick, Esc to close, type a letter to jump.
 * A hidden input carries the value, so it works with FormData like a native select.
 */
export function Select({ name, label, options, placeholder = "Select", defaultValue = "", className }: SelectProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(defaultValue);
  const [active, setActive] = useState(Math.max(0, options.indexOf(defaultValue)));
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const openAt = (i: number) => { setActive(i); setOpen(true); };
  const pick = (i: number) => {
    setValue(options[i] ?? "");
    setOpen(false);
    buttonRef.current?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = options.length - 1;
    const current = Math.max(0, options.indexOf(value));
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        open ? setActive((a) => Math.min(last, a + 1)) : openAt(current);
        break;
      case "ArrowUp":
        e.preventDefault();
        open ? setActive((a) => Math.max(0, a - 1)) : openAt(current);
        break;
      case "Home":
        if (open) { e.preventDefault(); setActive(0); }
        break;
      case "End":
        if (open) { e.preventDefault(); setActive(last); }
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        open ? pick(active) : openAt(current);
        break;
      case "Escape":
        if (open) { e.preventDefault(); setOpen(false); }
        break;
      case "Tab":
        setOpen(false);
        break;
      default:
        if (e.key.length === 1) {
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
        aria-activedescendant={open ? `${id}-opt-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : openAt(Math.max(0, options.indexOf(value))))}
        onKeyDown={onKeyDown}
        className={cx(
          "flex h-12 w-full items-center justify-between gap-3 rounded-[14px] bg-cloud px-4 text-left font-semibold outline-none transition-shadow",
          open
            ? "shadow-[inset_0_0_0_2px_var(--color-forest-600)]"
            : "shadow-[inset_0_0_0_1px_var(--color-line)] focus-visible:shadow-[inset_0_0_0_2px_var(--color-forest-600)]",
        )}
      >
        <span className={cx("truncate", value ? "text-ink" : "text-ink-3")}>{value || placeholder}</span>
        <Icon icon={ArrowDown01Icon} size={18} className={cx("shrink-0 text-ink-3 transition-transform duration-200", open && "rotate-180")} />
      </button>

      <div
        id={`${id}-list`}
        role="listbox"
        aria-labelledby={`${id}-label`}
        data-open={open}
        className="select-list absolute inset-x-0 top-full z-30 mt-2 grid gap-0.5 rounded-[18px] bg-surface p-1.5 shadow-[0_0_0_1px_var(--color-line),0_24px_48px_-24px_rgb(27_51_24/0.45)]"
      >
        {options.map((o, i) => {
          const selected = o === value;
          return (
            // biome-ignore lint/a11y/useKeyWithClickEvents: keyboard is handled on the combobox button (aria-activedescendant)
            <div
              key={o}
              tabIndex={-1}
              id={`${id}-opt-${i}`}
              role="option"
              aria-selected={selected}
              onPointerEnter={() => setActive(i)}
              onClick={() => pick(i)}
              className={cx(
                "flex cursor-pointer items-center justify-between gap-3 rounded-[12px] px-3 py-2.5 text-[0.95rem] font-semibold transition-colors",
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
  );
}
