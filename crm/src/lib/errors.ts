/**
 * One error type for the whole app. Rules:
 *  1. Anything thrown (fetch failure, API problem+json, bug) becomes an AppError via normalizeError().
 *  2. Users only ever see userMessage(err): a friendly, translated message looked up by `code`.
 *     Raw error text / stack traces are NEVER rendered.
 *  3. Every AppError carries the backend request id so support can find the exact log line.
 */
export type ErrorCode =
  | "network.offline"
  | "network.timeout"
  | "auth.unauthenticated"
  | "auth.forbidden"
  | "validation.invalid"
  | "resource.not_found"
  | "resource.conflict"
  | "rate.limited"
  | "server.error"
  | "unknown"
  | (string & {});

export type Locale = "en" | "hi";
type MessageTable = Record<string, Record<Locale, string>>;

const messages: MessageTable = {
  "network.offline": {
    en: "You seem to be offline. We'll try again when you're back.",
    hi: "इंटरनेट कनेक्शन नहीं है। कनेक्शन आते ही दोबारा कोशिश करेंगे।",
  },
  "network.timeout": {
    en: "That took too long. Please try again.",
    hi: "जवाब आने में देर हो गई। कृपया दोबारा कोशिश करें।",
  },
  "auth.unauthenticated": {
    en: "Your session has ended. Please sign in again.",
    hi: "आपका सेशन खत्म हो गया है। कृपया फिर से लॉग इन करें।",
  },
  "auth.forbidden": {
    en: "You don't have access to this. Ask your school admin.",
    hi: "आपको इसकी अनुमति नहीं है। स्कूल एडमिन से संपर्क करें।",
  },
  "validation.invalid": {
    en: "Some details need a second look.",
    hi: "कुछ जानकारी दोबारा जाँच लें।",
  },
  "resource.not_found": {
    en: "We couldn't find that. It may have been removed.",
    hi: "यह नहीं मिला। शायद इसे हटा दिया गया है।",
  },
  "resource.conflict": {
    en: "This was changed by someone else. Refresh and try again.",
    hi: "किसी और ने इसे बदल दिया है। रीफ़्रेश करके दोबारा कोशिश करें।",
  },
  "rate.limited": {
    en: "Too many attempts. Please wait a moment.",
    hi: "बहुत ज़्यादा कोशिशें हुईं। थोड़ी देर रुकें।",
  },
  "server.error": {
    en: "Something went wrong on our side. We're on it. Please try again.",
    hi: "हमारी तरफ़ से कुछ गड़बड़ हुई। कृपया दोबारा कोशिश करें।",
  },
  unknown: {
    en: "Something went wrong. Please try again.",
    hi: "कुछ गड़बड़ हो गई। कृपया दोबारा कोशिश करें।",
  },
};

/** Features register their own codes next to their code (e.g. features/admissions/messages.ts). */
export function registerErrorMessages(table: MessageTable) {
  Object.assign(messages, table);
}

export interface AppErrorInit {
  code: ErrorCode;
  status?: number;
  requestId?: string | null;
  retryable?: boolean;
  /** User-safe, per-field messages from the API (already localised by the backend). */
  fieldErrors?: Record<string, string>;
  /** Developer detail: logged, never shown. */
  detail?: string;
  cause?: unknown;
}

export class AppError extends Error {
  readonly code: ErrorCode;
  readonly status: number;
  readonly requestId: string | null;
  readonly retryable: boolean;
  readonly fieldErrors: Record<string, string> | undefined;

  constructor(init: AppErrorInit) {
    super(init.detail ?? init.code, { cause: init.cause });
    this.name = "AppError";
    this.code = init.code;
    this.status = init.status ?? 0;
    this.requestId = init.requestId ?? null;
    this.retryable = init.retryable ?? false;
    this.fieldErrors = init.fieldErrors;
  }
}

export function isAppError(e: unknown): e is AppError {
  return e instanceof AppError;
}

export function statusToCode(status: number): ErrorCode {
  if (status === 401) return "auth.unauthenticated";
  if (status === 403) return "auth.forbidden";
  if (status === 404) return "resource.not_found";
  if (status === 409) return "resource.conflict";
  if (status === 422 || status === 400) return "validation.invalid";
  if (status === 429) return "rate.limited";
  if (status >= 500) return "server.error";
  return "unknown";
}

export function normalizeError(e: unknown): AppError {
  if (isAppError(e)) return e;
  if (e instanceof DOMException && (e.name === "AbortError" || e.name === "TimeoutError")) {
    return new AppError({ code: "network.timeout", retryable: true, cause: e });
  }
  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    return new AppError({ code: "network.offline", retryable: true, cause: e });
  }
  // fetch() rejects with TypeError on DNS/CORS/connection failures
  if (e instanceof TypeError && /fetch|network|load failed/i.test(e.message)) {
    return new AppError({ code: "network.offline", retryable: true, cause: e });
  }
  return new AppError({ code: "unknown", detail: e instanceof Error ? e.message : String(e), cause: e });
}

export function userMessage(e: unknown, locale: Locale = "en"): string {
  const err = normalizeError(e);
  const entry = messages[err.code] ?? messages.unknown;
  return entry?.[locale] ?? "Something went wrong.";
}
