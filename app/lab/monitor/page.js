"use client";

import { Suspense, useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import AppShell from "@/components/AppShell";
import TrainingProgress from "@/components/TrainingProgress";
import { TrainingCurveChart } from "@/components/MetricsPanel";
import { DATASETS } from "@/data/datasets";
import { MODEL_TEMPLATES } from "@/data/models";
import { SIMULATED_EPOCH_SERIES, SIMULATED_LOG_EVENTS } from "@/data/trainingRuns";
import {
  Play,
  RotateCcw,
  FastForward,
  XOctagon,
  AlertTriangle,
  ArrowRight,
  Terminal,
} from "lucide-react";

function TrainingMonitorInner() {
  const searchParams = useSearchParams();
  const datasetId = searchParams.get("dataset") || DATASETS[0].id;
  const modelId = searchParams.get("model") || MODEL_TEMPLATES[1].id;
  const epochsParam = Number(searchParams.get("epochs")) || 10;
  const imageSizeParam = searchParams.get("imageSize") || "224";
  const creditsParam = searchParams.get("credits") || "4";

  const dataset = DATASETS.find((d) => d.id === datasetId) || DATASETS[0];
  const model = MODEL_TEMPLATES.find((m) => m.id === modelId) || MODEL_TEMPLATES[1];

  // State sequence: 0 Submitted -> 1 Queued -> 2 Training -> 3 Completed
  const [stageIndex, setStageIndex] = useState(0);
  const [epochProgress, setEpochProgress] = useState(1);
  const [statusMode, setStatusMode] = useState("normal"); // normal | cancelled | failed
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying || statusMode !== "normal" || stageIndex === 3) return;

    const timer = setInterval(() => {
      if (stageIndex === 0) {
        setStageIndex(1);
      } else if (stageIndex === 1) {
        setStageIndex(2);
        setEpochProgress(2);
      } else if (stageIndex === 2) {
        setEpochProgress((prev) => {
          if (prev >= 10) {
            setStageIndex(3);
            setIsPlaying(false);
            return 10;
          }
          return prev + 2;
        });
      }
    }, 950);

    return () => clearInterval(timer);
  }, [isPlaying, statusMode, stageIndex]);

  const handleRestart = () => {
    setStatusMode("normal");
    setStageIndex(0);
    setEpochProgress(1);
    setIsPlaying(true);
  };

  const handleSkipToComplete = () => {
    setStatusMode("normal");
    setStageIndex(3);
    setEpochProgress(10);
    setIsPlaying(false);
  };

  const handleSimulateCancel = () => {
    setStatusMode("cancelled");
    setIsPlaying(false);
  };

  const handleSimulateFailure = () => {
    setStatusMode("failed");
    setIsPlaying(false);
  };

  const visibleLogs =
    statusMode === "cancelled"
      ? [
          ...SIMULATED_LOG_EVENTS.slice(0, 3),
          {
            step: 99,
            time: "00:05",
            tag: "CANCEL",
            text: "User cancelled simulated job. Reserved credits released back to balance.",
          },
        ]
      : statusMode === "failed"
      ? [
          ...SIMULATED_LOG_EVENTS.slice(0, 4),
          {
            step: 99,
            time: "00:09",
            tag: "FAULT",
            text: "Simulated worker interruption. Platform fault policy: 0 credits charged; safe retry available.",
          },
        ]
      : SIMULATED_LOG_EVENTS.filter((ev) => ev.step <= stageIndex + 1);

  return (
    <AppShell
      bannerTitle="Prototype simulation — no backend or ML worker connected"
      bannerDetail="Simulation — no model is being trained. Prewritten visual states demonstrate queue, training curves, logs, and cancellation/fault policy."
      variant="warning"
    >
      {/* Top Job Status + Demo Controls */}
      <TrainingProgress
        stageIndex={stageIndex}
        statusMode={statusMode}
        epochCurrent={Math.min(epochsParam, Math.round((epochProgress / 10) * epochsParam))}
        epochTotal={epochsParam}
      />

      <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#10243B] hover:bg-[#17324D] text-white text-xs font-semibold"
          >
            {isPlaying ? <RotateCcw className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            Replay Simulation
          </button>

          <button
            type="button"
            onClick={handleSkipToComplete}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#299DCC] hover:bg-[#1D7FA8] text-[#0B1929] text-xs font-bold"
          >
            <FastForward className="w-3.5 h-3.5" />
            Skip to Completed
          </button>

          <button
            type="button"
            onClick={handleSimulateCancel}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-semibold"
          >
            <XOctagon className="w-3.5 h-3.5" />
            Simulate Cancel
          </button>

          <button
            type="button"
            onClick={handleSimulateFailure}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-rose-300 bg-rose-50 hover:bg-rose-100 text-rose-900 text-xs font-semibold"
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            Simulate Worker Fault
          </button>
        </div>

        <Link
          href="/evaluation"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#6F63C7] hover:bg-[#5A4EB3] text-white text-xs sm:text-sm font-bold transition-colors"
        >
          Open Evaluation &amp; Analyzer
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>

      {/* Main Content + Right Rail per F5 */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-8 space-y-6">
          {/* Centre Chart */}
          <TrainingCurveChart
            series={SIMULATED_EPOCH_SERIES}
            visibleCount={stageIndex >= 2 ? epochProgress : 1}
          />

          {/* Bottom Event Log */}
          <div className="bg-[#0B1929] text-slate-200 rounded-2xl border border-slate-800 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Terminal className="w-4 h-4 text-[#299DCC]" aria-hidden="true" />
                Simulated Worker Event Log
              </h3>
              <span className="text-[11px] font-mono text-sky-300">
                Static Prewritten Logs
              </span>
            </div>

            <div className="space-y-2 font-mono text-xs max-h-64 overflow-y-auto pr-1">
              {visibleLogs.map((log, i) => (
                <div
                  key={`${log.time}-${i}`}
                  className="flex items-start gap-2.5 rounded-lg bg-[#10243B] px-3 py-2"
                >
                  <span className="text-slate-400 shrink-0">{log.time}</span>
                  <span className="px-1.5 py-0.5 rounded bg-[#17324D] text-[#299DCC] font-bold shrink-0">
                    [{log.tag}]
                  </span>
                  <span className="text-slate-200">{log.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Rail: Selected Dataset, Model & Limits */}
        <aside className="xl:col-span-4 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
            <h3 className="text-sm font-bold text-[#10243B] uppercase tracking-wide">
              Job Configuration Summary
            </h3>

            <dl className="space-y-2.5 text-sm">
              <div className="flex justify-between gap-2 py-1.5 border-b border-slate-100">
                <dt className="text-slate-500">Dataset</dt>
                <dd className="font-semibold text-[#10243B] text-right">{dataset.name}</dd>
              </div>
              <div className="flex justify-between gap-2 py-1.5 border-b border-slate-100">
                <dt className="text-slate-500">Model Template</dt>
                <dd className="font-semibold text-[#10243B] text-right">{model.name}</dd>
              </div>
              <div className="flex justify-between gap-2 py-1.5 border-b border-slate-100">
                <dt className="text-slate-500">Epoch Cap</dt>
                <dd className="font-mono font-semibold text-[#10243B]">{epochsParam} epochs</dd>
              </div>
              <div className="flex justify-between gap-2 py-1.5 border-b border-slate-100">
                <dt className="text-slate-500">Resolution</dt>
                <dd className="font-mono font-semibold text-[#10243B]">{imageSizeParam} × {imageSizeParam} px</dd>
              </div>
              <div className="flex justify-between gap-2 py-1.5 border-b border-slate-100">
                <dt className="text-slate-500">Credit Policy</dt>
                <dd className="font-semibold text-[#6F63C7]">
                  {statusMode === "normal"
                    ? `${creditsParam} credits (sim)`
                    : "0 charged (released)"}
                </dd>
              </div>
              <div className="flex justify-between gap-2 py-1.5">
                <dt className="text-slate-500">Hard Timeout</dt>
                <dd className="font-semibold text-[#10243B]">{model.timeoutLabel}</dd>
              </div>
            </dl>

            <div className="rounded-xl bg-sky-50 border border-sky-200 p-3.5 text-xs text-[#10243B] leading-relaxed">
              <strong>Architecture Plan (Post-Dec 11):</strong> Next.js API validates quota and dispatches an async JSON job to an isolated Python serverless worker—never training inside a web request.
            </div>

            {stageIndex === 3 && statusMode === "normal" && (
              <Link
                href="/evaluation?version=v2"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold transition-colors"
              >
                Inspect Results &amp; Analyzer
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </aside>
      </div>
    </AppShell>
  );
}

export default function TrainingMonitorPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#F4F7FA] text-sm text-slate-600">
          Loading Training Monitor simulation...
        </div>
      }
    >
      <TrainingMonitorInner />
    </Suspense>
  );
}
