"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SimulationBanner from "@/components/SimulationBanner";
import PricingTable from "@/components/PricingTable";
import { B2B_PLANS, CAMPUS_DASHBOARD_PREVIEW, PRICING_FAQS } from "@/data/pricing";
import { Building2, CheckCircle2, Users, HelpCircle } from "lucide-react";

export default function PricingPage() {
  const [institution, setInstitution] = useState("");
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [planChoice, setPlanChoice] = useState("club-pilot");
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState(false);

  const handlePilotSubmit = (e) => {
    e.preventDefault();
    if (!institution.trim() || !contactName.trim() || !contactEmail.includes("@")) {
      setFormError("Please provide your institution name, contact name, and a valid email.");
      return;
    }
    setFormError("");
    setFormSuccess(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FA]">
      <Navbar />

      <main className="flex-1 max-w-[1480px] w-full mx-auto px-4 sm:px-8 lg:px-12 py-8 space-y-12">
        <SimulationBanner
          title="Pricing & Campus Licensing — Proposed Plans (Simulated Preview)"
          detail="All BDT amounts are launch test hypotheses. Checkout and payment gateways are simulated in this preview."
        />

        {/* Hero Heading */}
        <section className="max-w-3xl space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#299DCC]">
            Sustainable B2C + B2B EdTech Model
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#10243B]">
            Transparent Credit Plans for Students &amp; Universities
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Designed around metered compute credits so cloud worker costs stay predictable for students, clubs, and academic departments across Bangladesh.
          </p>
        </section>

        {/* B2C Student Plans */}
        <PricingTable />

        {/* B2B University & Club Licences */}
        <section id="for-universities" className="space-y-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6F63C7]">
              <Building2 className="w-4 h-4" aria-hidden="true" />
              For Universities, Departments &amp; Clubs
            </span>
            <h2 className="text-2xl font-bold text-[#10243B] mt-1">
              Institutional Licences &amp; Cohort Pilots (Proposed Ranges)
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              The institution or club funds seats and a shared compute pool; faculty assign practical labs and download cohort progress summaries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {B2B_PLANS.map((plan) => (
              <div
                key={plan.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-[#10243B]">{plan.name}</h3>
                  <div>
                    <p className="text-2xl font-extrabold text-[#17324D]">{plan.priceLabel}</p>
                    <p className="text-xs text-[#6F63C7] font-semibold mt-0.5">{plan.periodLabel}</p>
                  </div>
                  <p className="text-sm text-slate-600">{plan.description}</p>
                  <ul className="space-y-2 pt-2 text-xs sm:text-sm">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#299DCC] shrink-0 mt-0.5" />
                        <span className="text-slate-700">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#pilot-form"
                  onClick={() => setPlanChoice(plan.id)}
                  className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl border border-[#10243B] text-[#10243B] hover:bg-[#10243B] hover:text-white text-sm font-semibold transition-colors"
                >
                  Select for Pilot Inquiry
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Simulated Campus / Teacher Portal Preview */}
        <section className="marble-glow text-[#10243B] rounded-3xl p-6 sm:p-8 space-y-6 border border-sky-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0284C7]">
                B2B Teacher &amp; Department Portal Preview (Simulated Data)
              </span>
              <h2 className="text-xl sm:text-2xl font-bold mt-0.5 text-[#10243B]">
                {CAMPUS_DASHBOARD_PREVIEW.university}
              </h2>
            </div>
            <span className="text-xs px-3 py-1 rounded-full bg-white border border-sky-200 text-[#0369A1] font-semibold self-start">
              Sample Cohort Metrics
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-2xl bg-white border border-sky-100 p-4 shadow-2xs">
              <p className="text-xs text-slate-500">Active Seats</p>
              <p className="text-2xl font-extrabold text-[#10243B] mt-1">
                {CAMPUS_DASHBOARD_PREVIEW.activeSeats}
              </p>
            </div>
            <div className="rounded-2xl bg-white border border-sky-100 p-4 shadow-2xs">
              <p className="text-xs text-slate-500">Active Learners</p>
              <p className="text-2xl font-extrabold text-[#0284C7] mt-1">
                {CAMPUS_DASHBOARD_PREVIEW.activeLearners}
              </p>
            </div>
            <div className="rounded-2xl bg-white border border-sky-100 p-4 shadow-2xs">
              <p className="text-xs text-slate-500">Monthly Model Runs</p>
              <p className="text-2xl font-extrabold text-emerald-600 mt-1">
                {CAMPUS_DASHBOARD_PREVIEW.completedRunsThisMonth}
              </p>
            </div>
            <div className="rounded-2xl bg-white border border-sky-100 p-4 shadow-2xs">
              <p className="text-xs text-slate-500">Pooled Credits Used</p>
              <p className="text-2xl font-extrabold text-[#4F46E5] mt-1">
                {CAMPUS_DASHBOARD_PREVIEW.poolCreditsUsed}
              </p>
            </div>
          </div>

          <div className="overflow-x-auto bg-white rounded-2xl p-4 border border-sky-100 shadow-2xs">
            <table className="w-full text-xs sm:text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 uppercase text-[11px]">
                  <th className="py-2.5 pr-4">Cohort / Class</th>
                  <th className="py-2.5 pr-4">Enrolled Students</th>
                  <th className="py-2.5 pr-4">Lab Completion (Sim)</th>
                  <th className="py-2.5">Avg Val Accuracy (Sim)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {CAMPUS_DASHBOARD_PREVIEW.cohorts.map((cohort) => (
                  <tr key={cohort.name}>
                    <td className="py-3 pr-4 font-semibold text-[#10243B]">{cohort.name}</td>
                    <td className="py-3 pr-4 text-slate-600">{cohort.students}</td>
                    <td className="py-3 pr-4 text-[#0284C7] font-semibold">{cohort.completion}</td>
                    <td className="py-3 text-emerald-600 font-semibold">{cohort.avgValAcc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Pilot Inquiry Form (Frontend validation only) + FAQs */}
        <section id="pilot-form" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-[#299DCC]" aria-hidden="true" />
              <h2 className="text-xl font-bold text-[#10243B]">
                Request a Campus Pilot
              </h2>
            </div>
            <p className="text-xs text-slate-600">
              Preview institutional pilot inquiry with browser-side form validation (simulated submission).
            </p>

            {formSuccess ? (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 space-y-2 text-sm text-emerald-950">
                <p className="font-bold">Simulated Pilot Inquiry Recorded</p>
                <p>
                  Thank you, <strong>{contactName}</strong> ({institution}). Selected tier:{" "}
                  <span className="font-mono">{planChoice}</span>. (Simulated confirmation — no email sent.)
                </p>
                <button
                  type="button"
                  onClick={() => setFormSuccess(false)}
                  className="text-xs font-semibold text-emerald-800 underline"
                >
                  Reset demo form
                </button>
              </div>
            ) : (
              <form onSubmit={handlePilotSubmit} className="space-y-3.5" noValidate>
                <div>
                  <label htmlFor="inst-name" className="block text-xs font-semibold text-[#10243B] mb-1">
                    University / Department / Club Name
                  </label>
                  <input
                    id="inst-name"
                    type="text"
                    value={institution}
                    onChange={(e) => setInstitution(e.target.value)}
                    placeholder="e.g., Department of CSE, Dhaka University"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-[#10243B] mb-1">
                      Coordinator Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Faculty or club lead"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-[#10243B] mb-1">
                      Official Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="faculty@univ.ac.bd"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="pilot-tier" className="block text-xs font-semibold text-[#10243B] mb-1">
                    Pilot Option
                  </label>
                  <select
                    id="pilot-tier"
                    value={planChoice}
                    onChange={(e) => setPlanChoice(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white"
                  >
                    <option value="club-pilot">University Club Pilot (৳25k–৳35k / 6 wks)</option>
                    <option value="department-licence">Department Licence (৳1.2L–৳1.8L / yr)</option>
                    <option value="campus-licence">Campus Licence (৳3.5L–৳5.5L / yr)</option>
                  </select>
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-semibold text-rose-700">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#10243B] hover:bg-[#17324D] text-white text-sm font-bold transition-colors"
                >
                  Submit Pilot Request (Simulated)
                </button>
              </form>
            )}
          </div>

          {/* FAQs */}
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-xl font-bold text-[#10243B] flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-[#6F63C7]" aria-hidden="true" />
              Pricing &amp; Compute Credit FAQs
            </h2>
            <div className="space-y-3">
              {PRICING_FAQS.map((faq) => (
                <div key={faq.q} className="bg-white rounded-2xl border border-slate-200 p-5 space-y-1.5">
                  <h3 className="text-sm font-bold text-[#10243B]">{faq.q}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
