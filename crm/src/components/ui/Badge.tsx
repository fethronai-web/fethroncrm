import type { ReactNode } from "react";

export type Tone = "lime" | "sky" | "butter" | "peach" | "berry" | "forest" | "neutral";

export function Badge({ tone = "neutral", children }: { tone?: Tone; children: ReactNode }) {
  return <span className={`badge tone-${tone}`}>{children}</span>;
}
