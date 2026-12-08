import { NextResponse } from "next/server";
import { BOARDS, BUDGETS, CLASSES, matchSchools, UP_CITIES } from "@/content/schools";

/**
 * Parent enquiry from "Find a school". Each matched school receives it in Fethron CRM as a
 * "From Fethron" lead (source: fethron).
 * TODO(backend): POST to the CRM API (/v1/admissions/fethron-leads) with the matched school ids.
 */
interface Payload {
  parentName?: string; phone?: string; className?: string; city?: string; area?: string; board?: string;
  budget?: string; transport?: boolean; slug?: string; consent?: boolean; website?: string;
}

const MAX_BODY = 4 * 1024;
const PHONE = /^[6-9]\d{9}$/;
/** Trims, caps length and drops control characters and angle brackets (no markup reaches the CRM). */
const clip = (v: unknown, n: number) => {
  if (typeof v !== "string") return "";
  const kept = [...v].filter((ch) => { const c = ch.charCodeAt(0); return c > 31 && c !== 127 && ch !== "<" && ch !== ">"; });
  return kept.join("").trim().slice(0, n);
};
const mask = (p: string) => `${p.slice(0, 2)}•••••${p.slice(-3)}`;

// Best-effort per-instance limiter (serverless instances don't share memory; Cloudflare rate rules sit in front in production).
const hits = new Map<string, number[]>();
function limited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 5;
}

export async function POST(req: Request) {
  const requestId = crypto.randomUUID();
  const headers = { "x-request-id": requestId, "cache-control": "no-store" };
  const ip = req.headers.get("cf-connecting-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return NextResponse.json({ code: "rate_limited", errors: { form: "Too many requests. Please try again in a few minutes." }, request_id: requestId }, { status: 429, headers });

  let body: Payload;
  try {
    const raw = await req.text();
    if (raw.length > MAX_BODY) throw new Error("too large");
    body = JSON.parse(raw) as Payload;
    if (typeof body !== "object" || body === null) throw new Error("not an object");
  } catch {
    return NextResponse.json({ code: "validation.invalid", errors: { form: "Please fill in the form again." }, request_id: requestId }, { status: 400, headers });
  }
  if (clip(body.website, 200)) return NextResponse.json({ ok: true, matched: 0, request_id: requestId }, { headers }); // honeypot

  const parentName = clip(body.parentName, 80);
  const phone = clip(body.phone, 20).replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
  const className = clip(body.className, 20);
  const city = clip(body.city, 40);
  const board = clip(body.board, 20);
  const budget = clip(body.budget, 10);
  const slug = clip(body.slug, 80);
  const errors: Record<string, string> = {};
  if (parentName.length < 2) errors.parentName = "Please enter your name.";
  if (!PHONE.test(phone)) errors.phone = "Please enter a valid 10-digit mobile number.";
  if (!(CLASSES as readonly string[]).includes(className)) errors.className = "Pick the class for admission.";
  if (!slug && !(UP_CITIES as readonly string[]).includes(city)) errors.city = "Pick your city.";
  if (board && board !== "Any board" && !(BOARDS as readonly string[]).includes(board)) errors.board = "Pick a board.";
  if (budget && !BUDGETS.some((b) => b.key === budget)) errors.budget = "Pick a budget.";
  if (body.consent !== true) errors.consent = "Please agree so schools can contact you.";
  if (Object.keys(errors).length) return NextResponse.json({ code: "validation.invalid", errors, request_id: requestId }, { status: 422, headers });

  const matches = matchSchools({ city, className, board, budget, slug });
  console.info(JSON.stringify({ level: "info", scope: "landing:school-lead", msg: "parent enquiry", requestId, className, city, board, budget, slug: slug || null, transport: body.transport === true, matched: matches.length, phone: mask(phone) }));
  return NextResponse.json({ ok: true, matched: matches.length, schools: matches.map((s) => ({ slug: s.slug, name: s.name, area: s.area, city: s.city })), request_id: requestId }, { headers });
}
