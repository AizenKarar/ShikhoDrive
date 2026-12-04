"use client";

import { useState } from "react";
import Link from "next/link";
import AppShell from "@/components/AppShell";
import {
  DEMO_LEARNER,
  CREDIT_LEDGER_SAMPLE,
  SAVED_PROJECTS,
  RECENT_SAMPLE_RUNS,
} from "@/data/dashboard";
import {
  BookOpen,
  Coins,
  FlaskConical,
  ArrowRight,
  FolderGit2,
  Cpu,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("projects");

  return (
    <AppShell
      bannerTitle="Student Dashboard — Simulated Learner Profile"
      bannerDetail="Preloaded sample progress, credits, and model runs for interactive walkthrough."
    >
      {/* Top Welcome + Summary Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Learning Progress</span>
            <BookOpen className="w-4 h-4 text-[#299DCC]" aria-hidden="true" />
          </div>
          <p className="text-2xl font-extrabold text-[#10243B]">
            {DEMO_LEARNER.lessonsCompleted} / {DEMO_LEARNER.totalLessons}
          </p>
          <p className="text-xs text-slate-600">Lessons completed (sample data)</p>
          <Link
            href="/learn/build-your-first-image-classifier"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#299DCC] hover:underline pt-1"
          >
            Resume Lesson 1 <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Available Credits (Sim)</span>
            <Coins className="w-4 h-4 text-[#6F63C7]" aria-hidden="true" />
          </div>
          <p className="text-2xl font-extrabold text-[#10243B]">
            {DEMO_LEARNER.creditsRemaining} / {DEMO_LEARNER.creditsMonthlyQuota}
          </p>
          <p className="text-xs text-slate-600">{DEMO_LEARNER.plan}</p>
          <Link
            href="/pricing"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#6F63C7] hover:underline pt-1"
          >
            View credit rules <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Simulated Model Runs</span>
            <FlaskConical className="w-4 h-4 text-emerald-600" aria-hidden="true" />
          </div>
          <p className="text-2xl font-extrabold text-[#10243B]">
            {RECENT_SAMPLE_RUNS.length} Runs
          </p>
          <p className="text-xs text-slate-600">Best val accuracy: 89% (v2 sample)</p>
          <Link
            href="/evaluation"
            className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:underline pt-1"
          >
            Inspect Evaluation <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="bg-gradient-to-br from-[#EEF6FF] via-white to-[#F3F0FF] text-[#10243B] rounded-2xl p-5 space-y-2 border border-sky-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#0284C7]">Recommended Next</span>
            <Cpu className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
          </div>
          <p className="text-base font-bold leading-snug">
            AI Smart Car Kit &amp; Road Sign Classifier
          </p>
          <p className="text-xs text-slate-600">
            Bridge your vision classifier into a safe local-inference robotics build.
          </p>
          <Link
            href="/worklab/ai-smart-car"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0284C7] hover:underline pt-1"
          >
            View Kit &amp; BOM <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* Featured Demo Journey Banner */}
      <section className="bg-white rounded-2xl border-2 border-[#299DCC]/40 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs">
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#299DCC]">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            Primary Demo Path (Step 3)
          </span>
          <h1 className="text-xl font-bold text-[#10243B]">
            Sample Project: Image Classifier — Campus Waste Sorter
          </h1>
          <p className="text-sm text-slate-600">
            Open the Model Lab with this preloaded dataset, pick an approved template, inspect credit limits, and start the simulated training run.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            href="/lab"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-bold transition-colors shadow-xs"
          >
            <FlaskConical className="w-4 h-4" aria-hidden="true" />
            Open Image Classifier in Lab
          </Link>
        </div>
      </section>

      {/* Tabbed Workspace */}
      <section className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="border-b border-slate-200 px-4 sm:px-6 pt-4 flex flex-wrap gap-2">
          {[
            { id: "projects", label: "Saved Projects (Sample)" },
            { id: "runs", label: "Recent Model Runs (Simulated)" },
            { id: "credits", label: "Credit Ledger (Simulated)" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 text-sm font-semibold rounded-t-xl border-b-2 transition-colors ${
                activeTab === tab.id
                  ? "border-[#299DCC] text-[#10243B] bg-sky-50/50"
                  : "border-transparent text-slate-500 hover:text-[#10243B]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-5 sm:p-6">
          {activeTab === "projects" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SAVED_PROJECTS.map((proj) => (
                <div
                  key={proj.id}
                  className="rounded-2xl border border-slate-200 p-5 flex flex-col justify-between gap-4 hover:border-[#299DCC] transition-colors"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-sky-50 text-[#17324D]">
                        <FolderGit2 className="w-3.5 h-3.5 text-[#299DCC]" aria-hidden="true" />
                        {proj.status}
                      </span>
                      <span className="text-xs text-slate-500">{proj.lastUpdated}</span>
                    </div>
                    <h2 className="font-bold text-base text-[#10243B]">{proj.title}</h2>
                    <p className="text-xs text-slate-600">
                      Best Simulated Val Accuracy:{" "}
                      <strong className="text-[#10243B]">{proj.bestValAccuracy}</strong> •{" "}
                      {proj.versions} version(s)
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-slate-100">
                    <Link
                      href={proj.href}
                      className="px-3.5 py-2 rounded-xl bg-[#10243B] hover:bg-[#17324D] text-white text-xs font-semibold"
                    >
                      Open in Model Lab
                    </Link>
                    <Link
                      href={proj.evalHref}
                      className="px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-[#10243B] text-xs font-semibold"
                    >
                      View Evaluation
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "runs" && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-xs text-slate-500 uppercase">
                    <th className="py-2.5 pr-4">Job ID</th>
                    <th className="py-2.5 pr-4">Project</th>
                    <th className="py-2.5 pr-4">Template</th>
                    <th className="py-2.5 pr-4">Status</th>
                    <th className="py-2.5 pr-4">Val Acc</th>
                    <th className="py-2.5 pr-4">Credits</th>
                    <th className="py-2.5">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {RECENT_SAMPLE_RUNS.map((run) => (
                    <tr key={run.jobId}>
                      <td className="py-3 pr-4 font-mono text-xs text-[#6F63C7]">{run.jobId}</td>
                      <td className="py-3 pr-4 font-semibold text-[#10243B]">{run.projectTitle}</td>
                      <td className="py-3 pr-4 text-slate-600 text-xs">{run.template}</td>
                      <td className="py-3 pr-4">
                        <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800">
                          <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                          {run.status}
                        </span>
                      </td>
                      <td className="py-3 pr-4 font-bold text-[#10243B]">{run.valAcc}</td>
                      <td className="py-3 pr-4 text-xs text-slate-600">{run.creditsUsed} cr</td>
                      <td className="py-3">
                        <Link
                          href={run.href}
                          className="text-xs font-semibold text-[#299DCC] hover:underline"
                        >
                          Inspect
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === "credits" && (
            <div className="space-y-3">
              <p className="text-xs text-slate-600">
                Illustrative append-only credit ledger events (grant, reserve, consume, release) showing transparent cost control.
              </p>
              <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
                {CREDIT_LEDGER_SAMPLE.map((row) => (
                  <div
                    key={row.id}
                    className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm bg-white"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-slate-100 text-[#10243B]">
                        {row.event}
                      </span>
                      <span className="text-slate-700">{row.reason}</span>
                    </div>
                    <div className="flex items-center gap-4 text-xs">
                      <span
                        className={`font-bold ${
                          row.delta.startsWith("+") ? "text-emerald-700" : "text-[#10243B]"
                        }`}
                      >
                        {row.delta} credits
                      </span>
                      <span className="text-slate-400">{row.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </AppShell>
  );
}
