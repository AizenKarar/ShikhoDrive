"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import AppShell from "@/components/AppShell";
import { TrainingCurveChart, ConfusionMatrixTable } from "@/components/MetricsPanel";
import { MODEL_VERSIONS, UNSEEN_TEST_SAMPLES } from "@/data/trainingRuns";
import { formatPercent } from "@/lib/formatters";
import {
  CheckCircle2,
  XCircle,
  Sparkles,
  ArrowRight,
  BookmarkCheck,
  MessageSquareText,
  FlaskConical,
  Image as ImageIcon,
} from "lucide-react";

function EvaluationInner() {
  const searchParams = useSearchParams();
  const initialVer = searchParams.get("version") === "v1" ? "v1" : "v2";

  const [versionKey, setVersionKey] = useState(initialVer);
  const [selectedSampleId, setSelectedSampleId] = useState(UNSEEN_TEST_SAMPLES[0].id);
  const [predictionShown, setPredictionShown] = useState(true);
  const [savedToPortfolio, setSavedToPortfolio] = useState(false);

  const current = MODEL_VERSIONS[versionKey] || MODEL_VERSIONS.v2;
  const activeSample =
    UNSEEN_TEST_SAMPLES.find((s) => s.id === selectedSampleId) || UNSEEN_TEST_SAMPLES[0];
  const samplePred =
    versionKey === "v1" ? activeSample.v1Prediction : activeSample.v2Prediction;

  return (
    <AppShell
      bannerTitle="Model Evaluation & Analyzer — Simulated Sample Results"
      bannerDetail="Switch between simulated v1 (baseline) and v2 (improved) versions to inspect confusion matrices, unseen test predictions, and Analyzer recommendations."
    >
      {/* Version Switcher Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#299DCC]">
            Experiment Version Comparison (Static Sample Data)
          </span>
          <h1 className="text-2xl font-extrabold text-[#10243B] mt-0.5">
            {current.label}
          </h1>
          <p className="text-xs text-slate-600 mt-1">
            {current.datasetName} • {current.templateName} • {current.epochs} epochs
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {["v1", "v2"].map((ver) => (
            <button
              key={ver}
              type="button"
              onClick={() => setVersionKey(ver)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-colors ${
                versionKey === ver
                  ? "bg-[#10243B] text-white border-[#10243B]"
                  : "bg-slate-50 text-[#10243B] border-slate-200 hover:bg-slate-100"
              }`}
            >
              {ver === "v1" ? "v1 Baseline (76%)" : "v2 Augmented (89%)"}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-4">
          <p className="text-xs text-slate-500 font-semibold">Validation Accuracy (Sim)</p>
          <p className="text-2xl font-extrabold text-[#10243B] mt-1">
            {formatPercent(current.valAcc)}
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Train: {formatPercent(current.trainAcc)}
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4">
          <p className="text-xs text-slate-500 font-semibold">Validation Loss (Sim)</p>
          <p className="text-2xl font-extrabold text-[#10243B] mt-1">{current.valLoss}</p>
          <p className="text-[11px] text-slate-500 mt-0.5">Cross-entropy sample</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4">
          <p className="text-xs text-slate-500 font-semibold">Macro Precision / Recall</p>
          <p className="text-2xl font-extrabold text-[#10243B] mt-1">
            {current.precision} / {current.recall}
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5">F1 Score: {current.f1}</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4">
          <p className="text-xs text-slate-500 font-semibold">Simulated Credits Used</p>
          <p className="text-2xl font-extrabold text-[#6F63C7] mt-1">
            {current.creditsCharged} credits
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5">Metered template cost</p>
        </div>
      </section>

      {/* Evidence-Based Model Analyzer */}
      <section className="bg-gradient-to-br from-[#10243B] to-[#17324D] text-white rounded-2xl p-6 space-y-4 border border-[#299DCC]/30">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#299DCC]">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            Model Analyzer (Evidence-Grounded Explanation — Simulated)
          </span>
          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/10 text-sky-200">
            Not a generic LLM wrapper
          </span>
        </div>

        <h2 className="text-xl font-bold">{current.analyzer.headline}</h2>
        <p className="text-sm text-slate-200 leading-relaxed">{current.analyzer.summary}</p>

        <ul className="space-y-1.5 text-xs sm:text-sm text-sky-100">
          {current.analyzer.evidenceBullets.map((b) => (
            <li key={b} className="flex items-start gap-2">
              <span className="text-[#299DCC] font-bold">•</span>
              <span>{b}</span>
            </li>
          ))}
        </ul>

        <div className="rounded-xl bg-[#10243B] border border-[#299DCC]/40 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="text-xs sm:text-sm">
            <span className="font-bold text-[#299DCC] block mb-0.5">Recommended Next Experiment:</span>
            <span className="text-slate-200">{current.analyzer.recommendation}</span>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Link
              href="/lab"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#299DCC] hover:bg-[#1D7FA8] text-[#0B1929] text-xs font-bold"
            >
              <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
              Improve &amp; Re-run
            </Link>
            <Link
              href="/tutor"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#6F63C7] hover:bg-[#5A4EB3] text-white text-xs font-bold"
            >
              <MessageSquareText className="w-3.5 h-3.5" aria-hidden="true" />
              Ask Tutor Preview
            </Link>
          </div>
        </div>
      </section>

      {/* Chart + Confusion Matrix */}
      <section className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <TrainingCurveChart series={current.curve} />
        <ConfusionMatrixTable
          classes={current.classes}
          matrix={current.confusionMatrix}
        />
      </section>

      {/* Simulated Unseen Image Inference Tester */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-[#10243B]">
              Test an Unseen Sample Image (Simulated Inference)
            </h2>
            <p className="text-xs text-slate-500">
              Select a preloaded unseen test photo to preview how {versionKey} classifies it (static mock response).
            </p>
          </div>
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
            Simulated Output
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {UNSEEN_TEST_SAMPLES.map((sample) => (
            <button
              key={sample.id}
              type="button"
              onClick={() => {
                setSelectedSampleId(sample.id);
                setPredictionShown(true);
              }}
              className={`text-left rounded-xl border p-3.5 transition-colors ${
                selectedSampleId === sample.id
                  ? "border-[#299DCC] bg-sky-50/70"
                  : "border-slate-200 hover:bg-slate-50"
              }`}
            >
              <div className="flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-[#299DCC] shrink-0" aria-hidden="true" />
                <span className="text-sm font-bold text-[#10243B]">{sample.name}</span>
              </div>
              <p className="text-xs text-slate-600 mt-1">{sample.description}</p>
            </button>
          ))}
        </div>

        {predictionShown && (
          <div className="rounded-xl bg-[#F4F7FA] border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-500 uppercase">
                Simulated Prediction ({versionKey.toUpperCase()})
              </p>
              <p className="text-base font-bold text-[#10243B]">
                Predicted Class: <span className="text-[#299DCC]">{samplePred.label}</span>{" "}
                <span className="font-mono text-sm text-[#6F63C7]">({samplePred.confidence} confidence)</span>
              </p>
              <p className="text-xs text-slate-600">{samplePred.note}</p>
            </div>

            <button
              type="button"
              onClick={() => setSavedToPortfolio(true)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors shrink-0 ${
                savedToPortfolio
                  ? "bg-emerald-600 text-white"
                  : "bg-[#10243B] hover:bg-[#17324D] text-white"
              }`}
            >
              <BookmarkCheck className="w-4 h-4" aria-hidden="true" />
              {savedToPortfolio ? "Saved to Demo Portfolio (Browser State)" : "Save Model to Portfolio"}
            </button>
          </div>
        )}
      </section>

      {/* Correct & Wrong Examples Gallery */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <h2 className="text-lg font-bold text-[#10243B]">
          Validation Example Gallery (Correct &amp; Misclassified Samples)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {current.examples.map((ex) => (
            <div
              key={ex.id}
              className={`rounded-xl border p-4 space-y-2 ${
                ex.isCorrect
                  ? "border-emerald-200 bg-emerald-50/40"
                  : "border-rose-200 bg-rose-50/40"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-sm text-[#10243B]">{ex.title}</span>
                {ex.isCorrect ? (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                    <CheckCircle2 className="w-4 h-4" /> Correct ({ex.confidence})
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700">
                    <XCircle className="w-4 h-4" /> Misclassified ({ex.confidence})
                  </span>
                )}
              </div>

              <p className="text-xs text-slate-700">
                <strong>Actual:</strong> {ex.trueLabel} • <strong>Predicted:</strong>{" "}
                {ex.predictedLabel}
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">{ex.reason}</p>
            </div>
          ))}
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100">
          <span className="text-xs text-slate-500">
            Next demo step: connect your model insight to a guided hardware or campus project.
          </span>
          <Link
            href="/worklab/ai-smart-car"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#10243B] hover:bg-[#17324D] text-white text-sm font-semibold"
          >
            Explore AI Smart Car Kit in WorkLab
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </AppShell>
  );
}

export default function EvaluationPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#F4F7FA] text-sm text-slate-600">
          Loading Model Evaluation preview...
        </div>
      }
    >
      <EvaluationInner />
    </Suspense>
  );
}
