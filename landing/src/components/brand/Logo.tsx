import { cx } from "@/lib/cx";
import { BrandMark } from "./BrandMark";
import { BRAND } from "./config";

interface LogoProps {
  /** Font size of the wordmark in px; the mark scales with it. */
  size?: number;
  tone?: "color" | "light";
  animated?: boolean;
  showProduct?: boolean;
  className?: string;
}

export function Logo({ size = 24, tone = "color", animated = false, showProduct = true, className }: LogoProps) {
  return (
    <span
      role="img"
      className={cx("logo inline-flex items-center", className)}
      style={{ fontSize: size, gap: "0.3em" }}
      aria-label={`${BRAND.name} ${BRAND.product}`}
    >
      <BrandMark size={Math.round(size * 1.05)} tone={tone} animated={animated} />
      <span className={cx("wordmark", tone === "light" ? "text-white" : "text-ink")} aria-hidden>
        {BRAND.name}
      </span>
      {showProduct && <span className="product-pill" aria-hidden>{BRAND.product}</span>}
    </span>
  );
}
