import { FAQ_CATEGORIES } from "@/content/faq";
import { PLANS, TRIAL_DAYS } from "@/content/plans";
import { formatINR } from "@/lib/format";
import { site } from "@/lib/site";

/**
 * Local answer engine for the support widget (placeholder until the AI support bot is wired in).
 * Intent rules first, then a keyword match against the FAQ. Swap `answer()` for an API call later.
 */
export interface BotAction { label: string; href: string; external?: boolean }
export interface BotReply { text: string; actions?: BotAction[] }

const CONTACT: BotAction[] = [
  { label: "Chat on WhatsApp", href: site.whatsapp, external: true },
  { label: "Book a demo", href: "/contact" },
];

const STOP = new Set(
  "the and are does what when will can how for with you your our from this that there any have has about into who why which need want get much".split(" "),
);
const words = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/)
    .map((w) => w.replace(/(ies|es|s)$/, ""))
    .filter((w) => w.length > 2 && !STOP.has(w));

const FAQ = FAQ_CATEGORIES.flatMap((c) => c.items).map((i) => ({ ...i, qw: new Set(words(i.q)), aw: new Set(words(i.a)) }));

export function answer(input: string): BotReply {
  const text = input.trim().toLowerCase();

  if (/\b(hi|hello|hey|namaste|hii+)\b/.test(text) && text.split(/\s+/).length <= 3) {
    return { text: "Hello! Ask me anything about Fethron CRM: admissions, fees, WhatsApp, setup or plans." };
  }
  if (/\b(demo|human|person|agent|sales|call me|contact|talk|baat)\b/.test(text)) {
    return { text: "Happy to connect you with our team. Message us on WhatsApp or book a free demo and we'll show Fethron CRM with your school's data.", actions: CONTACT };
  }
  if (/\b(trial|try|free)\b/.test(text)) {
    return {
      text: `Every school gets a ${TRIAL_DAYS}-day free trial with all Bloom features and your own data. No card needed. When it ends, pick a yearly plan to keep going.`,
      actions: [{ label: "Start free trial", href: `${site.crmUrl}/admissions`, external: true }],
    };
  }
  if (/\b(price|pricing|cost|costs|plan|plans|kitna|charge|charges|rate)\b/.test(text)) {
    const list = PLANS.map((p) => `${p.name}: ${p.priceYearly === null ? "custom" : `${formatINR(p.priceYearly)}/year`}`).join(" · ");
    return {
      text: `There are three yearly plans. ${list}. Every plan starts with a ${TRIAL_DAYS}-day free trial.`,
      actions: [{ label: "See pricing", href: "/pricing" }],
    };
  }

  const q = words(text);
  let best: (typeof FAQ)[number] | null = null;
  let bestScore = 0;
  for (const item of FAQ) {
    const score = q.reduce((n, w) => n + (item.qw.has(w) ? 2 : 0) + (item.aw.has(w) ? 1 : 0), 0);
    if (score > bestScore) { best = item; bestScore = score; }
  }
  if (best && bestScore >= 2) return { text: best.a, actions: [{ label: "More answers", href: "/faq" }] };

  return { text: "I don't have an answer for that yet. Our team can help you directly.", actions: CONTACT };
}
