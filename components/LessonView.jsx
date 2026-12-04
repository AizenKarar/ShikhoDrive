"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  XCircle,
  ArrowLeft,
  ArrowRight,
  FlaskConical,
  MessageSquareText,
  Sparkles,
} from "lucide-react";

export default function LessonView({ lesson }) {
  const [lang, setLang] = useState("en");
  const [openSection, setOpenSection] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [markedDone, setMarkedDone] = useState(false);

  const chosenObj = lesson.quiz.options.find((opt) => opt.id === selectedOption);
  const progressPct = markedDone ? 100 : quizSubmitted && chosenObj?.correct ? 85 : 45;

  return (
    <div className="space-y-6">
      {/* Header card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-sky-50 text-[#17324D] border border-sky-200">
                {lesson.level} • {lesson.topic}
              </span>
              <span className="text-xs font-medium text-slate-500">
                {lesson.duration}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#10243B]">
              {lang === "bn" ? lesson.titleBn : lesson.title}
            </h1>
            <p className="text-sm text-slate-600 max-w-3xl">
              {lang === "bn" ? lesson.summaryBn : lesson.summary}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0 self-start">
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                lang === "en"
                  ? "bg-[#10243B] text-white border-[#10243B]"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLang("bn")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                lang === "bn"
                  ? "bg-[#6F63C7] text-white border-[#6F63C7]"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
              }`}
            >
              বাংলা
            </button>
          </div>
        </div>

        {/* Lesson Progress Bar */}
        <div className="mt-5 pt-4 border-t border-slate-100">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-600 mb-1.5">
            <span>Lesson Progress (Simulated Browser State)</span>
            <span>{progressPct}%</span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#299DCC] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Visual Analogy Learning Card (Required by F4 step 2) */}
      <section className="bg-gradient-to-br from-[#10243B] to-[#17324D] text-white rounded-2xl p-6 shadow-sm border border-[#299DCC]/30">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#299DCC] mb-2">
          <Sparkles className="w-4 h-4" aria-hidden="true" />
          Visual Learning Card
        </div>
        <h2 className="text-xl font-bold">
          {lang === "bn" ? lesson.visualAnalogy.headingBn : lesson.visualAnalogy.heading}
        </h2>
        <p className="text-sm text-slate-200 mt-2 leading-relaxed max-w-3xl">
          {lang === "bn" ? lesson.visualAnalogy.bodyBn : lesson.visualAnalogy.body}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5">
          {lesson.visualAnalogy.cards.map((c) => (
            <div
              key={c.label}
              className={`rounded-xl border p-4 ${c.color}`}
            >
              <p className="text-xs font-bold uppercase tracking-wide">{c.label}</p>
              <p className="text-sm font-medium mt-1">{c.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Concept Accordion + Learning Objectives */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-3">
          <h2 className="text-lg font-bold text-[#10243B] flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#299DCC]" aria-hidden="true" />
            Core Concepts (Interactive Accordion)
          </h2>
          {lesson.sections.map((sec, idx) => {
            const isOpen = openSection === idx;
            return (
              <div
                key={sec.title}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenSection(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
                >
                  <div>
                    <span className="font-semibold text-[#10243B] text-sm sm:text-base">
                      {lang === "bn" ? sec.titleBn : sec.title}
                    </span>
                    <span className="block text-xs text-slate-500 mt-0.5">
                      {lang === "bn" ? sec.title : sec.titleBn}
                    </span>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-slate-500 shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-500 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-sm text-slate-700 leading-relaxed border-t border-slate-100">
                    {sec.content}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Right rail: Objectives + Tutor Preview shortcut */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
            <h3 className="text-sm font-bold text-[#10243B] uppercase tracking-wide">
              Learning Objectives
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {lesson.objectives.map((obj) => (
                <li key={obj} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl border border-[#6F63C7]/30 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#6F63C7] uppercase tracking-wider">
                Tutor Preview (Simulated)
              </span>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-indigo-50 text-[#6F63C7] font-semibold">
                Static Replies
              </span>
            </div>
            <p className="text-sm text-slate-700">
              Stuck on validation splits or overfitting? Preview how the Bangla/English AI Tutor answers with hints grounded in this lesson.
            </p>
            <Link
              href="/tutor"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#6F63C7] hover:bg-[#5A4EB3] text-white text-sm font-semibold transition-colors"
            >
              <MessageSquareText className="w-4 h-4" aria-hidden="true" />
              Open AI Tutor Preview
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Comprehension Quiz */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-[#10243B]">
            Quick Comprehension Check
          </h2>
        </div>

        <p className="text-sm sm:text-base font-medium text-[#10243B]">
          {lang === "bn" ? lesson.quiz.questionBn : lesson.quiz.question}
        </p>

        <div className="space-y-2.5">
          {lesson.quiz.options.map((opt) => {
            const isSelected = selectedOption === opt.id;
            return (
              <label
                key={opt.id}
                className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                  isSelected
                    ? "border-[#299DCC] bg-sky-50/70"
                    : "border-slate-200 hover:bg-slate-50"
                }`}
              >
                <input
                  type="radio"
                  name="lesson-quiz"
                  value={opt.id}
                  checked={isSelected}
                  onChange={() => {
                    setSelectedOption(opt.id);
                    setQuizSubmitted(false);
                  }}
                  className="mt-1 accent-[#299DCC]"
                />
                <span className="text-sm text-slate-800">{opt.text}</span>
              </label>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={!selectedOption}
            onClick={() => setQuizSubmitted(true)}
            className="px-4 py-2 rounded-xl bg-[#10243B] hover:bg-[#17324D] disabled:opacity-45 text-white text-sm font-semibold transition-colors"
          >
            Check Answer
          </button>

          <button
            type="button"
            onClick={() => setMarkedDone(true)}
            className="px-4 py-2 rounded-xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-sm font-semibold transition-colors"
          >
            {markedDone ? "Marked Completed (Demo)" : "Mark Lesson Completed"}
          </button>
        </div>

        {quizSubmitted && chosenObj && (
          <div
            className={`rounded-xl border p-4 flex items-start gap-2.5 text-sm ${
              chosenObj.correct
                ? "bg-emerald-50 border-emerald-200 text-emerald-950"
                : "bg-amber-50 border-amber-200 text-amber-950"
            }`}
          >
            {chosenObj.correct ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            )}
            <p>{chosenObj.feedback}</p>
          </div>
        )}
      </section>

      {/* Bottom Demo Journey Action Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {lesson.prevLessonSlug ? (
            <Link
              href={`/learn/${lesson.prevLessonSlug}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <ArrowLeft className="w-4 h-4" />
              Previous Lesson
            </Link>
          ) : (
            <Link
              href="/learn"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <ArrowLeft className="w-4 h-4" />
              All Tracks
            </Link>
          )}
          {lesson.nextLessonSlug && (
            <Link
              href={`/learn/${lesson.nextLessonSlug}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Next Lesson
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#17324D] text-[#17324D] hover:bg-slate-50 text-sm font-semibold"
          >
            Go to Student Dashboard
          </Link>
          <Link
            href="/lab"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#299DCC] hover:bg-[#1D7FA8] text-[#0B1929] text-sm font-semibold"
          >
            <FlaskConical className="w-4 h-4" aria-hidden="true" />
            Practice in AI Model Lab
          </Link>
        </div>
      </div>
    </div>
  );
}
