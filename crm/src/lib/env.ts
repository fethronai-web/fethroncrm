export type ApiMode = "mock" | "live";

/** Read once, typed once. Only NEXT_PUBLIC_* values are available in the browser. */
export const env = {
  apiMode: (process.env.NEXT_PUBLIC_API_MODE === "live" ? "live" : "mock") as ApiMode,
  apiUrl: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080",
  isProd: process.env.NODE_ENV === "production",
} as const;
