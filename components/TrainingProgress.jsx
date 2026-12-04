"use client";

import { CheckCircle2, Clock, Loader2, XCircle, AlertTriangle } from "lucide-react";

const STAGES = [
  { key: "submitted", label: "Submitted", desc: "Quota & template verified" },
  { key: "queued", label: "Queued", desc: "Position #2 in worker pool" },
  { key: "training", label: "Training", desc: "Running bounded epochs" },
  { key: "completed", label: "Completed", desc: "Simulated artifact ready" },
];

export default function TrainingProgress({
  stageIndex = 0,
  statusMode = "normal", // normal | cancelled | failed
  epochCurrent = 10,
  epochTotal = 10,
}) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#299DCC]">
            Simulation — no model is being trained
          </span>
          <h2 className="text-lg font-bold text-[#10243B]">
            Job Lifecycle: <span className="font-mono text-sm text-[#6F63C7]">sim-job-205</span>
          </h2>
        </div>

        <div className="flex items-center gap-2">
          {statusMode === "cancelled" ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-900 border border-amber-200">
              <XCircle className="w-3.5 h-3.5" />
              Cancelled (Credits Released)
            </span>
          ) : statusMode === "failed" ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-900 border border-rose-200">
              <AlertTriangle className="w-3.5 h-3.5" />
              Simulated Worker Fault (0 Credits Charged)
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-50 text-[#17324D] border border-sky-200">
              {stageIndex === 3 ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <Loader2 className="w-3.5 h-3.5 text-[#299DCC] animate-spin" />
              )}
              {STAGES[stageIndex]?.label} {stageIndex === 2 ? `(Epoch ${epochCurrent}/${epochTotal})` : ""}
            </span>
          )}
        </div>
      </div>

      {/* Stepper */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {STAGES.map((st, idx) => {
          const done = statusMode === "normal" && (idx < stageIndex || stageIndex === 3);
          const active = statusMode === "normal" && idx === stageIndex && stageIndex < 3;
          return (
            <div
              key={st.key}
              className={`rounded-xl border p-3 transition-colors ${
                done
                  ? "bg-emerald-50/70 border-emerald-200"
                  : active
                  ? "bg-sky-50 border-[#299DCC] ring-2 ring-[#299DCC]/20"
                  : "bg-slate-50 border-slate-200 opacity-75"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#10243B]">
                  {idx + 1}. {st.label}
                </span>
                {done ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                ) : active ? (
                  <Loader2 className="w-4 h-4 text-[#299DCC] animate-spin shrink-0" />
                ) : (
                  <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                )}
              </div>
              <p className="text-[11px] text-slate-600 mt-1">{st.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
