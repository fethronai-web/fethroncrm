/**
 * Scoped logger.
 *  - dev:  readable, coloured console output with the scope as a prefix
 *  - prod: only warn+ by default, as structured events handed to a transport
 *          (e.g. /api/telemetry or Sentry). Never shown to users.
 * PII (phone numbers, emails, tokens…) is redacted before anything is stored or sent.
 * The last 100 events are kept in memory so a "Report a problem" flow can attach them.
 */
export type LogLevel = "debug" | "info" | "warn" | "error";

export interface LogEvent {
  ts: string;
  level: LogLevel;
  scope: string;
  msg: string;
  data?: unknown;
  error?: { name: string; message: string; code?: string; requestId?: string | null; stack?: string };
}

type Transport = (event: LogEvent) => void;

const ORDER: Record<LogLevel, number> = { debug: 10, info: 20, warn: 30, error: 40 };
const isProd = process.env.NODE_ENV === "production";
const envLevel = process.env.NEXT_PUBLIC_LOG_LEVEL as LogLevel | undefined;

let minLevel: LogLevel = envLevel && envLevel in ORDER ? envLevel : isProd ? "warn" : "debug";
let transport: Transport | null = null;
const recent: LogEvent[] = [];

export function configureLogger(opts: { level?: LogLevel; transport?: Transport | null }) {
  if (opts.level) minLevel = opts.level;
  if (opts.transport !== undefined) transport = opts.transport;
}

export function getRecentLogs(): LogEvent[] {
  return [...recent];
}

const SENSITIVE_KEY = /phone|mobile|email|aadhaar|apaar|password|token|otp|secret|authorization/i;
const PHONE = /(?<!\d)(?:\+?91[- ]?)?[6-9]\d{9}(?!\d)/g;

export function redact(value: unknown, depth = 0): unknown {
  if (depth > 5) return "[…]";
  if (typeof value === "string") return value.replace(PHONE, (m) => `${m.slice(0, 2)}•••••${m.slice(-3)}`);
  if (Array.isArray(value)) return value.map((v) => redact(v, depth + 1));
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = SENSITIVE_KEY.test(k) ? "[redacted]" : redact(v, depth + 1);
    }
    return out;
  }
  return value;
}

function serializeError(err: unknown): LogEvent["error"] {
  if (err instanceof Error) {
    const extra = err as Error & { code?: string; requestId?: string | null };
    return {
      name: err.name,
      message: redact(err.message) as string,
      code: extra.code,
      requestId: extra.requestId,
      stack: isProd ? undefined : err.stack,
    };
  }
  return { name: "NonError", message: String(redact(String(err))) };
}

function emit(level: LogLevel, scope: string, msg: string, data?: unknown, err?: unknown) {
  if (ORDER[level] < ORDER[minLevel]) return;
  const event: LogEvent = {
    ts: new Date().toISOString(),
    level,
    scope,
    msg,
    ...(data !== undefined && { data: redact(data) }),
    ...(err !== undefined && { error: serializeError(err) }),
  };
  recent.push(event);
  if (recent.length > 100) recent.shift();

  if (!isProd) {
    const method = level === "debug" ? "debug" : level;
    const extras = [event.data, err].filter((x) => x !== undefined);
    console[method](`%c${scope}%c ${msg}`, "color:#2F7A3B;font-weight:700", "color:inherit", ...extras);
  }
  try {
    transport?.(event);
  } catch {
    /* a broken transport must never break the app */
  }
}

export interface Logger {
  debug(msg: string, data?: unknown): void;
  info(msg: string, data?: unknown): void;
  warn(msg: string, data?: unknown): void;
  error(msg: string, err?: unknown, data?: unknown): void;
  child(scope: string): Logger;
}

export function createLogger(scope: string): Logger {
  return {
    debug: (msg, data) => emit("debug", scope, msg, data),
    info: (msg, data) => emit("info", scope, msg, data),
    warn: (msg, data) => emit("warn", scope, msg, data),
    error: (msg, err, data) => emit("error", scope, msg, data, err),
    child: (sub) => createLogger(`${scope}:${sub}`),
  };
}

export const log = createLogger("crm");
