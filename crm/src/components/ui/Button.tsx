import type { ButtonHTMLAttributes } from "react";
import { BrandMark } from "@/components/brand/BrandMark";
import { cx } from "@/lib/cx";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "soft" | "ghost";
  size?: "sm" | "md";
  /** Shows the brand mark as an inline loader and blocks double-submits. */
  loading?: boolean;
}

export function Button({ variant = "primary", size = "md", loading = false, disabled, className, children, type = "button", ...rest }: ButtonProps) {
  return (
    <button
      type={type}
      className={cx("btn", `btn-${variant}`, `btn-${size}`, className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading && <BrandMark size={16} animated tone={variant === "primary" ? "light" : "color"} />}
      {children}
    </button>
  );
}
