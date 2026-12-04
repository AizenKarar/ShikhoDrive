import Link from "next/link";
import AppShell from "@/components/AppShell";
import TutorPanel from "@/components/TutorPanel";
import { ArrowRight, Sparkles } from "lucide-react";

const ASSISTANT_JOB_STEPS = [
  "1. Receives training & testing metrics",
  "2. Examines wrong predictions & dataset info",
  "3. Identifies reasons for poor performance",
  "4. Explains those reasons in simple language",
  "5. Recommends a specific experiment",
  "6. Compares results after retraining",
];

export default function TutorPreviewPage() {
  return (
    <AppShell
      bannerTitle="AI Tutor & Model Diagnosis Assistant — Simulated Preview"
      bannerDetail="Select a curriculum or run context to preview grounded Bangla/English explanations, or inspect the full 6-step model diagnosis flow."
    >
      <TutorPanel />

      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#299DCC]">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              Beyond Generic Q&amp;A
            </span>
            <h2 className="text-lg font-bold text-[#10243B] mt-0.5">
              AI-Powered Model Diagnosis &amp; Learning Assistant Workflow
            </h2>
          </div>
          <Link
            href="/evaluation"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#10243B] hover:bg-[#17324D] text-white text-xs font-bold shrink-0"
          >
            Run 6-Step Diagnosis in Evaluation
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {ASSISTANT_JOB_STEPS.map((step) => (
            <div
              key={step}
              className="rounded-xl border border-slate-200 bg-[#F4F7FA] px-3.5 py-2.5 text-xs font-semibold text-[#10243B]"
            >
              {step}
            </div>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
