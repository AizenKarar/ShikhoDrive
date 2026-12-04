"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Clock,
  ShieldAlert,
  CheckCircle2,
  ShoppingCart,
  FileText,
  FlaskConical,
  Truck,
  ArrowRight,
  Wrench,
  Lightbulb,
  Package,
} from "lucide-react";
import { formatBDT } from "@/lib/formatters";

export default function KitDetailClient({ project }) {
  const [buyMode, setBuyMode] = useState("complete"); // complete | separate
  const [completedPhases, setCompletedPhases] = useState([]);
  const [demoCartAdded, setDemoCartAdded] = useState(false);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteOrg, setQuoteOrg] = useState("");
  const [quoteEmail, setQuoteEmail] = useState("");
  const [quoteQty, setQuoteQty] = useState("10 kits");
  const [quoteError, setQuoteError] = useState("");
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);

  const bomTotal = project.bom.reduce((sum, item) => sum + (item.estPrice || 0), 0);
  const phases = project.buildPhases || [];

  const togglePhaseDone = (idx) => {
    setCompletedPhases((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const handleQuoteSubmit = (e) => {
    e.preventDefault();
    if (!quoteOrg.trim() || !quoteEmail.includes("@")) {
      setQuoteError("Please enter a valid university/club name and email address.");
      return;
    }
    setQuoteError("");
    setQuoteSubmitted(true);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/worklab"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#17324D] hover:text-[#299DCC]"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Project WorkLab
        </Link>
        <Link
          href="/pricing"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6F63C7] hover:underline"
        >
          View Campus Plans
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Top Project Overview */}
      <section className="bg-white rounded-2xl border border-zinc-200 p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-5 bg-sky-50/80 border border-sky-200 rounded-2xl p-3">
          <Image
            src={project.image}
            alt={project.title}
            width={480}
            height={300}
            unoptimized
            className="w-full h-auto rounded-xl"
          />
        </div>

        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-sky-50 text-[#17324D] border border-sky-200">
              {project.category}
            </span>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
              {project.level}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-slate-500">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              {project.estimatedTime} • {phases.length} Phases
            </span>
          </div>

          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#10243B]">
              {project.title}
            </h1>
            <p className="text-sm text-[#6F63C7] font-medium mt-0.5">{project.titleBn}</p>
          </div>

          <p className="text-sm text-slate-700 leading-relaxed">{project.summary}</p>

          <div className="rounded-xl bg-[#F4F7FA] border border-slate-200 p-4 space-y-1.5 text-xs sm:text-sm">
            <p>
              <strong className="text-[#10243B]">Learning Outcome:</strong>{" "}
              <span className="text-slate-700">{project.learningOutcome}</span>
            </p>
            <p>
              <strong className="text-[#10243B]">Linked Model Template:</strong>{" "}
              <span className="text-[#299DCC] font-semibold">{project.linkedModelTemplate}</span>
            </p>
            <p>
              <strong className="text-[#10243B]">Prerequisites:</strong>{" "}
              <span className="text-slate-700">{project.prerequisites.join(" • ")}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#build-guide"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#10243B] hover:bg-[#17324D] text-white text-sm font-bold transition-colors"
            >
              <Wrench className="w-4 h-4 text-[#299DCC]" aria-hidden="true" />
              Start Step-by-Step Build Guide
            </a>
            <Link
              href="/lab"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-bold transition-colors"
            >
              <FlaskConical className="w-4 h-4" aria-hidden="true" />
              Train Model in Lab
            </Link>
            {project.hasHardware && (
              <a
                href="#optional-kit"
                className="text-xs sm:text-sm font-semibold text-[#6F63C7] hover:underline px-2"
              >
                Optional Parts &amp; Kit Bundle ↓
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Safety Notice */}
      <section className="rounded-2xl border border-amber-300 bg-amber-50 p-5 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="text-sm text-amber-950 space-y-1">
          <p className="font-bold">Safety &amp; Engineering Rule</p>
          <p className="text-xs sm:text-sm leading-relaxed">{project.safetyWarning}</p>
        </div>
      </section>

      {/* PRIMARY FEATURE: Detailed Step-by-Step Build Guide */}
      <section id="build-guide" className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#299DCC]">
              Primary Build Guide
            </span>
            <h2 className="text-2xl font-extrabold text-[#10243B] mt-0.5">
              Detailed Step-by-Step Instructions
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Build with your own components or lab equipment—check off each phase as you verify hardware and model behavior.
            </p>
          </div>
          <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-white border border-slate-200 text-[#10243B] self-start">
            {completedPhases.length} / {phases.length} phases checked
          </span>
        </div>

        <div className="space-y-5">
          {phases.map((phaseObj, idx) => {
            const isChecked = completedPhases.includes(idx);
            return (
              <article
                key={phaseObj.phase}
                className={`bg-white rounded-2xl border p-6 space-y-4 transition-colors ${
                  isChecked ? "border-emerald-300 bg-emerald-50/20" : "border-slate-200"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-xl bg-[#10243B] text-[#299DCC] font-bold text-sm flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-[#10243B]">{phaseObj.phase}</h3>
                      <p className="text-xs text-slate-500">Estimated time: {phaseObj.duration}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => togglePhaseDone(idx)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors self-start ${
                      isChecked
                        ? "bg-emerald-600 text-white border-emerald-600"
                        : "bg-slate-50 text-[#10243B] border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    {isChecked ? "Phase Verified" : "Mark Phase Complete"}
                  </button>
                </div>

                <ol className="space-y-3">
                  {phaseObj.instructions.map((stepText, sIdx) => (
                    <li key={stepText} className="flex items-start gap-3 text-sm text-slate-800 leading-relaxed">
                      <span className="font-mono text-xs font-bold text-[#6F63C7] bg-indigo-50 px-2 py-0.5 rounded-md mt-0.5 shrink-0">
                        {idx + 1}.{sIdx + 1}
                      </span>
                      <span>{stepText}</span>
                    </li>
                  ))}
                </ol>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                  <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 text-xs text-emerald-950">
                    <p className="font-bold flex items-center gap-1.5 mb-1">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                      Verification Checkpoint
                    </p>
                    <p className="leading-relaxed">{phaseObj.checkpoint}</p>
                  </div>

                  <div className="rounded-xl bg-sky-50 border border-sky-200 p-3.5 text-xs text-[#10243B]">
                    <p className="font-bold flex items-center gap-1.5 mb-1">
                      <Lightbulb className="w-4 h-4 text-[#299DCC]" aria-hidden="true" />
                      Engineering Tip
                    </p>
                    <p className="leading-relaxed">{phaseObj.tip}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* SECONDARY BONUS SECTION: Optional Kit & Parts List */}
      <section
        id="optional-kit"
        className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6F63C7]">
              <Package className="w-4 h-4" aria-hidden="true" />
              Optional Convenience Add-On (Bonus)
            </span>
            <h2 className="text-xl font-bold text-[#10243B] mt-0.5">
              Compatible Parts List (BOM) &amp; Optional Kit Bundle
            </h2>
            <p className="text-xs text-slate-600 mt-1">
              Already have hardware in your university lab? Skip this section—ordering a kit is completely optional for convenience.
            </p>
          </div>

          {project.hasHardware && (
            <div className="inline-flex rounded-xl border border-slate-200 p-1 bg-slate-50 text-xs font-semibold self-start">
              <button
                type="button"
                onClick={() => setBuyMode("complete")}
                className={`px-3 py-1 rounded-lg ${
                  buyMode === "complete" ? "bg-[#10243B] text-white" : "text-slate-600"
                }`}
              >
                Complete Kit
              </button>
              <button
                type="button"
                onClick={() => setBuyMode("separate")}
                className={`px-3 py-1 rounded-lg ${
                  buyMode === "separate" ? "bg-[#10243B] text-white" : "text-slate-600"
                }`}
              >
                Separate Parts
              </button>
            </div>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 uppercase text-[11px]">
                <th className="py-2.5 pr-3">Component</th>
                <th className="py-2.5 pr-3">Qty</th>
                <th className="py-2.5 pr-3">Alternative</th>
                <th className="py-2.5 pr-3">Compatibility</th>
                <th className="py-2.5 text-right">Est. Price (Placeholder)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {project.bom.map((row) => (
                <tr key={row.part}>
                  <td className="py-3 pr-3 font-semibold text-[#10243B]">{row.part}</td>
                  <td className="py-3 pr-3 font-mono">{row.qty}</td>
                  <td className="py-3 pr-3 text-slate-600">{row.alt}</td>
                  <td className="py-3 pr-3">
                    <span className="inline-block px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-semibold">
                      {row.compatibility}
                    </span>
                  </td>
                  <td className="py-3 text-right font-mono font-semibold text-[#10243B]">
                    {row.estPrice > 0 ? formatBDT(row.estPrice) : "Included"}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-slate-200 font-bold text-[#10243B]">
                <td colSpan={4} className="py-3">
                  {buyMode === "complete"
                    ? "Estimated Optional Bundle Total (Simulated)"
                    : "Estimated Individual Parts Total (Simulated)"}
                </td>
                <td className="py-3 text-right font-mono text-base">
                  {bomTotal > 0 ? formatBDT(bomTotal) : "Free"}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <Truck className="w-4 h-4 text-[#299DCC] shrink-0" aria-hidden="true" />
            <span>
              <strong>Delivery Zone:</strong> {project.deliveryZone}
            </span>
          </div>

          {project.hasHardware && (
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setDemoCartAdded((prev) => !prev)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors ${
                  demoCartAdded
                    ? "bg-emerald-600 text-white"
                    : "bg-[#299DCC] hover:bg-[#1D7FA8] text-[#0B1929]"
                }`}
              >
                <ShoppingCart className="w-4 h-4" aria-hidden="true" />
                {demoCartAdded
                  ? "Added to Cart (Simulated)"
                  : `Order Optional Kit (${formatBDT(project.kitPricePlaceholder)})`}
              </button>
              <button
                type="button"
                onClick={() => {
                  setQuoteModalOpen(true);
                  setQuoteSubmitted(false);
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#10243B] text-[#10243B] hover:bg-slate-50 text-xs sm:text-sm font-bold transition-colors"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                Request Club Quote
              </button>
            </div>
          )}
        </div>

        {demoCartAdded && (
          <p className="text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2">
            Simulated cart preview: no real checkout or supplier order is placed here.
          </p>
        )}
      </section>

      {/* Request Institutional Quote Modal */}
      {quoteModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-slate-200">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#6F63C7]">
                Simulated Quote Request
              </span>
              <h2 id="quote-modal-title" className="text-lg font-bold text-[#10243B] mt-0.5">
                Request Club / Department Kit Quote
              </h2>
            </div>

            {quoteSubmitted ? (
              <div className="space-y-4">
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-950">
                  <strong>Simulated Quote Recorded:</strong> {quoteOrg} ({quoteQty}) for {project.title}.
                </div>
                <button
                  type="button"
                  onClick={() => setQuoteModalOpen(false)}
                  className="w-full py-2.5 rounded-xl bg-[#10243B] text-white text-sm font-semibold"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleQuoteSubmit} className="space-y-3">
                <div>
                  <label htmlFor="quote-org" className="block text-xs font-semibold text-[#10243B] mb-1">
                    University / Club / Department
                  </label>
                  <input
                    id="quote-org"
                    type="text"
                    value={quoteOrg}
                    onChange={(e) => setQuoteOrg(e.target.value)}
                    placeholder="e.g., Robotics Club, BUET"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="quote-email" className="block text-xs font-semibold text-[#10243B] mb-1">
                    Coordinator Email
                  </label>
                  <input
                    id="quote-email"
                    type="email"
                    value={quoteEmail}
                    onChange={(e) => setQuoteEmail(e.target.value)}
                    placeholder="coordinator@university.edu.bd"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="quote-qty" className="block text-xs font-semibold text-[#10243B] mb-1">
                    Estimated Batch Quantity
                  </label>
                  <select
                    id="quote-qty"
                    value={quoteQty}
                    onChange={(e) => setQuoteQty(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white"
                  >
                    <option value="5 kits">5 kits (Small team)</option>
                    <option value="10 kits">10 kits (Club workshop)</option>
                    <option value="25 kits">25 kits (Department lab)</option>
                  </select>
                </div>

                {quoteError && (
                  <p className="text-xs text-rose-700 font-medium">{quoteError}</p>
                )}

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setQuoteModalOpen(false)}
                    className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#299DCC] hover:bg-[#1D7FA8] text-[#0B1929] text-sm font-bold"
                  >
                    Submit Quote Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
