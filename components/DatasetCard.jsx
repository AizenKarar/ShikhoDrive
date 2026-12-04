import { CheckCircle2, AlertTriangle, Database } from "lucide-react";

export default function DatasetCard({ dataset, selected = false, onSelect }) {
  const isHealthy = dataset.balanceStatus === "Balanced";

  return (
    <button
      type="button"
      onClick={() => onSelect?.(dataset.id)}
      className={`w-full text-left rounded-2xl border p-4 transition-all ${
        selected
          ? "border-[#299DCC] bg-sky-50/70 ring-2 ring-[#299DCC]/25"
          : "border-slate-200 bg-white hover:border-slate-300"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <Database className="w-4 h-4 text-[#299DCC] shrink-0" aria-hidden="true" />
          <span className="font-bold text-sm text-[#10243B]">{dataset.name}</span>
        </div>
        <span
          className={`shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
            isHealthy
              ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
              : "bg-amber-50 text-amber-800 border border-amber-200"
          }`}
        >
          {isHealthy ? (
            <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
          ) : (
            <AlertTriangle className="w-3 h-3" aria-hidden="true" />
          )}
          {dataset.balanceStatus}
        </span>
      </div>

      <p className="text-xs text-slate-600 mt-1.5">
        {dataset.totalImages} images • {dataset.classes.length} classes • {dataset.resolution} • Sample Data
      </p>
    </button>
  );
}
