import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, Cpu, Database } from "lucide-react";
import { formatBDT } from "@/lib/formatters";

export default function ProjectCard({ project }) {
  return (
    <article className="bg-white rounded-2xl border border-sky-100 hover:border-[#0284C7] transition-colors overflow-hidden flex flex-col shadow-2xs">
      <div className="bg-sky-50/80 p-3 border-b border-sky-100">
        <Image
          src={project.image}
          alt={project.title}
          width={480}
          height={300}
          unoptimized
          className="w-full h-44 object-cover rounded-xl"
        />
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-sky-50 text-[#17324D] border border-sky-200">
              {project.hasHardware ? (
                <Cpu className="w-3 h-3 text-[#299DCC]" aria-hidden="true" />
              ) : (
                <Database className="w-3 h-3 text-[#6F63C7]" aria-hidden="true" />
              )}
              {project.category}
            </span>
            <span className="text-xs font-medium text-slate-500">{project.level}</span>
          </div>

          <div>
            <h3 className="text-base font-bold text-[#10243B]">{project.title}</h3>
            <p className="text-xs text-[#6F63C7] font-medium">{project.titleBn}</p>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">{project.summary}</p>
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
          <div>
            <p className="text-[11px] text-slate-500 flex items-center gap-1">
              <Clock className="w-3 h-3" aria-hidden="true" />
              {project.estimatedTime} • {project.buildPhases?.length || 3} Build Phases
            </p>
            <p className="text-xs font-semibold text-[#6F63C7] mt-0.5">
              {project.hasHardware
                ? `Step-by-step guide • Optional kit ${formatBDT(project.kitPricePlaceholder)}`
                : "Step-by-step digital guide (No hardware)"}
            </p>
          </div>

          <Link
            href={`/worklab/${project.slug}`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs sm:text-sm font-semibold transition-colors shrink-0"
          >
            View Build Guide
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
