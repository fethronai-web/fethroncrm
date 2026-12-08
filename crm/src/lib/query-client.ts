import { MutationCache, QueryCache, QueryClient } from "@tanstack/react-query";
import { notify } from "@/components/ui/notify";
import { normalizeError } from "./errors";
import { createLogger } from "./logger";

const log = createLogger("query");

/**
 * Error UX policy:
 *  - First load fails      → the component shows an inline <ErrorState> with Retry (no toast spam).
 *  - Background refresh fails (data already on screen) → a quiet toast; the stale data stays visible.
 *  - Mutation fails         → toast, unless the mutation handles onError itself (e.g. form field errors).
 * Everything is logged with its request id.
 */
export function makeQueryClient() {
  return new QueryClient({
    queryCache: new QueryCache({
      onError: (error, query) => {
        log.error("query failed", error, { key: query.queryKey });
        if (query.state.data !== undefined) notify.error(error, { title: "Couldn't refresh" });
      },
    }),
    mutationCache: new MutationCache({
      onError: (error, _variables, _context, mutation) => {
        log.error("mutation failed", error, { key: mutation.options.mutationKey });
        if (!mutation.options.onError) notify.error(error);
      },
    }),
    defaultOptions: {
      queries: {
        staleTime: 30_000,
        refetchOnWindowFocus: false,
        // http.ts already retried GETs; React Query only retries once more for flaky networks
        retry: (count, error) => normalizeError(error).retryable && count < 1,
      },
      mutations: { retry: false },
    },
  });
}
