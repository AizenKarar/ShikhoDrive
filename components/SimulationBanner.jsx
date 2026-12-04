"use client";

import { Info } from "lucide-react";

export default function SimulationBanner({
  title = "Simulated Preview — No Live Model Connected",
  detail = "Training runs, metrics, tutor replies, and sample orders use preloaded simulation data.",
  variant = "info",
}) {
  const styles =
    variant === "warning"
      ? "bg-amber-50/80 border-amber-200 text-amber-950"
      : "bg-white border-zinc-200 text-[#09090B]";

  const badgeStyle =
    variant === "warning"
      ? "bg-amber-100 text-amber-900 border-amber-300"
      : "bg-zinc-100 text-zinc-700 border-zinc-200";

  return (
    <div
      role="status"
      className={`w-full rounded-2xl border px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm ${styles}`}
    >
      <div className="flex items-start sm:items-center gap-2.5">
        <Info className="w-4 h-4 mt-0.5 sm:mt-0 shrink-0 text-[#299DCC]" aria-hidden="true" />
        <div>
          <span className="font-semibold">{title}</span>
          {detail && <span className="block sm:inline sm:ml-2 text-xs text-zinc-600">{detail}</span>}
        </div>
      </div>
      <span
        className={`self-start sm:self-center shrink-0 inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider border ${badgeStyle}`}
      >
        Simulated
      </span>
    </div>
  );
}
