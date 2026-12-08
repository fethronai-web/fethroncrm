"use client";

import { useEffect } from "react";

/** Friendly fallback; never shows the raw error. Logged to the console for debugging. */
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("[landing] page error", { digest: error.digest });
  }, [error]);
  return (
    <main className="grid min-h-dvh place-items-center px-6 text-center">
      <div className="grid justify-items-center gap-4">
        <h1 className="text-4xl">Something went wrong</h1>
        <p className="max-w-md font-semibold text-ink-3">Please try again. If it keeps happening, write to us on WhatsApp.</p>
        <button type="button" onClick={reset} className="btn btn-primary pr-6">Try again</button>
      </div>
    </main>
  );
}
