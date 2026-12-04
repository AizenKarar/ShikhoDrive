"use client";

import { useState } from "react";
import Link from "next/link";
import { PlayCircle, X, ArrowRight, CheckCircle2 } from "lucide-react";

const DEMO_STEPS = [
  { step: "1. Learn", label: "Open Beginner Lesson & Visual Analogy Card", href: "/learn/build-your-first-image-classifier" },
  { step: "2. Dashboard", label: "Open Student Dashboard & Sample Image Classifier", href: "/dashboard" },
  { step: "3. Model Lab", label: "Choose Dataset, Approved Template & Safe Ranges", href: "/lab" },
  { step: "4. Monitor", label: "Watch Simulated Queue → Training → Completed Flow", href: "/lab/monitor" },
  { step: "5. Evaluate", label: "Inspect Confusion Matrix, Unseen Test & Analyzer", href: "/evaluation" },
  { step: "6. WorkLab & Pricing", label: "View AI Smart Car BOM & Campus B2B Pricing", href: "/worklab/ai-smart-car" },
];

export default function DemoWalkthroughModal() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 px-5 py-3 rounded-full border-2 border-slate-300 bg-white hover:bg-slate-50 text-[#091526] dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-100 text-sm font-bold transition-colors shadow-xs"
      >
        <PlayCircle className="w-4 h-4 text-[#0284C7] dark:text-sky-400" aria-hidden="true" />
        2-Minute Walkthrough
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-modal-title"
        >
          <div className="bg-white text-[#10243B] rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#299DCC]">
                  ShikhoDrive Walkthrough
                </span>
                <h2 id="demo-modal-title" className="text-xl font-bold mt-0.5">
                  Clickable End-to-End Prototype Journey
                </h2>
                <p className="text-xs text-slate-600 mt-1">
                  All training runs, metrics, tutor replies, and kit orders are simulated for this walkthrough.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close walkthrough modal"
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <ol className="space-y-2.5">
              {DEMO_STEPS.map((item) => (
                <li key={item.step}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl border border-slate-200 hover:border-[#299DCC] hover:bg-sky-50/50 transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#299DCC] shrink-0" aria-hidden="true" />
                      <div>
                        <span className="text-xs font-bold text-[#6F63C7] block">{item.step}</span>
                        <span className="text-sm font-semibold text-[#10243B]">{item.label}</span>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ol>

            <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100"
              >
                Close
              </button>
              <Link
                href="/learn/build-your-first-image-classifier"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#10243B] text-white text-sm font-semibold hover:bg-[#17324D]"
              >
                Start at Step 1
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
