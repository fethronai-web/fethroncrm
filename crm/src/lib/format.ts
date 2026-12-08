const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const date = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" });
const rtf = new Intl.RelativeTimeFormat("en-IN", { numeric: "auto" });

/** ₹1,19,999 (Indian digit grouping). */
export const formatINR = (amount: number) => inr.format(amount);

/** ₹4.2L / ₹1.3Cr for dashboard tiles. */
export function formatINRCompact(amount: number): string {
  if (amount >= 1e7) return `₹${(amount / 1e7).toFixed(1).replace(/\.0$/, "")}Cr`;
  if (amount >= 1e5) return `₹${(amount / 1e5).toFixed(1).replace(/\.0$/, "")}L`;
  if (amount >= 1e3) return `₹${(amount / 1e3).toFixed(1).replace(/\.0$/, "")}k`;
  return inr.format(amount);
}

export const formatDate = (iso: string) => date.format(new Date(iso));

export function timeAgo(iso: string, now = Date.now()): string {
  const diff = (new Date(iso).getTime() - now) / 1000;
  const units: [Intl.RelativeTimeFormatUnit, number][] = [
    ["year", 31536000], ["month", 2592000], ["day", 86400], ["hour", 3600], ["minute", 60],
  ];
  for (const [unit, secs] of units) {
    if (Math.abs(diff) >= secs) return rtf.format(Math.round(diff / secs), unit);
  }
  return "just now";
}
