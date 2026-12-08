"use client";

import {
  ArrowLeft01Icon, ArrowRight01Icon, ArrowUp02Icon, Calendar03Icon, Cancel01Icon, RupeeIcon,
  ShieldUserIcon, Upload04Icon, WhatsappIcon,
} from "@hugeicons/core-free-icons";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { Icon, type IconData } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import { site } from "@/lib/site";
import { answer, type BotAction } from "./answers";
import { OwlMascot, type OwlMood } from "./OwlMascot";

interface Message { id: number; from: "bot" | "user"; text: string; actions?: BotAction[] }

const TOPICS: Array<{ icon: IconData; label: string; ask: string }> = [
  { icon: Calendar03Icon, label: "How the free trial works", ask: "How does the free trial work?" },
  { icon: RupeeIcon, label: "Plans and pricing", ask: "What does it cost?" },
  { icon: Upload04Icon, label: "Setup and data import", ask: "How long does setup take?" },
  { icon: ShieldUserIcon, label: "Your data and privacy", ask: "Who owns the data?" },
];

const GREETING = "Hi, I'm Hoot. Ask me anything about Fethron CRM and I'll find the answer.";

/** Floating support widget: owl launcher (bottom right) + panel with a home view and a chat view. AI bot plugs into `answer()` later. */
export function SupportBot() {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<"home" | "chat">("home");
  const [hint, setHint] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [typing, setTyping] = useState(false);
  const [happy, setHappy] = useState(false);
  const [draft, setDraft] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const chatInputRef = useRef<HTMLInputElement>(null);
  const nextId = useRef(1);

  // One friendly nudge per session.
  useEffect(() => {
    if (sessionStorage.getItem("fethron:hoot-hint")) return;
    const show = setTimeout(() => setHint(true), 4000);
    const hide = setTimeout(() => setHint(false), 11000);
    sessionStorage.setItem("fethron:hoot-hint", "1");
    return () => { clearTimeout(show); clearTimeout(hide); };
  }, []);

  useEffect(() => {
    if (!open) return;
    setHint(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: messages/typing are the triggers to scroll to the newest message
  useEffect(() => {
    if (view !== "chat") return;
    const el = listRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, typing, view]);

  useEffect(() => {
    if (open && view === "chat") {
      const t = setTimeout(() => chatInputRef.current?.focus({ preventScroll: true }), 150);
      return () => clearTimeout(t);
    }
  }, [open, view]);

  const ask = (text: string) => {
    const q = text.trim();
    if (!q || typing) return;
    setView("chat");
    setMessages((m) => [
      ...(m.length ? m : [{ id: nextId.current++, from: "bot" as const, text: GREETING }]),
      { id: nextId.current++, from: "user", text: q },
    ]);
    setDraft("");
    setTyping(true);
    setTimeout(() => {
      setMessages((m) => [...m, { id: nextId.current++, from: "bot", ...answer(q) }]);
      setTyping(false);
      setHappy(true);
      setTimeout(() => setHappy(false), 700);
    }, 900);
  };

  const onSubmit = (e: FormEvent) => { e.preventDefault(); ask(draft); };
  const mood: OwlMood = !open ? "idle" : typing ? "thinking" : happy ? "happy" : "attentive";

  const closeBtn = (
    <button type="button" onClick={() => setOpen(false)} aria-label="Close support" className="grid size-9 cursor-pointer place-items-center rounded-full text-ink-3 transition-colors hover:bg-ink/5 hover:text-ink">
      <Icon icon={Cancel01Icon} size={18} />
    </button>
  );

  return (
    <>
      <div
        role="dialog"
        aria-label="Fethron support"
        aria-hidden={!open}
        inert={!open}
        data-open={open}
        className="support-panel fixed inset-x-2 bottom-2 z-[60] flex h-[min(80dvh,600px)] flex-col overflow-hidden rounded-[30px] bg-[#f6f4ec] shadow-[0_0_0_1px_var(--color-line),0_40px_90px_-30px_rgb(27_51_24/0.45)] sm:inset-x-auto sm:right-[100px] sm:bottom-5 sm:w-[384px]"
      >
        {view === "home" ? (
          <div data-lenis-prevent className="scroll-slim flex-1 overflow-y-auto overscroll-contain">
            {/* Welcome */}
            <div className="bg-[linear-gradient(180deg,#d6e5ec_0%,#e9eee4_70%,#f6f4ec_100%)] px-6 pt-3 pb-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold tracking-wide text-ink-3 uppercase">Fethron support</span>
                {closeBtn}
              </div>
              <OwlMascot size={54} mood={open && view === "home" ? "attentive" : "still"} className="mt-1" />
              <h2 className="mt-2 text-[1.6rem] leading-tight">How can we help?</h2>
              <p className="mt-1.5 text-[0.95rem] font-semibold text-ink-3">Ask Hoot about admissions, fees, setup or plans.</p>
            </div>

            <div className="grid gap-3 px-4 pb-5">
              {/* Ask */}
              <form onSubmit={onSubmit} className="relative">
                <input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Ask a question…"
                  aria-label="Ask a question"
                  maxLength={300}
                  className="h-[52px] w-full rounded-[18px] bg-surface pr-14 pl-4 text-[0.95rem] font-semibold text-ink shadow-[0_0_0_1px_var(--color-line),0_10px_24px_-20px_rgb(27_51_24/0.5)] outline-none placeholder:text-ink-3 focus-visible:shadow-[0_0_0_2px_var(--color-forest-600)]"
                />
                <button type="submit" disabled={!draft.trim()} aria-label="Send" className="absolute top-1.5 right-1.5 grid size-10 cursor-pointer place-items-center rounded-[14px] bg-forest-700 text-white transition-opacity disabled:cursor-default disabled:opacity-35">
                  <Icon icon={ArrowUp02Icon} size={18} />
                </button>
              </form>

              {/* Topics */}
              <div className="overflow-hidden rounded-[20px] bg-surface shadow-[0_0_0_1px_var(--color-line)]">
                <p className="px-4 pt-3 pb-0.5 text-xs font-extrabold tracking-wide text-ink-3 uppercase">Popular topics</p>
                <ul>
                  {TOPICS.map((t) => (
                    <li key={t.label}>
                      <button type="button" onClick={() => ask(t.ask)} className="flex w-full cursor-pointer items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-mist">
                        <span className="grid size-9 shrink-0 place-items-center rounded-[12px] bg-mist text-forest-700"><Icon icon={t.icon} size={17} /></span>
                        <span className="flex-1 text-[0.95rem] font-bold text-ink">{t.label}</span>
                        <Icon icon={ArrowRight01Icon} size={16} className="text-ink-3" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Human */}
              <div className="rounded-[20px] bg-surface p-4 shadow-[0_0_0_1px_var(--color-line)]">
                <p className="font-display text-[1.05rem] font-semibold text-ink">Prefer to talk to a person?</p>
                <p className="mt-0.5 text-sm font-semibold text-ink-3">Our team replies on WhatsApp during working hours.</p>
                <div className="mt-3 flex gap-2">
                  <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-pill bg-forest-700 text-sm font-bold text-white transition-colors hover:bg-forest-600">
                    <Icon icon={WhatsappIcon} size={17} /> WhatsApp us
                  </a>
                  <a href="/contact" className="inline-flex h-10 flex-1 items-center justify-center rounded-pill bg-mist text-sm font-bold text-ink transition-colors hover:bg-forest-50">
                    Book a demo
                  </a>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <>
            <header className="flex items-center gap-2 border-b border-line bg-surface px-3 py-2.5">
              <button type="button" onClick={() => setView("home")} aria-label="Back" className="grid size-9 cursor-pointer place-items-center rounded-full text-ink-3 transition-colors hover:bg-ink/5 hover:text-ink">
                <Icon icon={ArrowLeft01Icon} size={18} />
              </button>
              <OwlMascot size={36} mood={mood === "idle" ? "still" : mood} />
              <div className="min-w-0 flex-1">
                <p className="font-display text-[1.02rem] leading-tight font-semibold text-ink">Hoot</p>
                <p className="text-xs font-semibold text-ink-3">Fethron support</p>
              </div>
              {closeBtn}
            </header>

            <div ref={listRef} data-lenis-prevent className="scroll-slim flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-5" aria-live="polite">
              {messages.map((m) =>
                m.from === "user" ? (
                  <div key={m.id} className="flex justify-end">
                    <p className="max-w-[82%] rounded-[18px] rounded-br-[6px] bg-forest-700 px-3.5 py-2.5 text-[0.93rem] leading-relaxed font-semibold text-white">{m.text}</p>
                  </div>
                ) : (
                  <div key={m.id} className="flex items-start gap-2">
                    <OwlMascot size={28} mood="still" className="mt-0.5 shrink-0" />
                    <div className="max-w-[84%]">
                      <p className="rounded-[18px] rounded-tl-[6px] bg-surface px-3.5 py-2.5 text-[0.93rem] leading-relaxed font-semibold text-ink-2 shadow-[0_0_0_1px_var(--color-line)]">{m.text}</p>
                      {m.actions && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {m.actions.map((a) => (
                            <a
                              key={a.label}
                              href={a.href}
                              {...(a.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                              className="inline-flex items-center gap-1 rounded-pill bg-forest-50 px-3 py-1.5 text-xs font-bold text-forest-700 transition-colors hover:bg-lime-100"
                            >
                              {a.label} <Icon icon={ArrowRight01Icon} size={13} />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ),
              )}
              {typing && (
                <div className="flex items-start gap-2" role="status" aria-label="Hoot is typing">
                  <OwlMascot size={28} mood="still" className="mt-0.5 shrink-0" />
                  <div className="typing-dots rounded-[18px] rounded-tl-[6px] bg-surface px-4 py-3.5 shadow-[0_0_0_1px_var(--color-line)]"><span /><span /><span /></div>
                </div>
              )}
            </div>

            <form onSubmit={onSubmit} className="bg-surface p-3 shadow-[0_-1px_0_var(--color-line)]">
              <div className="relative">
                <input
                  ref={chatInputRef}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Type your question…"
                  aria-label="Your question"
                  maxLength={300}
                  className="h-12 w-full rounded-pill bg-mist pr-14 pl-4 text-[0.95rem] font-semibold text-ink outline-none placeholder:text-ink-3 focus-visible:shadow-[0_0_0_2px_var(--color-forest-600)]"
                />
                <button type="submit" disabled={!draft.trim() || typing} aria-label="Send" className="absolute top-1 right-1 grid size-10 cursor-pointer place-items-center rounded-full bg-forest-700 text-white transition-opacity disabled:cursor-default disabled:opacity-35">
                  <Icon icon={ArrowUp02Icon} size={18} />
                </button>
              </div>
            </form>
          </>
        )}
      </div>

      {/* Launcher: the owl itself, no bubble behind it */}
      <div className={cx("fixed right-3 bottom-3 z-[60] flex items-end gap-1 sm:right-5 sm:bottom-5", open && "max-sm:hidden")}>
        <p
          aria-hidden={!hint || open}
          className={cx(
            "mb-4 rounded-[16px] rounded-br-[6px] bg-surface px-3.5 py-2 text-sm font-bold text-ink shadow-[0_0_0_1px_var(--color-line),0_14px_30px_-18px_rgb(27_51_24/0.5)] transition-opacity duration-300",
            hint && !open ? "opacity-100" : "pointer-events-none opacity-0",
          )}
        >
          Need help? Ask Hoot
        </p>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={open ? "Close support" : "Open support chat"}
          className="relative cursor-pointer rounded-2xl p-1 outline-none focus-visible:ring-2 focus-visible:ring-forest-600/50"
        >
          <span aria-hidden data-on={open && typing} className="owl-thought typing-dots absolute -top-5 -left-4 rounded-[14px] rounded-br-[4px] bg-surface px-2.5 py-2 shadow-[0_0_0_1px_var(--color-line),0_8px_18px_-12px_rgb(27_51_24/0.5)]">
            <span /><span /><span />
          </span>
          <OwlMascot size={68} mood={mood} className="drop-shadow-[0_10px_12px_rgb(27_51_24/0.28)]" />
        </button>
      </div>
    </>
  );
}
