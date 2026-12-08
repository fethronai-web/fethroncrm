"use client";

import { Alert02Icon, InboxIcon, RefreshIcon } from "@hugeicons/core-free-icons";
import { type ReactNode, useState } from "react";
import { normalizeError, userMessage } from "@/lib/errors";
import { Button } from "./Button";
import { Icon } from "./Icon";

/** Used instead of ever rendering a blank area. */
export function EmptyState({ icon, title, description, action }: { icon?: ReactNode; title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="grid justify-items-center gap-3 px-6 py-12 text-center">
      <span className="grid size-14 place-items-center rounded-2xl bg-forest-50 text-forest-700 shadow-[inset_2px_3px_6px_#fff,inset_-2px_-3px_6px_rgb(31_90_42/0.08)]">
        {icon ?? <Icon icon={InboxIcon} size={24} />}
      </span>
      <h3 className="text-lg font-bold">{title}</h3>
      {description && <p className="max-w-sm text-sm font-semibold text-ink-3">{description}</p>}
      {action}
    </div>
  );
}

/** Friendly error with retry and a copyable support id. Never shows raw error text. */
export function ErrorState({ error, onRetry, title = "We couldn't load this" }: { error: unknown; onRetry?: () => void; title?: string }) {
  const err = normalizeError(error);
  const [copied, setCopied] = useState(false);
  return (
    <div role="alert" className="grid justify-items-center gap-3 px-6 py-12 text-center">
      <span className="grid size-14 place-items-center rounded-2xl bg-berry-100 text-berry-800">
        <Icon icon={Alert02Icon} size={24} />
      </span>
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="max-w-sm text-sm font-semibold text-ink-3">{userMessage(err)}</p>
      <div className="flex items-center gap-2">
        {onRetry && (
          <Button variant="soft" size="sm" onClick={onRetry}>
            <Icon icon={RefreshIcon} size={16} /> Try again
          </Button>
        )}
      </div>
      {err.requestId && (
        <button
          type="button"
          className="text-xs font-bold text-ink-3 underline-offset-2 hover:underline"
          onClick={() => {
            void navigator.clipboard?.writeText(err.requestId ?? "");
            setCopied(true);
          }}
        >
          {copied ? "Support ID copied" : `Support ID: ${err.requestId.slice(0, 8)}`}
        </button>
      )}
    </div>
  );
}
