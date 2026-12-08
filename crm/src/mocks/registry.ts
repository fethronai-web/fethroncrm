/**
 * All mock routes, one line per feature. Only bundled into the request path when
 * NEXT_PUBLIC_API_MODE=mock (see lib/api.ts).
 */
import { admissionsMocks } from "@/features/admissions/mocks";
import type { MockRoutes } from "@/lib/http";

export const mockRoutes: MockRoutes = {
  ...admissionsMocks,
};
