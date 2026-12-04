"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SimulationBanner from "@/components/SimulationBanner";
import ProjectCard from "@/components/ProjectCard";
import { WORKLAB_PROJECTS } from "@/data/worklab";
import { Cpu } from "lucide-react";

const CATEGORIES = ["All", "Dataset-Only", "Hardware Kit", "SDG Impact"];

export default function WorkLabPage() {
  const [category, setCategory] = useState("All");

  const filtered =
    category === "All"
      ? WORKLAB_PROJECTS
      : WORKLAB_PROJECTS.filter((p) => p.category === category);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA]">
      <Navbar />

      <main className="flex-1 max-w-[1480px] w-full mx-auto px-4 sm:px-8 lg:px-12 py-8 space-y-8">
        <SimulationBanner
          title="Project WorkLab — Detailed Step-by-Step Build Guides"
          detail="Follow complete hardware & AI engineering instructions using your own parts, or optionally explore compatible kit bundles."
        />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#299DCC]">
              <Cpu className="w-4 h-4" aria-hidden="true" />
              Project WorkLab • Guided Engineering Projects
            </span>
            <h1 className="text-3xl font-extrabold text-[#10243B]">
              Step-by-Step AI &amp; Hardware Build Guides
            </h1>
            <p className="text-sm sm:text-base text-slate-600">
              Every project includes multi-phase wiring, dataset, model-training, and safety verification steps—plus an optional compatible parts list if you want to order a kit.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter WorkLab projects">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                  category === cat
                    ? "bg-[#10243B] text-white border-[#10243B]"
                    : "bg-white text-[#10243B] border-slate-200 hover:bg-slate-50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((proj) => (
            <ProjectCard key={proj.slug} project={proj} />
          ))}
        </section>
      </main>

      <Footer />
    </div>
  );
}
