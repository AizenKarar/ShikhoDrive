"use client";

import { useState } from "react";
import Link from "next/link";
import { MODEL_VERSIONS } from "@/data/trainingRuns";
import { formatPercent } from "@/lib/formatters";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  FlaskConical,
  GitCompare,
  Languages,
  Lightbulb,
  MessageSquareText,
  Search,
  Sparkles,
  XCircle,
} from "lucide-react";

const DIAGNOSIS_STEPS = [
  {
    id: "metrics",
    stepNum: "01",
    shortTitle: "Receives training & testing metrics",
    title: "1. Receives Training & Testing Metrics",
    subtitle: "Ingests accuracy, loss curves, and generalization gap automatically",
    icon: Activity,
  },
  {
    id: "mistakes",
    stepNum: "02",
    shortTitle: "Examines wrong predictions & dataset info",
    title: "2. Examines Incorrect Predictions & Dataset Info",
    subtitle: "Inspects confusion matrix off-diagonals and raw dataset characteristics",
    icon: Search,
  },
  {
    id: "reasons",
    stepNum: "03",
    shortTitle: "Identifies possible reasons for poor performance",
    title: "3. Identifies Possible Reasons for Poor Performance",
    subtitle: "Connects specific class errors with loss-curve behavior",
    icon: AlertTriangle,
  },
  {
    id: "explain",
    stepNum: "04",
    shortTitle: "Explains those reasons in simple language",
    title: "4. Explains Those Reasons in Simple Language",
    subtitle: "Translates diagnostics into clear Bangla or English guidance",
    icon: MessageSquareText,
  },
  {
    id: "recommend",
    stepNum: "05",
    shortTitle: "Recommends a specific experiment",
    title: "5. Recommends a Specific Experiment",
    subtitle: "Proposes exact template, augmentation, and epoch changes",
    icon: Lightbulb,
  },
  {
    id: "compare",
    stepNum: "06",
    shortTitle: "Compares results after student retrains",
    title: "6. Compares Results After Student Retrains",
    subtitle: "Verifies before-and-after metrics so the student sees what improved",
    icon: GitCompare,
  },
];

export default function ModelDiagnosisAssistant({
  onSelectVersion,
  showEvaluationLink = true,
}) {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [lang, setLang] = useState("en");

  const v1 = MODEL_VERSIONS.v1;
  const v2 = MODEL_VERSIONS.v2;
  const v1WrongExamples = v1.examples.filter((ex) => !ex.isCorrect);
  const activeStep = DIAGNOSIS_STEPS[activeStepIdx];
  const ActiveIcon = activeStep.icon;

  const handleStepClick = (idx) => {
    setActiveStepIdx(idx);
    if (onSelectVersion) {
      onSelectVersion(idx === 5 ? "v2" : "v1");
    }
  };

  const handleSimulateRetrain = () => {
    setActiveStepIdx(5);
    if (onSelectVersion) {
      onSelectVersion("v2");
    }
  };

  return (
    <div className="rounded-3xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0F172A] text-[#091526] dark:text-slate-100 p-6 sm:p-10 space-y-8 shadow-md">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div className="space-y-2 max-w-3xl">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-950/60 border border-sky-300 dark:border-sky-700 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0369A1] dark:text-sky-300">
            <Sparkles className="w-3.5 h-3.5 text-[#0284C7] dark:text-sky-400" aria-hidden="true" />
            AI-Powered Model Diagnosis &amp; Learning Assistant
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#091526] dark:text-white">
            More than a Q&amp;A chatbot — an AI with a clear diagnostic job.
          </h2>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            When a student finishes training a model, ShikhoDrive&apos;s AI runs a structured 6-step diagnosis grounded in their actual run metrics, misclassified samples, and dataset metadata (shown below using simulated{" "}
            <span className="font-mono font-bold text-[#0284C7] dark:text-sky-400">v1 → v2</span> sample runs).
          </p>
        </div>

        <div className="flex items-center gap-2 self-start lg:self-auto shrink-0">
          <button
            type="button"
            onClick={() => setLang("en")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
              lang === "en"
                ? "bg-[#0284C7] text-white border-[#0284C7]"
                : "bg-slate-50 text-slate-800 border-slate-300 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700"
            }`}
          >
            <Languages className="w-3.5 h-3.5" aria-hidden="true" />
            English
          </button>
          <button
            type="button"
            onClick={() => setLang("bn")}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
              lang === "bn"
                ? "bg-[#4F46E5] text-white border-[#4F46E5]"
                : "bg-slate-50 text-slate-800 border-slate-300 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700"
            }`}
          >
            বাংলা + Tech Terms
          </button>
        </div>
      </div>

      {/* 6-Step Interactive Workflow */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: 6 numbered steps */}
        <div className="lg:col-span-5 space-y-2.5">
          {DIAGNOSIS_STEPS.map((step, idx) => {
            const StepIcon = step.icon;
            const active = idx === activeStepIdx;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => handleStepClick(idx)}
                className={`w-full text-left rounded-2xl border-2 px-4 py-3.5 transition-all flex items-center gap-3.5 ${
                  active
                    ? "border-[#0284C7] bg-sky-50 dark:bg-sky-950/50 shadow-sm ring-1 ring-sky-200 dark:ring-sky-800"
                    : "border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 hover:bg-white dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600"
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 font-mono text-xs font-bold ${
                    active
                      ? "bg-[#0284C7] text-white"
                      : "bg-white dark:bg-slate-800 text-[#0369A1] dark:text-sky-300 border border-slate-300 dark:border-slate-700"
                  }`}
                >
                  {step.stepNum}
                </div>
                <div className="min-w-0 flex-1">
                  <p
                    className={`text-sm font-bold leading-snug ${
                      active ? "text-[#091526] dark:text-white" : "text-slate-800 dark:text-slate-200"
                    }`}
                  >
                    {step.shortTitle}
                  </p>
                </div>
                <StepIcon
                  className={`w-4 h-4 shrink-0 ${
                    active ? "text-[#0284C7] dark:text-sky-400" : "text-slate-500 dark:text-slate-400"
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        {/* Right: Active Step Live Output Panel */}
        <div className="lg:col-span-7 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-[#0B1221] p-5 sm:p-7 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            {/* Step header */}
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#0284C7] font-semibold">
                  <ActiveIcon className="w-4 h-4" aria-hidden="true" />
                  <span>Assistant Stage {activeStep.stepNum} of 06</span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#10243B]">
                  {activeStep.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500">{activeStep.subtitle}</p>
              </div>
              <span className="shrink-0 px-2.5 py-1 rounded-full bg-sky-50 border border-sky-200 text-[10px] font-mono text-[#0369A1] font-semibold">
                Simulated Data
              </span>
            </div>

            {/* Step-specific structured evidence */}
            {activeStep.id === "metrics" && (
              <div className="space-y-4">
                <p className="text-sm text-slate-600 leading-relaxed">
                  Loaded completed baseline run <span className="font-mono font-semibold text-[#10243B]">{v1.label}</span> ({v1.epochs} epochs). The assistant immediately flags a{" "}
                  <span className="text-amber-700 font-semibold">12-point gap</span> between training and validation accuracy.
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                    <p className="text-[11px] font-mono text-slate-500">Train Acc</p>
                    <p className="font-display text-2xl font-bold text-[#10243B] mt-1">
                      {formatPercent(v1.trainAcc)}
                    </p>
                  </div>
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5">
                    <p className="text-[11px] font-mono text-amber-800">Test / Val Acc</p>
                    <p className="font-display text-2xl font-bold text-amber-700 mt-1">
                      {formatPercent(v1.valAcc)}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                    <p className="text-[11px] font-mono text-slate-500">Val Loss</p>
                    <p className="font-display text-2xl font-bold text-[#10243B] mt-1">{v1.valLoss}</p>
                  </div>
                  <div className="rounded-xl border border-rose-200 bg-rose-50 p-3.5">
                    <p className="text-[11px] font-mono text-rose-700">Overfit Gap</p>
                    <p className="font-display text-2xl font-bold text-rose-700 mt-1">+12 pts</p>
                  </div>
                </div>
              </div>
            )}

            {activeStep.id === "mistakes" && (
              <div className="space-y-4">
                <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-slate-700">
                    <strong className="text-[#10243B]">Dataset Inspected:</strong> {v1.datasetName} (3 classes, single-angle indoor lighting)
                  </span>
                  <span className="font-mono font-semibold text-[#0284C7]">
                    11 / 17 errors = Plastic ↔ Paper
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {v1WrongExamples.map((ex) => (
                    <div
                      key={ex.id}
                      className="rounded-xl border border-rose-200 bg-rose-50/60 p-4 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#10243B]">{ex.title}</span>
                        <XCircle className="w-4 h-4 text-rose-600 shrink-0" aria-hidden="true" />
                      </div>
                      <p className="text-xs text-rose-800">
                        True: <strong>{ex.trueLabel}</strong> → Predicted:{" "}
                        <strong>{ex.predictedLabel}</strong> ({ex.confidence})
                      </p>
                      <p className="text-xs text-slate-600 leading-relaxed">{ex.reason}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeStep.id === "reasons" && (
              <div className="space-y-3">
                {[
                  {
                    tag: "Primary Cause · 65% of errors",
                    title: "Lighting glare washes out transparent plastic bottles",
                    detail:
                      "6 of 25 Plastic Bottles were predicted as Paper Cups because bright desk reflections turn clear PET bottles into bright white regions.",
                  },
                  {
                    tag: "Generalization Signal",
                    title: "Mild overfitting after Epoch 6",
                    detail:
                      "Training loss kept dropping (0.43 → 0.31), while validation loss flattened (0.65 → 0.62)—meaning the model started memorizing training backgrounds.",
                  },
                  {
                    tag: "Feature Capacity",
                    title: "Low input resolution (96px) loses rim & cap textures",
                    detail:
                      "The small CPU preset blurs matte paper rims and screw-cap ridges, making crushed cups look identical to crumpled bottles.",
                  },
                ].map((cause) => (
                  <div
                    key={cause.title}
                    className="rounded-xl border border-slate-200 bg-[#F8FBFF] p-4 space-y-1"
                  >
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#0284C7] font-semibold">
                      {cause.tag}
                    </span>
                    <p className="text-sm font-bold text-[#10243B]">{cause.title}</p>
                    <p className="text-xs text-slate-600 leading-relaxed">{cause.detail}</p>
                  </div>
                ))}
              </div>
            )}

            {activeStep.id === "explain" && (
              <div className="space-y-4">
                <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#4F46E5]">
                      {lang === "bn"
                        ? "সহজ ভাষায় AI ব্যাখ্যা (বাংলা + Tech Terms)"
                        : "Plain-Language Explanation for the Student"}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base text-[#10243B] leading-relaxed">
                    {lang === "bn"
                      ? "তোমার মডেল নষ্ট হয়নি—বরং এটি পরিবেশের আলোর ওপর বেশি নির্ভর করে ফেলেছে। ডেস্কের উজ্জ্বল আলোয় স্বচ্ছ প্লাস্টিক বোতল সাদা দেখায়, তাই মডেল সেগুলোকে কাগজের কাপ ভেবে ভুল করছে। পাশাপাশি Epoch 6-এর পর মডেল নতুন সাধারণ নিয়ম না শিখে ট্রেনিং ছবিগুলো মুখস্থ করতে শুরু করেছে।"
                      : "Your model isn't broken—it learned a shortcut based on brightness. Overhead desk glare makes clear plastic bottles look bright white, so the model mistakes them for paper cups. After Epoch 6, it also started memorizing your training photos instead of learning bottle caps and paper textures."}
                  </p>
                </div>
                <p className="text-xs text-slate-500">
                  {lang === "bn"
                    ? "মূল বার্তা: বড় ডেটা বা বেশি Epoch নয়—ভালো Resolution ও Brightness Augmentation-ই এখানে আসল সমাধান।"
                    : "Key takeaway: Blindly adding more epochs won't fix lighting glare—higher detail + lighting augmentation will."}
                </p>
              </div>
            )}

            {activeStep.id === "recommend" && (
              <div className="space-y-4">
                <p className="text-sm text-slate-600 leading-relaxed">
                  {v1.analyzer.recommendation}
                </p>
                <div className="rounded-xl border border-sky-200 bg-sky-50/75 p-4 space-y-2.5">
                  <p className="text-xs font-mono uppercase tracking-wider text-[#0284C7] font-bold">
                    Recommended v2 Experiment Diff
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div className="rounded-lg bg-white border border-sky-100 p-3">
                      <span className="text-slate-500 block">Template</span>
                      <span className="text-[#10243B] font-semibold mt-0.5 block">
                        MobileNetV2 (224px)
                      </span>
                    </div>
                    <div className="rounded-lg bg-white border border-sky-100 p-3">
                      <span className="text-slate-500 block">Augmentation</span>
                      <span className="text-[#10243B] font-semibold mt-0.5 block">
                        Flip + Brightness Jitter
                      </span>
                    </div>
                    <div className="rounded-lg bg-white border border-sky-100 p-3">
                      <span className="text-slate-500 block">Budget</span>
                      <span className="text-[#10243B] font-semibold mt-0.5 block">
                        10 Epochs · 4 Credits
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleSimulateRetrain}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-xs sm:text-sm transition-colors shadow-xs"
                  >
                    Simulate Retrain &amp; Compare (Step 6)
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <Link
                    href="/lab"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-[#4F46E5] text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <FlaskConical className="w-4 h-4" aria-hidden="true" />
                    Configure in Model Lab
                  </Link>
                </div>
              </div>
            )}

            {activeStep.id === "compare" && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-emerald-700 text-xs font-semibold">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    Retrain verified: Plastic ↔ Paper errors dropped from 11 mistakes (v1) to 4 mistakes (v2).
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/75 p-3.5">
                    <p className="text-[11px] font-mono text-slate-600">Val Accuracy</p>
                    <p className="text-xs text-slate-400 mt-1 line-through">76%</p>
                    <p className="font-display text-2xl font-bold text-emerald-700">89%</p>
                    <p className="text-[11px] font-mono text-emerald-700">+13 pts</p>
                  </div>
                  <div className="rounded-xl border border-sky-200 bg-sky-50/60 p-3.5">
                    <p className="text-[11px] font-mono text-slate-600">Val Loss</p>
                    <p className="text-xs text-slate-400 mt-1 line-through">0.62</p>
                    <p className="font-display text-2xl font-bold text-[#10243B]">0.34</p>
                    <p className="text-[11px] font-mono text-[#0284C7]">-0.28 better</p>
                  </div>
                  <div className="rounded-xl border border-sky-200 bg-sky-50/60 p-3.5">
                    <p className="text-[11px] font-mono text-slate-600">Overfit Gap</p>
                    <p className="text-xs text-slate-400 mt-1 line-through">12 pts</p>
                    <p className="font-display text-2xl font-bold text-[#10243B]">4 pts</p>
                    <p className="text-[11px] font-mono text-[#0284C7]">-8 pts gap</p>
                  </div>
                  <div className="rounded-xl border border-indigo-200 bg-indigo-50/60 p-3.5">
                    <p className="text-[11px] font-mono text-slate-600">Bottle ↔ Cup</p>
                    <p className="text-xs text-slate-400 mt-1 line-through">11 errors</p>
                    <p className="font-display text-2xl font-bold text-[#10243B]">4 errors</p>
                    <p className="text-[11px] font-mono text-emerald-700">-64% fewer</p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {lang === "bn"
                    ? "ফলাফল তুলনা: 224px MobileNetV2 এবং Brightness Augmentation যোগ করার পর গ্লেয়ার-জনিত ভুল ৬৪% কমেছে এবং মডেলটি এখন WorkLab প্রজেক্টের জন্য প্রস্তুত।"
                    : v2.analyzer.summary}
                </p>
              </div>
            )}
          </div>

          {/* Bottom step controls */}
          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={activeStepIdx === 0}
                onClick={() => handleStepClick(Math.max(0, activeStepIdx - 1))}
                className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none transition-colors"
              >
                Previous Step
              </button>
              <button
                type="button"
                onClick={() =>
                  handleStepClick((activeStepIdx + 1) % DIAGNOSIS_STEPS.length)
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#10243B] text-white hover:bg-[#17324D] text-xs font-bold transition-colors"
              >
                {activeStepIdx === DIAGNOSIS_STEPS.length - 1
                  ? "Restart Step 1"
                  : "Next Diagnostic Step"}
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            {showEvaluationLink && (
              <Link
                href="/evaluation"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] hover:text-[#0369A1]"
              >
                <BarChart3 className="w-3.5 h-3.5" aria-hidden="true" />
                Open Full Evaluation &amp; Confusion Matrix
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
