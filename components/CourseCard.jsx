import Link from "next/link";
import { Clock, ArrowRight, Globe2 } from "lucide-react";

export default function CourseCard({ lesson }) {
  const levelBadge =
    lesson.level === "Beginner"
      ? "bg-emerald-50 text-emerald-800 border-emerald-200"
      : lesson.level === "Intermediate"
      ? "bg-sky-50 text-sky-800 border-sky-200"
      : "bg-indigo-50 text-indigo-800 border-indigo-200";

  return (
    <article className="bg-white rounded-2xl border border-sky-100 hover:border-[#0284C7] transition-colors p-5 flex flex-col justify-between shadow-2xs">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${levelBadge}`}>
            {lesson.level}
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-zinc-500 font-medium">
            <Globe2 className="w-3.5 h-3.5 text-[#299DCC]" aria-hidden="true" />
            {lesson.language}
          </span>
        </div>

        <div>
          <h3 className="font-display text-base font-bold text-[#10243B] leading-snug">{lesson.title}</h3>
          <p className="text-xs text-[#6F63C7] font-medium mt-0.5">{lesson.titleBn}</p>
        </div>

        <p className="text-sm text-zinc-600 leading-relaxed">{lesson.summary}</p>
      </div>

      <div className="mt-5 pt-4 border-t border-zinc-100 flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500">
          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
          {lesson.duration} • {lesson.topic}
        </span>
        <Link
          href={`/learn/${lesson.slug}`}
          className="inline-flex items-center gap-1 text-sm font-semibold text-[#0284C7] hover:text-[#0369A1] transition-colors"
        >
          Open Lesson
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
