import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingLandingShowcase from "@/components/FloatingLandingShowcase";
import ModelDiagnosisAssistant from "@/components/ModelDiagnosisAssistant";
import ProjectCard from "@/components/ProjectCard";
import ScrollReveal from "@/components/ScrollReveal";
import PartnerMarquee from "@/components/PartnerMarquee";
import { WORKLAB_PROJECTS } from "@/data/worklab";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  FlaskConical,
  BarChart3,
  MessageSquareText,
  Cpu,
  GraduationCap,
  Wrench,
} from "lucide-react";

const PLATFORM_STEPS = [
  { num: "01", title: "Learn Concepts", desc: "Visual Bangla + English lessons with analogies and quick checks." },
  { num: "02", title: "Prepare Dataset", desc: "Choose curated datasets with class-balance & quality checks." },
  { num: "03", title: "Train in Cloud Lab", desc: "Pick approved templates with safe epoch & credit limits." },
  { num: "04", title: "Evaluate Metrics", desc: "Inspect accuracy/loss curves, confusion matrix & sample mistakes." },
  { num: "05", title: "Improve v1 → v2", desc: "Follow Model Analyzer hints, augment data, and compare versions." },
  { num: "06", title: "Build WorkLab Project", desc: "Follow step-by-step hardware & AI guides with optional kit BOMs." },
];

const KEY_MODULES = [
  {
    icon: BookOpen,
    title: "Bangla-First Learn AI",
    desc: "Interactive tracks turning ML theory into hands-on experiments for CSE, EEE, Statistics, and non-CS beginners.",
    href: "/learn",
  },
  {
    icon: FlaskConical,
    title: "Guided AI Model Lab",
    desc: "Bounded model templates with Dataset Coach validation and transparent credit estimates—no raw GPU shell.",
    href: "/lab",
  },
  {
    icon: BarChart3,
    title: "Evaluation & Model Analyzer",
    desc: "Plain-language explanations grounded in confusion matrices and measured validation curves, not opaque scores.",
    href: "/evaluation",
  },
  {
    icon: MessageSquareText,
    title: "Grounded AI Tutor",
    desc: "Bangla/English hints tied to your active lesson or run metrics (simulated prewritten preview).",
    href: "/tutor",
  },
  {
    icon: Cpu,
    title: "Project WorkLab Guides",
    desc: "Multi-phase step-by-step engineering & AI build guides, plus optional verified-BOM equipment bundles.",
    href: "/worklab",
  },
  {
    icon: GraduationCap,
    title: "Campus & Club Portals",
    desc: "Seat management, assigned labs, pooled credits, and progress reporting designed for Bangladesh universities.",
    href: "/pricing",
  },
];

export default function HomePage() {
  const featuredWorklab = WORKLAB_PROJECTS.slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#070B14] transition-colors">
      <Navbar />

      <main className="flex-1">
        {/* Floating Multi-Page Landing Showcase */}
        <FloatingLandingShowcase />

        {/* Scroll Section 1: Problem & Bounded Pipeline Blueprint */}
        <section id="problem" className="max-w-[1480px] mx-auto px-4 sm:px-8 lg:px-12 py-20">
          <ScrollReveal>
            <div className="bg-white dark:bg-[#0F172A] rounded-3xl border-2 border-slate-200 dark:border-slate-700 p-7 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center shadow-sm">
              <div className="lg:col-span-5 space-y-5">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#4338CA] dark:text-indigo-300">
                  The Practical Skills Gap
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#091526] dark:text-white tracking-tight leading-tight">
                  From memorizing definitions to training &amp; explaining real models.
                </h2>
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                  Many university students encounter AI in lectures, yet struggle to complete an end-to-end ML workflow independently: preparing clean datasets, accessing reliable compute, diagnosing overfitting, and presenting verifiable projects.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                  <div className="rounded-2xl bg-sky-50 dark:bg-sky-950/40 border border-sky-300 dark:border-sky-800 p-4">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#0369A1] dark:text-sky-400">
                      Primary SDG
                    </p>
                    <p className="font-display text-sm font-bold text-[#091526] dark:text-white mt-1">
                      SDG 4 — Target 4.4
                    </p>
                    <p className="text-xs text-slate-700 dark:text-slate-300 mt-1">
                      Measurable practical AI/ML skills &amp; portfolios.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-300 dark:border-indigo-800 p-4">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#4338CA] dark:text-indigo-300">
                      Guardrailed Compute
                    </p>
                    <p className="font-display text-sm font-bold text-[#091526] dark:text-white mt-1">
                      Whitelisted Templates
                    </p>
                    <p className="text-xs text-slate-700 dark:text-slate-300 mt-1">
                      Predictable credits, no broken CUDA setup.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-2xl overflow-hidden border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 p-2">
                  <Image
                    src="/images/editorial-pipeline.svg"
                    alt="ShikhoDrive bounded dataset-to-analyzer pipeline architecture"
                    width={720}
                    height={440}
                    unoptimized
                    className="w-full h-auto rounded-xl"
                  />
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* Scroll Section 1B: AI-Powered Model Diagnosis & Learning Assistant */}
        <section id="ai-diagnosis" className="max-w-[1480px] mx-auto px-4 sm:px-8 lg:px-12 pb-20">
          <ScrollReveal>
            <ModelDiagnosisAssistant />
          </ScrollReveal>
        </section>

        {/* Scroll Section 2: 6-Step Platform Loop */}
        <section id="how-it-works" className="max-w-[1480px] mx-auto px-4 sm:px-8 lg:px-12 pb-20">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0284C7]">
                  Platform Workflow
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#10243B] mt-1">
                  One Guided Loop: Learn → Train → Evaluate → Build
                </h2>
              </div>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#10243B] hover:text-[#0284C7] transition-colors"
              >
                Jump to Student Dashboard
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PLATFORM_STEPS.map((st, idx) => (
              <ScrollReveal key={st.num} delay={idx * 70}>
                <div className="h-full bg-white dark:bg-[#0F172A] rounded-2xl border-2 border-slate-200 dark:border-slate-700 p-6 flex flex-col justify-between gap-4 hover:border-[#0284C7] dark:hover:border-sky-400 transition-colors shadow-xs">
                  <span className="font-mono text-xs font-bold text-[#0284C7] dark:text-sky-400 tracking-wider">
                    STEP {st.num}
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-[#091526] dark:text-white text-lg">{st.title}</h3>
                    <p className="text-sm text-slate-700 dark:text-slate-300 mt-1.5 leading-relaxed">{st.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Scroll Section 3: Core Modules Bento Grid */}
        <section className="bg-slate-50 dark:bg-[#0B1220] border-y border-slate-200 dark:border-slate-800 py-20">
          <div className="max-w-[1480px] mx-auto px-4 sm:px-8 lg:px-12">
            <ScrollReveal>
              <div className="max-w-2xl mb-10">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#4338CA] dark:text-indigo-300">
                  Core Modules
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#091526] dark:text-white mt-1">
                  Every stage of practical AI learning in one workspace.
                </h2>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {KEY_MODULES.map((mod, idx) => {
                const Icon = mod.icon;
                return (
                  <ScrollReveal key={mod.title} delay={idx * 70}>
                    <Link
                      href={mod.href}
                      className="h-full group rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0F172A] hover:border-[#0284C7] dark:hover:border-sky-400 p-6 transition-all flex flex-col justify-between shadow-xs"
                    >
                      <div>
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0284C7] to-[#4F46E5] text-white flex items-center justify-center mb-5 shadow-xs">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <h3 className="font-display font-bold text-lg text-[#091526] dark:text-white">
                          {mod.title}
                        </h3>
                        <p className="text-sm text-slate-700 dark:text-slate-300 mt-2 leading-relaxed">{mod.desc}</p>
                      </div>
                      <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-[#0284C7] dark:text-sky-400 group-hover:text-[#0369A1] transition-colors">
                        Open module
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </Link>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Scroll Section 4: WorkLab Engineering Blueprint Showcase */}
        <section className="max-w-[1480px] mx-auto px-4 sm:px-8 lg:px-12 pt-20 pb-12">
          <ScrollReveal>
            <div className="bg-gradient-to-br from-[#EEF6FF] via-white to-[#EEF2FF] dark:from-[#0F172A] dark:via-[#0F172A] dark:to-indigo-950/50 text-[#091526] dark:text-white rounded-3xl border-2 border-sky-200 dark:border-slate-700 p-7 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center shadow-sm">
              <div className="lg:col-span-7">
                <div className="rounded-2xl overflow-hidden border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 p-2">
                  <Image
                    src="/images/editorial-hardware.svg"
                    alt="WorkLab AI Smart Car hardware schematic and multi-phase engineering blueprint"
                    width={720}
                    height={440}
                    unoptimized
                    className="w-full h-auto rounded-xl"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 space-y-5">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0369A1] dark:text-sky-400">
                  <Wrench className="w-3.5 h-3.5" aria-hidden="true" />
                  WorkLab Engineering Guides
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight leading-tight text-[#091526] dark:text-white">
                  Detailed build guides first. Optional kits when you want them.
                </h2>
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                  Each WorkLab project walks you through mechanical assembly, power protection, GPIO wiring, dataset collection, and local model inference—with verification checkpoints at every phase.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Link
                    href="/worklab/ai-smart-car"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-sm transition-colors shadow-sm"
                  >
                    Read AI Smart Car Guide
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/worklab"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full border-2 border-indigo-300 bg-indigo-50 hover:bg-indigo-100 text-[#4338CA] dark:border-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-200 font-bold text-sm transition-colors"
                  >
                    All Projects
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* Scroll Section 5: Featured WorkLab Projects */}
        <section className="max-w-[1480px] mx-auto px-4 sm:px-8 lg:px-12 py-12">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0284C7] dark:text-sky-400">
                  Project WorkLab
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#091526] dark:text-white mt-1">
                  Step-by-Step Build Guides &amp; Optional Kits
                </h2>
              </div>
              <Link
                href="/worklab"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#091526] dark:text-white hover:text-[#0284C7]"
              >
                Browse all WorkLab projects
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredWorklab.map((proj, idx) => (
              <ScrollReveal key={proj.slug} delay={idx * 90}>
                <ProjectCard project={proj} />
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="max-w-[1480px] mx-auto px-4 sm:px-8 lg:px-12 pb-16">
          <ScrollReveal>
            <div className="marble-glow rounded-3xl border-2 border-sky-200 dark:border-slate-700 text-[#091526] dark:text-white p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm">
              <div className="space-y-2 max-w-xl">
                <h2 className="font-display text-2xl sm:text-4xl font-bold">
                  Ready to walk through the learner journey?
                </h2>
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300">
                  Start with Lesson 1, configure a bounded training run in Model Lab, inspect simulated v1 vs. v2 metrics, and preview Campus B2B plans.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/learn/build-your-first-image-classifier"
                  className="px-6 py-3.5 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-sm transition-colors shadow-sm"
                >
                  Start Beginner Lesson
                </Link>
                <Link
                  href="/pricing"
                  className="px-6 py-3.5 rounded-full border-2 border-indigo-300 bg-white hover:bg-indigo-50 text-[#4338CA] dark:border-indigo-700 dark:bg-slate-800 dark:text-indigo-200 font-bold text-sm transition-colors"
                >
                  Campus Pricing
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* Scrolling Target Partners Marquee at the end of landing page */}
        <PartnerMarquee />
      </main>

      <Footer />
    </div>
  );
}
