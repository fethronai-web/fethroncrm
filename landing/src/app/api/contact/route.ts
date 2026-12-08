import { NextResponse } from "next/server";

/**
 * Contact / demo-request endpoint.
 * Validates input and returns user-safe errors only (never stack traces).
 * TODO(backend): forward to the CRM's lead API (POST /v1/admissions/leads on the Fethron sales workspace).
 */
interface Payload { name?: string; school?: string; city?: string; phone?: string; students?: string; message?: string; consent?: boolean; website?: string }

const MAX_BODY = 8 * 1024; // bytes
const clip = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");

const PHONE = /^[6-9]\d{9}$/;
const mask = (p: string) => `${p.slice(0, 2)}•••••${p.slice(-3)}`;

export async function POST(req: Request) {
  const requestId = crypto.randomUUID();
  if (Number(req.headers.get("content-length") ?? 0) > MAX_BODY) {
    return NextResponse.json({ code: "validation.too_large", errors: { form: "That message is too long." }, request_id: requestId }, { status: 413 });
  }
  let body: Payload;
  try {
    const raw = await req.text();
    if (raw.length > MAX_BODY) throw new Error("too large");
    body = JSON.parse(raw) as Payload;
    if (typeof body !== "object" || body === null) throw new Error("not an object");
  } catch {
    return NextResponse.json({ code: "validation.invalid", errors: { form: "Please fill in the form again." }, request_id: requestId }, { status: 400 });
  }

  // Honeypot filled in: almost certainly a bot. Pretend success so it doesn't retry.
  if (clip(body.website, 200)) return NextResponse.json({ ok: true, request_id: requestId });

  body = { ...body, name: clip(body.name, 120), school: clip(body.school, 160), city: clip(body.city, 80), students: clip(body.students, 40), message: clip(body.message, 2000) };
  const phone = clip(body.phone, 20).replace(/\D/g, "").slice(-10);
  const errors: Record<string, string> = {};
  if (!body.name?.trim()) errors.name = "Please enter your name.";
  if (!body.school?.trim()) errors.school = "Please enter your school's name.";
  if (!PHONE.test(phone)) errors.phone = "Please enter a valid 10-digit mobile number.";
  if (!body.consent) errors.consent = "Please agree so we can contact you.";
  if (Object.keys(errors).length) {
    return NextResponse.json({ code: "validation.invalid", errors, request_id: requestId }, { status: 422, headers: { "x-request-id": requestId } });
  }

  // Structured, PII-masked log line (picked up by the hosting provider's log drain)
  console.info(JSON.stringify({ level: "info", scope: "landing:contact", msg: "demo request", requestId, school: body.school, city: body.city, students: body.students, phone: mask(phone) }));
  return NextResponse.json({ ok: true, request_id: requestId }, { headers: { "x-request-id": requestId } });
}
