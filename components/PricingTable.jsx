"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Sparkles } from "lucide-react";
import { B2C_PLANS } from "@/data/pricing";
import { formatBDT } from "@/lib/formatters";

export default function PricingTable() {
  const [billing, setBilling] = useState("monthly");

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#10243B]">
            Individual Student Plans (Proposed Launch Hypotheses)
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Metered training credits protect compute sustainability—no misleading &ldquo;unlimited training&rdquo; claims.
          </p>
        </div>

        <div
          className="inline-flex items-center p-1 rounded-xl bg-white border border-slate-200 self-start"
          role="group"
          aria-label="Billing interval toggle"
        >
          <button
            type="button"
            onClick={() => setBilling("monthly")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              billing === "monthly"
                ? "bg-[#10243B] text-white"
                : "text-slate-600 hover:text-[#10243B]"
            }`}
          >
            Monthly (BDT)
          </button>
          <button
            type="button"
            onClick={() => setBilling("annual")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              billing === "annual"
                ? "bg-[#10243B] text-white"
                : "text-slate-600 hover:text-[#10243B]"
            }`}
          >
            Annual (~2 mos free)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {B2C_PLANS.map((plan) => {
          const price = billing === "monthly" ? plan.monthlyPrice : plan.annualPrice;
          return (
            <div
              key={plan.id}
              className={`rounded-2xl border p-6 flex flex-col justify-between transition-shadow ${
                plan.highlight
                  ? "bg-[#10243B] text-white border-[#299DCC] shadow-lg"
                  : "bg-white text-[#10243B] border-slate-200 shadow-xs"
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                      plan.highlight
                        ? "bg-[#299DCC]/20 text-[#299DCC] border border-[#299DCC]/40"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {plan.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold">{plan.name}</h3>
                  <p className={`text-xs ${plan.highlight ? "text-[#299DCC]" : "text-[#6F63C7]"}`}>
                    {plan.nameBn}
                  </p>
                </div>

                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl font-extrabold">{formatBDT(price)}</span>
                  <span className={`text-xs ${plan.highlight ? "text-slate-300" : "text-slate-500"}`}>
                    {price === 0 ? "forever demo" : billing === "monthly" ? "/ month (proposed)" : "/ year (proposed)"}
                  </span>
                </div>

                <p className={`text-sm ${plan.highlight ? "text-slate-200" : "text-slate-600"}`}>
                  {plan.description}
                </p>

                <div
                  className={`rounded-xl px-3 py-2 text-xs font-semibold flex items-center gap-1.5 ${
                    plan.highlight
                      ? "bg-[#17324D] text-[#299DCC]"
                      : "bg-sky-50 text-[#17324D]"
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{plan.creditsLabel}</span>
                </div>

                <ul className="space-y-2.5 text-xs sm:text-sm pt-2">
                  {plan.limits.map((lim) => (
                    <li key={lim} className="flex items-start gap-2">
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          plan.highlight ? "text-[#299DCC]" : "text-emerald-600"
                        }`}
                        aria-hidden="true"
                      />
                      <span className={plan.highlight ? "text-slate-200" : "text-slate-700"}>{lim}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10">
                <Link
                  href={plan.ctaHref}
                  className={`w-full inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    plan.highlight
                      ? "bg-[#299DCC] hover:bg-[#1D7FA8] text-[#0B1929]"
                      : "bg-[#10243B] hover:bg-[#17324D] text-white"
                  }`}
                >
                  {plan.ctaLabel}
                </Link>
                <p
                  className={`text-[11px] text-center mt-2 ${
                    plan.highlight ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  Proposed launch pricing (simulated preview)
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
