"use client";

import { useEffect } from "react";
import { ErrorState } from "@/components/ui/States";
import { log } from "@/lib/logger";

/** Route-level boundary: the shell stays, only the page area shows a friendly error. */
export default function PortalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    log.error("page crashed", error, { digest: error.digest });
  }, [error]);

  return (
    <div className="card">
      <ErrorState error={error} onRetry={reset} title="This page hit a snag" />
    </div>
  );
}
