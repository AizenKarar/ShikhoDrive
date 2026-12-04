"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SimulationBanner from "@/components/SimulationBanner";
import CourseCard from "@/components/CourseCard";
import { LEARNING_TRACKS, LESSONS } from "@/data/lessons";
import { BookOpen, Filter } from "lucide-react";

export default function LearnPage() {
  const [levelFilter, setLevelFilter] = useState("All");
  const [langFilter, setLangFilter] = useState("All");
  const [topicFilter, setTopicFilter] = useState("All");

  const topics = ["All", ...Array.from(new Set(LESSONS.map((l) => l.topic)))];

  const filteredLessons = LESSONS.filter((lesson) => {
    const matchLevel = levelFilter === "All" || lesson.level === levelFilter;
    const matchLang =
      langFilter === "All" ||
      (langFilter === "Bangla + English"
        ? lesson.language.includes("Bangla")
        : lesson.language === "English");
    const matchTopic = topicFilter === "All" || lesson.topic === topicFilter;
    return matchLevel && matchLang && matchTopic;
  });

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA]">
      <Navbar />

      <main className="flex-1 max-w-[1480px] w-full mx-auto px-4 sm:px-8 lg:px-12 py-8 space-y-8">
        <SimulationBanner
          title="Learn AI Curriculum Preview"
          detail="Browse tracks, filter by Bangla/English or level, and open interactive lessons with comprehension checks."
        />

        {/* Header */}
        <section className="space-y-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#299DCC]">
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            Curriculum Tracks
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#10243B]">
            Learn AI by Building &amp; Evaluating Models
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
            Every ShikhoDrive track pairs clear visual explanations in Bangla &amp; English with a guided experiment inside the AI Model Lab.
          </p>
        </section>

        {/* Track Overview Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {LEARNING_TRACKS.map((track) => (
            <button
              key={track.id}
              type="button"
              onClick={() => setLevelFilter(track.level)}
              className={`text-left rounded-2xl border p-5 transition-all ${
                levelFilter === track.level
                  ? "bg-gradient-to-br from-[#0284C7] to-[#4F46E5] text-white border-[#0284C7] shadow-md shadow-sky-500/15"
                  : "bg-white text-[#10243B] border-sky-100 hover:border-[#0284C7]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                    levelFilter === track.level
                      ? "bg-white/20 text-white"
                      : "bg-sky-50 text-[#0284C7]"
                  }`}
                >
                  {track.level}
                </span>
                <span
                  className={`text-xs ${
                    levelFilter === track.level ? "text-sky-100" : "text-slate-500"
                  }`}
                >
                  {track.lessonCount} lessons • {track.estimatedTime}
                </span>
              </div>
              <h2 className="font-display font-bold text-base mt-3">{track.title}</h2>
              <p
                className={`text-xs font-medium mt-0.5 ${
                  levelFilter === track.level ? "text-[#299DCC]" : "text-[#6F63C7]"
                }`}
              >
                {track.titleBn}
              </p>
              <p
                className={`text-xs mt-2 leading-relaxed ${
                  levelFilter === track.level ? "text-zinc-300" : "text-zinc-600"
                }`}
              >
                {track.description}
              </p>
            </button>
          ))}
        </section>

        {/* Filters */}
        <section className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm font-bold text-[#10243B]">
            <Filter className="w-4 h-4 text-[#299DCC]" aria-hidden="true" />
            Filter Lessons
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              aria-label="Filter by level"
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
              className="rounded-xl border border-slate-200 px-3 py-2 text-sm text-[#10243B] bg-white"
            >
              <option value="All">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>

            <select
              aria-label="Filter by language"
              value={langFilter}
              onChange={(e) => setLangFilter(e.target.value)}
              className="rounded-xl border border-slate-200 px-3 py-2 text-sm text-[#10243B] bg-white"
            >
              <option value="All">All Languages</option>
              <option value="Bangla + English">Bangla + English</option>
              <option value="English">English</option>
            </select>

            <select
              aria-label="Filter by topic"
              value={topicFilter}
              onChange={(e) => setTopicFilter(e.target.value)}
              className="rounded-xl border border-slate-200 px-3 py-2 text-sm text-[#10243B] bg-white"
            >
              {topics.map((topic) => (
                <option key={topic} value={topic}>
                  {topic === "All" ? "All Topics" : topic}
                </option>
              ))}
            </select>

            {(levelFilter !== "All" || langFilter !== "All" || topicFilter !== "All") && (
              <button
                type="button"
                onClick={() => {
                  setLevelFilter("All");
                  setLangFilter("All");
                  setTopicFilter("All");
                }}
                className="text-xs font-semibold text-[#299DCC] hover:underline px-2"
              >
                Reset
              </button>
            )}
          </div>
        </section>

        {/* Lesson Cards */}
        {filteredLessons.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-2">
            <p className="font-bold text-[#10243B]">No lessons match those filters</p>
            <p className="text-sm text-slate-600">Try resetting the level or language filter.</p>
          </div>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredLessons.map((lesson) => (
              <CourseCard key={lesson.slug} lesson={lesson} />
            ))}
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
