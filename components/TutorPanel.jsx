"use client";

import { useState } from "react";
import { MessageSquareText, Send, Sparkles, BookOpen, AlertCircle } from "lucide-react";
import { TUTOR_CONTEXTS, TUTOR_PRESETS } from "@/data/tutorResponses";

export default function TutorPanel() {
  const [contextId, setContextId] = useState("analyzer-v1");
  const [lang, setLang] = useState("en");
  const [activePresetId, setActivePresetId] = useState("q1");
  const [customDraft, setCustomDraft] = useState("");
  const [customReply, setCustomReply] = useState(null);

  const presets = TUTOR_PRESETS[contextId] || [];
  const activePreset = presets.find((p) => p.id === activePresetId) || presets[0];
  const currentContext = TUTOR_CONTEXTS.find((c) => c.id === contextId) || TUTOR_CONTEXTS[0];

  const handleContextChange = (nextId) => {
    setContextId(nextId);
    const first = (TUTOR_PRESETS[nextId] || [])[0];
    setActivePresetId(first?.id || "");
    setCustomReply(null);
  };

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    if (!customDraft.trim()) return;
    setCustomReply({
      question: customDraft.trim(),
      answer:
        lang === "bn"
          ? "সিমুলেটেড প্রিভিউ: এখানে কোনো লাইভ LLM যুক্ত নেই। চূড়ান্ত সংস্করণে AI Tutor তোমার বর্তমান লেসন ও মডেল ম্যাট্রিক্স থেকে প্রাসঙ্গিক ব্যাখ্যা দেবে। উপরের প্রিসেট প্রশ্নগুলোতে ক্লিক করে গ্রাউন্ডেড উদাহরণ দেখো!"
          : "Simulated Preview Notice: No live LLM is connected here. In the full platform, ShikhoDrive AI Tutor retrieves vetted curriculum notes and only your own run metrics to give grounded hints. Select a preset prompt above to inspect a grounded reply.",
    });
    setCustomDraft("");
  };

  return (
    <div className="space-y-6">
      {/* Context & Language Controls */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6F63C7] uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              Prototype Preview — Simulated Prewritten Replies Only
            </span>
            <h1 className="text-xl sm:text-2xl font-bold text-[#10243B] mt-1">
              Contextual AI Tutor (Bangla + English)
            </h1>
          </div>

          <div className="flex items-center gap-2 self-start">
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                lang === "en"
                  ? "bg-[#10243B] text-white border-[#10243B]"
                  : "bg-white text-slate-700 border-slate-200"
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLang("bn")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                lang === "bn"
                  ? "bg-[#6F63C7] text-white border-[#6F63C7]"
                  : "bg-white text-slate-700 border-slate-200"
              }`}
            >
              বাংলা + Tech Terms
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {TUTOR_CONTEXTS.map((ctx) => (
            <button
              key={ctx.id}
              type="button"
              onClick={() => handleContextChange(ctx.id)}
              className={`text-left rounded-xl border p-3.5 transition-colors ${
                contextId === ctx.id
                  ? "border-[#299DCC] bg-sky-50/70"
                  : "border-slate-200 hover:bg-slate-50"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#10243B]">{ctx.label}</span>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white border border-slate-200 text-[#6F63C7]">
                  {ctx.badge}
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-1">{ctx.summary}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Chat preview frame */}
      <div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden">
        <div className="bg-gradient-to-r from-[#0284C7] to-[#6F63C7] text-white px-5 py-3.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <MessageSquareText className="w-4 h-4 text-sky-100" aria-hidden="true" />
            <span>{currentContext.label}</span>
          </div>
          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/15 border border-white/25 text-white font-medium">
            Simulated Preview
          </span>
        </div>

        <div className="p-5 space-y-5">
          {/* Preset questions */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
              Choose a Sample Student Question:
            </p>
            <div className="flex flex-wrap gap-2">
              {presets.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setActivePresetId(p.id);
                    setCustomReply(null);
                  }}
                  className={`text-left px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-medium transition-colors ${
                    activePresetId === p.id && !customReply
                      ? "bg-[#17324D] text-white border-[#17324D]"
                      : "bg-slate-50 text-[#10243B] border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {lang === "bn" ? p.questionBn : p.questionEn}
                </button>
              ))}
            </div>
          </div>

          {/* Conversation thread */}
          <div className="space-y-4 bg-[#F4F7FA] rounded-2xl p-4 sm:p-5 border border-slate-200/80">
            {/* Student message */}
            <div className="flex justify-end">
              <div className="max-w-xl rounded-2xl rounded-br-sm bg-[#10243B] text-white px-4 py-3 text-sm">
                <p className="text-[10px] uppercase tracking-wider text-[#299DCC] font-semibold mb-1">
                  Demo Learner
                </p>
                <p>
                  {customReply
                    ? customReply.question
                    : lang === "bn"
                    ? activePreset?.questionBn
                    : activePreset?.questionEn}
                </p>
              </div>
            </div>

            {/* Tutor simulated reply */}
            <div className="flex justify-start">
              <div className="max-w-2xl rounded-2xl rounded-bl-sm bg-white border border-slate-200 px-4 py-3.5 text-sm text-slate-800 space-y-3 shadow-2xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6F63C7]">
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    ShikhoDrive AI Tutor (Simulated Prewritten Reply)
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 font-semibold">
                    No Live LLM
                  </span>
                </div>

                <p className="whitespace-pre-line leading-relaxed">
                  {customReply
                    ? customReply.answer
                    : lang === "bn"
                    ? activePreset?.answerBn
                    : activePreset?.answerEn}
                </p>

                {!customReply && activePreset?.checkQuestion && (
                  <div className="rounded-xl bg-sky-50 border border-sky-200 px-3.5 py-2.5 text-xs text-[#10243B]">
                    <span className="font-bold text-[#17324D]">Comprehension Check: </span>
                    {activePreset.checkQuestion}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Interactive simulated input */}
          <form onSubmit={handleCustomSubmit} className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              value={customDraft}
              onChange={(e) => setCustomDraft(e.target.value)}
              placeholder="Type any question to see the Stage 1 simulated tutor guard..."
              aria-label="Ask simulated tutor a question"
              className="flex-1 rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-[#10243B] placeholder:text-slate-400 focus:border-[#299DCC] focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#6F63C7] hover:bg-[#5A4EB3] text-white text-sm font-semibold transition-colors shrink-0"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              Preview Reply
            </button>
          </form>

          <p className="text-xs text-slate-500 flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
            <span>
              Guardrail preview: Tutor is grounded in curriculum + your own metrics only, never another student&apos;s project, and rate-limited by monthly budgets.
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
