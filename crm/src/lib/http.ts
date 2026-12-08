/**
 * HTTP client used by every feature's api.ts.
 *  - mode "live": fetch → Rust API. Sends x-request-id, applies a timeout,
 *    retries idempotent GETs on retryable failures, parses RFC 7807 problem+json.
 *  - mode "mock": routes to in-memory handlers registered by features (src/mocks/registry.ts)
 *    with realistic latency, so skeletons/loading states are always exercised.
 *    Failure injection for testing error UX (in the browser console):
 *      localStorage.setItem("fethron:mock-fail", "*")                       // every route
 *      localStorage.setItem("fethron:mock-fail", "GET /v1/admissions/leads") // one route
 *      localStorage.removeItem("fethron:mock-fail")
 */
import { AppError, normalizeError, statusToCode } from "./errors";
import { createLogger } from "./logger";

const log = createLogger("http");

export type Method = "GET" | "POST" | "PATCH" | "PUT" | "DELETE";
type QueryValue = string | number | boolean | undefined | null;

export interface RequestOptions {
  query?: Record<string, QueryValue>;
  body?: unknown;
  signal?: AbortSignal;
  timeoutMs?: number;
}

export interface MockContext {
  query: URLSearchParams;
  body: unknown;
  params: Record<string, string>;
}
export type MockHandler = (ctx: MockContext) => unknown | Promise<unknown>;
/** Keys look like "GET /v1/admissions/leads" or "PATCH /v1/admissions/leads/:id". */
export type MockRoutes = Record<string, MockHandler>;

export interface HttpClientConfig {
  baseUrl: string;
  mode: "mock" | "live";
  mocks?: MockRoutes;
  timeoutMs?: number;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function buildQuery(query?: Record<string, QueryValue>): URLSearchParams {
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(query ?? {})) {
    if (v !== undefined && v !== null && v !== "") qs.set(k, String(v));
  }
  return qs;
}

function matchRoute(routes: MockRoutes, method: Method, path: string) {
  for (const [key, handler] of Object.entries(routes)) {
    const [m, pattern] = key.split(" ");
    if (m !== method || !pattern) continue;
    const names: string[] = [];
    const re = new RegExp(`^${pattern.replace(/:([a-zA-Z]+)/g, (_, n: string) => (names.push(n), "([^/]+)"))}$`);
    const hit = re.exec(path);
    if (hit) {
      const params = Object.fromEntries(names.map((n, i) => [n, decodeURIComponent(hit[i + 1] ?? "")]));
      return { key, handler, params };
    }
  }
  return null;
}

function shouldFail(routeKey: string): boolean {
  if (typeof localStorage === "undefined") return false;
  const flag = localStorage.getItem("fethron:mock-fail");
  return !!flag && (flag === "*" || flag.split(",").map((s) => s.trim()).includes(routeKey));
}

export function createHttpClient(cfg: HttpClientConfig) {
  const defaultTimeout = cfg.timeoutMs ?? 15_000;

  async function runMock(method: Method, path: string, opts: RequestOptions, requestId: string) {
    const route = matchRoute(cfg.mocks ?? {}, method, path);
    await sleep(350 + Math.random() * 550); // realistic latency → skeletons are always visible in dev
    if (!route) {
      throw new AppError({ code: "resource.not_found", status: 404, requestId, detail: `No mock for ${method} ${path}` });
    }
    if (shouldFail(route.key)) {
      throw new AppError({ code: "server.error", status: 503, requestId, retryable: true, detail: "Injected mock failure" });
    }
    // structuredClone = handlers can't accidentally share mutable state with components
    const result = await route.handler({ query: buildQuery(opts.query), body: opts.body, params: route.params });
    return result === undefined ? undefined : structuredClone(result);
  }

  async function runLive(method: Method, path: string, opts: RequestOptions, requestId: string) {
    const qs = buildQuery(opts.query).toString();
    const url = `${cfg.baseUrl}${path}${qs ? `?${qs}` : ""}`;
    const timeout = AbortSignal.timeout(opts.timeoutMs ?? defaultTimeout);
    const signal = opts.signal ? AbortSignal.any([opts.signal, timeout]) : timeout;

    const res = await fetch(url, {
      method,
      signal,
      credentials: "include",
      headers: {
        accept: "application/json",
        "x-request-id": requestId,
        ...(opts.body !== undefined && { "content-type": "application/json" }),
      },
      ...(opts.body !== undefined && { body: JSON.stringify(opts.body) }),
    });

    const serverRequestId = res.headers.get("x-request-id") ?? requestId;
    if (res.status === 204) return undefined;
    const text = await res.text();
    const json: unknown = text ? safeJson(text) : undefined;

    if (!res.ok) {
      const problem = (json ?? {}) as { code?: string; detail?: string; errors?: Record<string, string> };
      throw new AppError({
        code: problem.code ?? statusToCode(res.status),
        status: res.status,
        requestId: serverRequestId,
        retryable: res.status >= 500 || res.status === 429,
        ...(problem.errors && { fieldErrors: problem.errors }),
        ...(problem.detail && { detail: problem.detail }),
      });
    }
    return json;
  }

  async function request<T>(method: Method, path: string, opts: RequestOptions = {}): Promise<T> {
    const maxAttempts = method === "GET" ? 3 : 1; // only idempotent requests are retried
    for (let attempt = 1; ; attempt++) {
      const requestId = crypto.randomUUID();
      const started = performance.now();
      try {
        const data = cfg.mode === "mock"
          ? await runMock(method, path, opts, requestId)
          : await runLive(method, path, opts, requestId);
        log.debug(`${method} ${path} ✓`, { ms: Math.round(performance.now() - started), requestId });
        return data as T;
      } catch (e) {
        const err = normalizeError(e);
        const ms = Math.round(performance.now() - started);
        if (err.retryable && attempt < maxAttempts && !opts.signal?.aborted) {
          log.debug(`${method} ${path} retry ${attempt}`, { code: err.code, ms });
          await sleep(400 * 2 ** (attempt - 1));
          continue;
        }
        log.warn(`${method} ${path} ✗ ${err.code}`, { status: err.status, requestId: err.requestId ?? requestId, ms });
        throw err;
      }
    }
  }

  return {
    get: <T>(path: string, opts?: Omit<RequestOptions, "body">) => request<T>("GET", path, opts),
    post: <T>(path: string, body?: unknown, opts?: RequestOptions) => request<T>("POST", path, { ...opts, body }),
    patch: <T>(path: string, body?: unknown, opts?: RequestOptions) => request<T>("PATCH", path, { ...opts, body }),
    put: <T>(path: string, body?: unknown, opts?: RequestOptions) => request<T>("PUT", path, { ...opts, body }),
    del: <T>(path: string, opts?: RequestOptions) => request<T>("DELETE", path, opts),
  };
}

function safeJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

export type HttpClient = ReturnType<typeof createHttpClient>;
