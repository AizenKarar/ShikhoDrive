import { Cpu, ShieldCheck } from "lucide-react";

export default function ModelCard({ model, selected = false, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect?.(model.id)}
      className={`w-full text-left rounded-2xl border p-4 transition-all ${
        selected
          ? "border-[#6F63C7] bg-indigo-50/60 ring-2 ring-[#6F63C7]/25"
          : "border-slate-200 bg-white hover:border-slate-300"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-[#6F63C7] shrink-0" aria-hidden="true" />
          <span className="font-bold text-sm text-[#10243B]">{model.name}</span>
        </div>
        <span className="shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-[#17324D]">
          {model.compute}
        </span>
      </div>
      <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{model.description}</p>
      <div className="mt-2.5 flex items-center gap-1.5 text-[11px] font-medium text-emerald-800">
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
        <span>{model.guardrail}</span>
      </div>
    </button>
  );
}
