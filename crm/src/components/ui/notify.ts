"use client";

import { toast } from "sonner";
import { normalizeError, userMessage } from "@/lib/errors";

/**
 * The only way the app shows toasts.
 * notify.error() never prints raw errors: it shows the friendly message for the
 * error code plus a "Copy ID" action with the request id for support.
 * Identical errors replace each other instead of stacking.
 */
export const notify = {
  success(title: string, opts?: { description?: string }) {
    toast.success(title, opts);
  },
  info(title: string, opts?: { description?: string }) {
    toast.info(title, opts);
  },
  error(error: unknown, opts?: { title?: string }) {
    const err = normalizeError(error);
    const requestId = err.requestId;
    toast.error(opts?.title ?? "Couldn't complete that", {
      id: `error:${err.code}`,
      description: userMessage(err),
      ...(requestId && {
        action: { label: "Copy ID", onClick: () => void navigator.clipboard?.writeText(requestId) },
      }),
    });
  },
  promise<T>(promise: Promise<T>, msgs: { loading: string; success: string | ((data: T) => string) }) {
    toast.promise(promise, { loading: msgs.loading, success: msgs.success, error: (e: unknown) => userMessage(e) });
    return promise;
  },
};
