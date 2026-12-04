import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DemoWalkthroughModal from "@/components/DemoWalkthroughModal";
import ProjectCard from "@/components/ProjectCard";
import { WORKLAB_PROJECTS } from "@/data/worklab";
import {
  ArrowRight,
  BookOpen,
  FlaskConical,
  BarChart3,
  ShieldCheck,
  MessageSquareText,
  Cpu,
  GraduationCap,
  CheckCircle2,
  Layers,
} from "lucide-react";

const PLATFORM_STEPS = [
  { num: "01", title: "Learn Concepts", desc: "Visual Bangla + English lessons with analogies and quick checks." },
  { num: "02", title: "Prepare Dataset", desc: "Choose curated datasets with class-balance & quality checks." },
  { num: "03", title: "Train in Cloud Lab", desc: "Pick approved templates with safe epoch & credit limits (simulated here)." },
  { num: "04", title: "Evaluate Metrics", desc: "Inspect accuracy/loss curves, confusion matrix & sample mistakes." },
  { num: "05", title: "Improve v1 → v2", desc: "Follow Model Analyzer hints, augment data, and compare versions." },
  { num: "06", title: "Build WorkLab Project", desc: "Save portfolio entries or explore BOM-verified hardware kits." },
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
    desc: "Bangla/English hints tied to your active lesson or run metrics (shown as static prewritten preview in Stage 1).",
    href: "/tutor",
  },
  {
    icon: Cpu,
    title: "Project WorkLab & Kits",
    desc: "Step-by-step project guides with verified BOMs, supplier placeholders, and safety rules for physical builds.",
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
    <div className="min-h-screen flex flex-col bg-[#F4F7FA]">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#0B1929] via-[#10243B] to-[#17324D] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#299DCC]/15 border border-[#299DCC]/40 text-xs font-semibold text-sky-200">
                <span>Bangla-First Practical AI Learning • Bangladesh</span>
              </div>

              <div className="space-y-3">
                <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                  How to Train Your AI.
                </h1>
                <p className="text-lg sm:text-xl font-semibold text-[#299DCC]">
                  Learn AI. Train Models. Drive Innovation.
                </p>
                <p className="text-base text-slate-200 leading-relaxed max-w-xl">
                  ShikhoDrive helps university students understand AI through visual lessons, train real machine-learning models in guided cloud labs, analyze results and build practical projects.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/lab"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#299DCC] hover:bg-[#1D7FA8] text-[#0B1929] font-bold text-sm transition-colors shadow-md"
                >
                  Explore AI Lab
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/learn"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#10243B] hover:bg-slate-100 font-bold text-sm transition-colors"
                >
                  Explore Learning Paths
                </Link>
                <DemoWalkthroughModal />
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                  No GPU laptop required
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#299DCC]" aria-hidden="true" />
                  Interactive Prototype (Simulated Runs)
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-white/15 bg-[#10243B]/60 p-3 shadow-2xl">
                <Image
                  src="/images/hero-lab.svg"
                  alt="ShikhoDrive Model Lab simulated workspace preview"
                  width={640}
                  height={420}
                  unoptimized
                  priority
                  className="w-full h-auto rounded-xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Problem & Access-to-Practice Promise */}
        <section id="problem" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6F63C7]">
                The Practical Skills Gap in Bangladesh
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#10243B]">
                From memorizing definitions to training &amp; explaining real models
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Many university students encounter AI concepts in lectures, yet struggle to complete an end-to-end ML workflow independently: preparing clean datasets, accessing reliable compute, diagnosing overfitting, and presenting verifiable projects.
              </p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                ShikhoDrive bridges that gap with structured Bangla-first lessons, bounded cloud model templates (with transparent compute credits rather than unrestricted GPU rentals), and hardware-ready WorkLab kits.
              </p>
            </div>
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              <div className="rounded-xl bg-[#F4F7FA] border border-slate-200 p-4">
                <p className="text-xs font-bold uppercase text-[#299DCC]">Primary SDG Alignment</p>
                <p className="text-sm font-bold text-[#10243B] mt-1">SDG 4 — Target 4.4</p>
                <p className="text-xs text-slate-600 mt-1">
                  Measurable practical AI/ML skills via completed training runs, pre/post assessments &amp; portfolios.
                </p>
              </div>
              <div className="rounded-xl bg-[#F4F7FA] border border-slate-200 p-4">
                <p className="text-xs font-bold uppercase text-[#6F63C7]">Interactive Preview</p>
                <p className="text-sm font-bold text-[#10243B] mt-1">Simulated End-to-End Flow</p>
                <p className="text-xs text-slate-600 mt-1">
                  Explore lessons, bounded model training, evaluation curves, tutor previews, and WorkLab build guides.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 6-Step Platform Loop */}
        <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#299DCC]">
                Platform Workflow
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#10243B] mt-1">
                One Guided Loop: Learn → Train → Evaluate → Build
              </h2>
            </div>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#17324D] hover:text-[#299DCC]"
            >
              Jump to Student Dashboard
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PLATFORM_STEPS.map((st) => (
              <div
                key={st.num}
                className="bg-white rounded-2xl border border-slate-200 p-5 flex items-start gap-4"
              >
                <span className="shrink-0 w-10 h-10 rounded-xl bg-[#10243B] text-[#299DCC] font-mono font-bold text-sm flex items-center justify-center">
                  {st.num}
                </span>
                <div>
                  <h3 className="font-bold text-[#10243B] text-base">{st.title}</h3>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">{st.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Key Modules Grid */}
        <section className="bg-white border-y border-slate-200 py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6F63C7] inline-flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                Core Modules
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#10243B] mt-1">
                Every stage of practical AI learning in one workspace
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {KEY_MODULES.map((mod) => {
                const Icon = mod.icon;
                return (
                  <Link
                    key={mod.title}
                    href={mod.href}
                    className="group rounded-2xl border border-slate-200 bg-[#F4F7FA]/60 hover:bg-white hover:border-[#299DCC] p-5 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-[#10243B] text-[#299DCC] flex items-center justify-center mb-4">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-bold text-base text-[#10243B] group-hover:text-[#299DCC] transition-colors">
                        {mod.title}
                      </h3>
                      <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{mod.desc}</p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#17324D]">
                      Open module
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Featured WorkLab Projects */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#299DCC]">
                Project WorkLab
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#10243B] mt-1">
                Dataset-Only Labs &amp; Optional Robotics Kits
              </h2>
            </div>
            <Link
              href="/worklab"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#17324D] hover:text-[#299DCC]"
            >
              Browse all WorkLab projects
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredWorklab.map((proj) => (
              <ProjectCard key={proj.slug} project={proj} />
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="rounded-3xl bg-[#10243B] text-white p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="text-2xl sm:text-3xl font-bold">
                Ready to walk through the Stage 1 learner journey?
              </h2>
              <p className="text-sm text-slate-300">
                Start with Lesson 1, configure a bounded training demo in Model Lab, inspect simulated v1 vs. v2 metrics, and preview Campus B2B plans.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/learn/build-your-first-image-classifier"
                className="px-5 py-3 rounded-xl bg-[#299DCC] hover:bg-[#1D7FA8] text-[#0B1929] font-bold text-sm transition-colors"
              >
                Start Beginner Lesson
              </Link>
              <Link
                href="/pricing"
                className="px-5 py-3 rounded-xl border border-white/25 hover:bg-white/10 text-white font-bold text-sm transition-colors"
              >
                Campus Pricing
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
