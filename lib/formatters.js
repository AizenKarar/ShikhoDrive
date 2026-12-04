// Frontend-only formatting helpers for Stage 1 static prototype (no network or API calls)

export function formatBDT(amount) {
  if (typeof amount !== "number") return String(amount || "");
  return `৳${amount.toLocaleString("en-US")}`;
}

export function formatPercent(decimal) {
  if (typeof decimal !== "number") return "0%";
  return `${Math.round(decimal * 100)}%`;
}

export function formatDateShort(isoString) {
  if (!isoString) return "";
  return isoString;
}
