import { mockRoutes } from "@/mocks/registry";
import { env } from "./env";
import { createHttpClient } from "./http";

/** The one API client. Features import this; they never call fetch() directly. */
export const api = createHttpClient({
  baseUrl: env.apiUrl,
  mode: env.apiMode,
  ...(env.apiMode === "mock" && { mocks: mockRoutes }),
});
