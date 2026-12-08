import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import Link from "next/link";
import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import { Icon } from "./Icon";

interface CtaButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  size?: "md" | "sm";
  className?: string;
}

export function CtaButton({ href, children, variant = "primary", size = "md", className }: CtaButtonProps) {
  const external = href.startsWith("http");
  const cls = cx("btn", variant === "primary" ? "btn-primary" : "btn-secondary", size === "sm" && "btn-sm", className);
  const inner = (
    <>
      {children}
      {variant === "primary" && (
        <span className="btn-knob" aria-hidden>
          <Icon icon={ArrowUpRight01Icon} size={size === "sm" ? 16 : 18} strokeWidth={2.2} />
        </span>
      )}
    </>
  );
  // External destinations (the CRM portal, fethron.com) open in a new tab so the site stays open.
  return external ? (
    <a href={href} className={cls} target="_blank" rel="noopener noreferrer">{inner}</a>
  ) : (
    <Link href={href} className={cls}>{inner}</Link>
  );
}
