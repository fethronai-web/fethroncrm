import { HugeiconsIcon } from "@hugeicons/react";
import type { ComponentProps } from "react";

export type IconData = ComponentProps<typeof HugeiconsIcon>["icon"];

/** One icon system: Hugeicons (free, stroke-rounded). Import icon data from @hugeicons/core-free-icons. */
export function Icon({ icon, size = 18, strokeWidth = 1.8, className }: { icon: IconData; size?: number; strokeWidth?: number; className?: string }) {
  return <HugeiconsIcon icon={icon} size={size} strokeWidth={strokeWidth} className={className} aria-hidden />;
}
