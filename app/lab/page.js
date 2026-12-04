"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import AppShell from "@/components/AppShell";
import DatasetCard from "@/components/DatasetCard";
import ModelCard from "@/components/ModelCard";
import { DATASETS } from "@/data/datasets";
import { MODEL_TEMPLATES, HYPERPARAMETER_BOUNDS } from "@/data/models";
import { DEMO_LEARNER } from "@/data/dashboard";
import { calculateEstimatedCredits, getEstimatedDurationLabel } from "@/lib/labHelpers";
import {
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  Play,
  Lock,
  SlidersHorizontal,
  Sparkles,
  UploadCloud,
} from "lucide-react";

function ModelLabInner() {
  const searchParams = useSearchParams();
  const initialDataset = searchParams.get("dataset");

  const [datasetId, setDatasetId] = useState(
    DATASETS.some((d) => d.id === initialDataset) ? initialDataset : DATASETS[0].id
  );
  const [modelId, setModelId] = useState(MODEL_TEMPLATES[1].id);
  const [epochs, setEpochs] = useState(10);
  const [imageSize, setImageSize] = useState(224);
  const [augmentation, setAugmentation] = useState(true);
  const [split, setSplit] = useState("80/20");
  const [showUploadNotice, setShowUploadNotice] = useState(false);

  const selectedDataset = DATASETS.find((d) => d.id === datasetId) || DATASETS[0];
  const selectedModel = MODEL_TEMPLATES.find((m) => m.id === modelId) || MODEL_TEMPLATES[0];

  const estimatedCredits = calculateEstimatedCredits({
    dataset: selectedDataset,
    modelTemplate: selectedModel,
    epochs,
    imageSize,
    augmentation,
  });
  const estDuration = getEstimatedDurationLabel({
    modelTemplate: selectedModel,
    epochs,
    imageSize,
  });

  const monitorHref = `/lab/monitor?dataset=${encodeURIComponent(
    selectedDataset.id
  )}&model=${encodeURIComponent(selectedModel.id)}&epochs=${epochs}&imageSize=${imageSize}&aug=${
    augmentation ? "1" : "0"
  }&credits=${estimatedCredits}`;

  const maxClassCount = Math.max(...selectedDataset.classes.map((c) => c.count));

  return (
    <AppShell
      bannerTitle="AI Model Lab — Simulated Training Environment"
      bannerDetail="Select a curated dataset, approved model template, and safe hyperparameter ranges."
    >
      {/* Top Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#10243B]">
            Guided AI Model Lab
          </h1>
          <p className="text-sm text-slate-600">
            Configure a bounded image classification run. Unrestricted notebooks and arbitrary scripts are intentionally disabled.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#10243B] text-white text-xs font-semibold self-start">
          <Lock className="w-3.5 h-3.5 text-[#299DCC]" aria-hidden="true" />
          Guardrails Active • Whitelist Templates Only
        </span>
      </div>

      {/* 3-Column Model Lab Layout per F5 */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left Rail: Dataset / Model / Safe Controls */}
        <div className="xl:col-span-4 space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-[#10243B] uppercase tracking-wide">
                1. Curated Sample Datasets
              </h2>
              <button
                type="button"
                onClick={() => setShowUploadNotice((prev) => !prev)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#6F63C7] hover:underline"
              >
                <UploadCloud className="w-3.5 h-3.5" aria-hidden="true" />
                Upload Info
              </button>
            </div>

            {showUploadNotice && (
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-950">
                <strong>Simulated Lab Note:</strong> Custom dataset uploads are disabled in this preview. Choose one of the curated sample datasets below.
              </div>
            )}

            <div className="space-y-2.5">
              {DATASETS.map((ds) => (
                <DatasetCard
                  key={ds.id}
                  dataset={ds}
                  selected={ds.id === datasetId}
                  onSelect={setDatasetId}
                />
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
            <h2 className="text-sm font-bold text-[#10243B] uppercase tracking-wide">
              2. Approved Model Template
            </h2>
            <div className="space-y-2.5">
              {MODEL_TEMPLATES.map((tpl) => (
                <ModelCard
                  key={tpl.id}
                  model={tpl}
                  selected={tpl.id === modelId}
                  onSelect={setModelId}
                />
              ))}
            </div>
          </div>

          {/* Bounded Safe Hyperparameters */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-[#10243B] uppercase tracking-wide flex items-center gap-1.5">
                <SlidersHorizontal className="w-4 h-4 text-[#299DCC]" aria-hidden="true" />
                3. Bounded Settings
              </h2>
              <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                Safe Ranges
              </span>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-[#10243B] mb-1">
                <label htmlFor="epochs-range">Training Epochs</label>
                <span className="font-mono text-[#299DCC]">{epochs} / {HYPERPARAMETER_BOUNDS.epochs.max}</span>
              </div>
              <input
                id="epochs-range"
                type="range"
                min={HYPERPARAMETER_BOUNDS.epochs.min}
                max={HYPERPARAMETER_BOUNDS.epochs.max}
                step={HYPERPARAMETER_BOUNDS.epochs.step}
                value={epochs}
                onChange={(e) => setEpochs(Number(e.target.value))}
                className="w-full accent-[#299DCC]"
              />
              <p className="text-[11px] text-slate-500 mt-0.5">
                {HYPERPARAMETER_BOUNDS.epochs.safeNote}
              </p>
            </div>

            <div>
              <span className="block text-xs font-semibold text-[#10243B] mb-1.5">
                Input Resolution Preset
              </span>
              <div className="grid grid-cols-2 gap-2">
                {HYPERPARAMETER_BOUNDS.imageSizes.map((sz) => (
                  <button
                    key={sz.value}
                    type="button"
                    onClick={() => setImageSize(sz.value)}
                    className={`p-2.5 rounded-xl border text-left transition-colors ${
                      imageSize === sz.value
                        ? "border-[#299DCC] bg-sky-50 text-[#10243B]"
                        : "border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <p className="text-xs font-bold">{sz.label}</p>
                    <p className="text-[10px] text-slate-500">{sz.note}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <div>
                <label htmlFor="aug-toggle" className="text-xs font-semibold text-[#10243B] block">
                  Safe Data Augmentation
                </label>
                <span className="text-[11px] text-slate-500">
                  Horizontal flip + mild brightness jitter
                </span>
              </div>
              <input
                id="aug-toggle"
                type="checkbox"
                checked={augmentation}
                onChange={(e) => setAugmentation(e.target.checked)}
                className="w-4 h-4 accent-[#299DCC]"
              />
            </div>

            <div>
              <label htmlFor="split-select" className="block text-xs font-semibold text-[#10243B] mb-1">
                Train / Validation Split
              </label>
              <select
                id="split-select"
                value={split}
                onChange={(e) => setSplit(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-[#10243B] bg-white"
              >
                {HYPERPARAMETER_BOUNDS.splits.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Main Center Area: Sample Dataset Preview & Dataset Coach */}
        <div className="xl:col-span-5 space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#299DCC]">
                  Sample Dataset Preview
                </span>
                <h2 className="text-lg font-bold text-[#10243B]">{selectedDataset.name}</h2>
                <p className="text-xs text-[#6F63C7] font-medium">{selectedDataset.nameBn}</p>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-[#10243B]">
                  Quality Score: {selectedDataset.qualityScore}/100
                </span>
              </div>
            </div>

            {/* Class Distribution Bars */}
            <div className="space-y-2.5 pt-2">
              <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
                Class Distribution ({selectedDataset.totalImages} total sample images)
              </p>
              {selectedDataset.classes.map((cls) => {
                const widthPct = Math.round((cls.count / maxClassCount) * 100);
                return (
                  <div key={cls.name} className="space-y-1">
                    <div className="flex items-center justify-between text-xs font-medium">
                      <span className="text-[#10243B]">{cls.name}</span>
                      <span className="font-mono text-slate-600">{cls.count} imgs</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{ width: `${widthPct}%`, backgroundColor: cls.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Sample Image Tiles (Vector placeholders with explicit Sample Data badge) */}
            <div className="pt-2">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
                  Sample Visual Tiles
                </p>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                  Sample Data
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {selectedDataset.sampleTiles.map((tile) => (
                  <div
                    key={tile.label}
                    className={`rounded-xl border p-3 ${tile.tint}`}
                  >
                    <p className="text-[11px] font-bold">{tile.classTag}</p>
                    <p className="text-xs opacity-85 mt-0.5">{tile.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Deterministic Dataset Coach */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#10243B] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#6F63C7]" aria-hidden="true" />
                Dataset Coach (Deterministic Checks)
              </h3>
              <span className="text-[11px] text-slate-500">Pre-run validation preview</span>
            </div>

            <div className="space-y-2">
              {selectedDataset.checks.map((chk) => (
                <div
                  key={chk.label}
                  className="flex items-start gap-2.5 rounded-xl bg-[#F4F7FA] p-3 text-xs"
                >
                  {chk.status === "pass" ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="font-semibold text-[#10243B]">{chk.label}</p>
                    <p className="text-slate-600">{chk.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-3 text-xs text-[#10243B] leading-relaxed">
              <strong>Coach Note: </strong>
              {selectedDataset.coachNote}
            </div>
          </div>
        </div>

        {/* Right Panel: Training Budget, Limits & Run Action */}
        <div className="xl:col-span-3 space-y-5">
          <div className="bg-gradient-to-br from-[#F0F9FF] via-white to-[#EEF2FF] text-[#10243B] rounded-2xl p-5 space-y-4 border border-sky-200 shadow-xs">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#0284C7]">
                Training Budget &amp; Guardrails
              </span>
              <h2 className="font-display text-lg font-bold mt-0.5">Estimated Job Cost</h2>
            </div>

            <div className="rounded-xl bg-white border border-sky-100 p-4 space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Estimated Charge</span>
                <span className="text-xl font-extrabold text-[#0284C7]">
                  {estimatedCredits} credits
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span>Demo Balance</span>
                <span>{DEMO_LEARNER.creditsRemaining} credits left</span>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span>Est. Duration</span>
                <span>{estDuration}</span>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span>Timeout Guard</span>
                <span>{selectedModel.timeoutLabel}</span>
              </div>
            </div>

            <div className="text-xs text-slate-600 space-y-1.5 leading-relaxed">
              <p>• Concurrent jobs cap: 1 active / 2 queued</p>
              <p>• Split: {split} • Image Size: {imageSize}px</p>
              <p>• Augmentation: {augmentation ? "Enabled" : "Off"}</p>
            </div>

            <Link
              href={monitorHref}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-sm transition-colors shadow-xs"
            >
              <Play className="w-4 h-4" aria-hidden="true" />
              Run training demo
            </Link>

            <p className="text-[11px] text-center text-slate-500">
              Prototype simulation — no backend or ML worker connected.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-2 text-xs text-slate-600">
            <div className="flex items-center gap-1.5 font-bold text-[#10243B]">
              <ShieldAlert className="w-4 h-4 text-[#6F63C7]" aria-hidden="true" />
              Why no raw Python shell?
            </div>
            <p className="leading-relaxed">
              To protect students from setup failures and protect platform margins, Stage 1 &amp; MVP allow only vetted model recipes, bounded epochs, and sanitized image formats.
            </p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

export default function ModelLabPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#F4F7FA] text-sm text-slate-600">
          Loading Model Lab preview...
        </div>
      }
    >
      <ModelLabInner />
    </Suspense>
  );
}
