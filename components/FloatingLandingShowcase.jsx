"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import DemoWalkthroughModal from "@/components/DemoWalkthroughModal";
import {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Cpu,
  FlaskConical,
  MessageSquareText,
  Sparkles,
} from "lucide-react";

const STAY_DURATION_MS = 5500;

const FLOATING_PAGES = [
  {
    id: "overview",
    route: "shikhodrive.app/",
    badge: "Bangla-First Practical AI Platform",
    icon: Sparkles,
    title: "How to Train Your AI.",
    subtitle: "Learn AI. Train Models. Drive Innovation.",
    description:
      "ShikhoDrive helps university students in Bangladesh move from memorizing AI theory to training models in guided cloud labs and building real projects—no GPU laptop required.",
    ctaLabel: "Explore AI Lab",
    ctaHref: "/lab",
    secondaryHref: "/learn",
    secondaryLabel: "Explore Paths",
    visualType: "image",
    imageSrc: "/images/hero-lab.svg",
    imageAlt: "ShikhoDrive Model Lab simulated workspace preview",
    showWalkthrough: true,
  },
  {
    id: "learn",
    route: "shikhodrive.app/learn",
    badge: "Bangla + English Visual Tracks",
    icon: BookOpen,
    title: "Visual Lessons in Bangla & English.",
    subtitle: "Built for CSE, EEE, Statistics & Beginners",
    description:
      "Understand core ML concepts through intuitive visual analogy cards, interactive tracks from Beginner to Advanced, and instant comprehension checks.",
    ctaLabel: "Open Learn AI",
    ctaHref: "/learn",
    secondaryHref: "/learn/build-your-first-image-classifier",
    secondaryLabel: "Start Lesson 1",
    visualType: "image",
    imageSrc: "/images/kit-classifier.svg",
    imageAlt: "Visual image classification lesson preview",
  },
  {
    id: "lab",
    route: "shikhodrive.app/lab",
    badge: "Guardrailed Cloud Training",
    icon: FlaskConical,
    title: "Guided AI Model Lab.",
    subtitle: "Curated Datasets · Dataset Coach · Safe Credits",
    description:
      "Choose local datasets like Campus Waste Sorting, run Dataset Coach quality checks, pick whitelisted templates like MobileNetV2, and train with predictable credit limits.",
    ctaLabel: "Open Model Lab",
    ctaHref: "/lab",
    secondaryHref: "/lab/monitor",
    secondaryLabel: "View Run Monitor",
    visualType: "image",
    imageSrc: "/images/editorial-pipeline.svg",
    imageAlt: "ShikhoDrive bounded dataset-to-analyzer pipeline architecture",
  },
  {
    id: "evaluation",
    route: "shikhodrive.app/evaluation",
    badge: "AI-Powered Model Diagnosis & Assistant",
    icon: BarChart3,
    title: "AI That Diagnoses Models, Not Just Chats.",
    subtitle: "Metrics · Mistakes · Simple Why · Experiment · v1 → v2",
    description:
      "ShikhoDrive's AI ingests your metrics, inspects wrong predictions and dataset info, explains root causes in simple language, recommends a specific experiment, and compares v1 vs. v2 after retraining.",
    ctaLabel: "Try AI Diagnosis",
    ctaHref: "/evaluation",
    secondaryHref: "/tutor",
    secondaryLabel: "Preview AI Tutor",
    visualType: "metricsCard",
  },
  {
    id: "worklab",
    route: "shikhodrive.app/worklab",
    badge: "Hardware Guides & Campus Portals",
    icon: Cpu,
    title: "Project WorkLab & University Portals.",
    subtitle: "Step-by-Step Build Guides · Optional Kits",
    description:
      "Turn trained models into hardware builds like the AI Smart Car and Hand Gesture Controller with phased wiring guides, optional BDT BOM kits, and campus licences.",
    ctaLabel: "Browse WorkLab",
    ctaHref: "/worklab",
    secondaryHref: "/pricing",
    secondaryLabel: "Campus Pricing",
    visualType: "image",
    imageSrc: "/images/editorial-hardware.svg",
    imageAlt: "WorkLab AI Smart Car hardware schematic and multi-phase engineering blueprint",
  },
];

function EvaluationPreviewCard() {
  return (
    <div className="rounded-2xl border-2 border-sky-200 dark:border-slate-700 bg-gradient-to-br from-[#EEF7FF] via-white to-[#EEF2FF] dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/60 p-5 sm:p-6 space-y-4 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#0369A1] dark:text-sky-400 font-bold">
            Simulated Run Comparison
          </span>
          <p className="font-display text-base font-bold text-[#091526] dark:text-white mt-0.5">
            Campus Waste Classifier · v1 → v2
          </p>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-500/20 border border-emerald-300 dark:border-emerald-400/30 text-emerald-900 dark:text-emerald-300 text-[11px] font-bold">
          +13 pts Val Accuracy
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/80 p-3.5">
          <p className="text-[11px] font-mono text-slate-600 dark:text-slate-400">Baseline (v1)</p>
          <p className="font-display text-2xl font-bold text-[#091526] dark:text-slate-100 mt-1">76%</p>
          <div className="mt-2 h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
            <div className="h-full w-[76%] rounded-full bg-slate-500 dark:bg-slate-400" />
          </div>
        </div>
        <div className="rounded-xl border-2 border-[#0284C7] dark:border-sky-500/60 bg-sky-50 dark:bg-sky-950/40 p-3.5">
          <p className="text-[11px] font-mono text-[#0369A1] dark:text-sky-400 font-bold">After Retrain (v2)</p>
          <p className="font-display text-2xl font-bold text-[#091526] dark:text-white mt-1">89%</p>
          <div className="mt-2 h-1.5 rounded-full bg-sky-200 dark:bg-sky-900 overflow-hidden">
            <div className="h-full w-[89%] rounded-full bg-[#0284C7] dark:bg-sky-400" />
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/80 p-3.5 space-y-2">
        <div className="flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-400 font-mono">
          <span>Validation Loss Curve</span>
          <span className="text-emerald-800 dark:text-emerald-300 font-bold">Overfitting Risk: Low</span>
        </div>
        <svg
          viewBox="0 0 320 72"
          className="w-full h-14 overflow-visible"
          role="img"
          aria-label="Simulated validation loss improvement from v1 to v2"
        >
          <path
            d="M 8 18 Q 85 26, 160 40 T 312 46"
            fill="none"
            stroke="#64748B"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          <path
            d="M 8 16 Q 90 36, 175 54 T 312 64"
            fill="none"
            stroke="#0284C7"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="312" cy="64" r="4" fill="#0284C7" />
        </svg>
      </div>

      <div className="rounded-xl border border-indigo-300 dark:border-indigo-500/40 bg-indigo-50 dark:bg-indigo-950/40 p-3.5 flex items-start gap-2.5">
        <MessageSquareText className="w-4 h-4 text-[#4338CA] dark:text-indigo-300 shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed">
          <span className="font-bold text-[#091526] dark:text-white">AI Diagnosis:</span> Bright glare confused bottles with cups in v1—MobileNetV2 (224px) + brightness augmentation cut those errors by 64%.
        </p>
      </div>
    </div>
  );
}

function getCircularOffset(index, activeIndex, total) {
  let offset = index - activeIndex;
  const half = Math.floor(total / 2);
  if (offset > half) offset -= total;
  if (offset < -half) offset += total;
  return offset;
}

export default function FloatingLandingShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const total = FLOATING_PAGES.length;

  useEffect(() => {
    if (isHovered) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, STAY_DURATION_MS);

    return () => clearInterval(timer);
  }, [isHovered, total]);

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <section
      aria-label="ShikhoDrive floating pages showcase"
      className="relative overflow-hidden marble-glow text-[#091526] dark:text-slate-100 border-b border-slate-200 dark:border-slate-800 py-12 sm:py-16 lg:py-20"
    >
      {/* Static ambient background glow (no breathing animation) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-sky-300/20 dark:bg-sky-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 w-[28rem] h-[28rem] rounded-full bg-indigo-300/15 dark:bg-indigo-500/15 blur-3xl"
      />

      <div className="relative max-w-[1600px] mx-auto px-4 sm:px-8">
        {/* Circular Carousel Stage */}
        <div
          className="relative grid items-center justify-items-center"
          style={{ perspective: "1400px" }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {FLOATING_PAGES.map((page, idx) => {
            const offset = getCircularOffset(idx, activeIndex, total);
            const isCenter = offset === 0;
            const isSide = Math.abs(offset) === 1;
            const PageIcon = page.icon;

            const angleRad = (offset * 2 * Math.PI) / total;
            const sinA = Math.sin(angleRad);
            const cosA = Math.cos(angleRad);

            // True circular arc: front center at 0°, side blurred pages at ±72°, back at ±144°
            const translateX = sinA * 69;
            const translateY = (1 - cosA) * 18;
            const rotateY = -sinA * 18;
            const scale = isCenter ? 1 : isSide ? 0.84 : 0.68;
            const opacity = isCenter ? 1 : isSide ? 0.62 : 0;
            const blurValue = isCenter ? "blur(0px)" : isSide ? "blur(5px)" : "blur(10px)";
            const zIndex = isCenter ? 30 : isSide ? 20 : 10;
            const HeadingTag = idx === 0 ? "h1" : "h2";

            return (
              <div
                key={page.id}
                onClick={
                  isSide ? () => setActiveIndex(idx) : undefined
                }
                aria-hidden={!isCenter}
                style={{
                  transform: `translate3d(${translateX.toFixed(2)}%, ${translateY.toFixed(1)}px, 0) scale(${scale}) rotateY(${rotateY.toFixed(1)}deg)`,
                  opacity,
                  filter: blurValue,
                  zIndex,
                  transition:
                    "transform 850ms cubic-bezier(0.22, 1, 0.36, 1), opacity 650ms ease, filter 700ms ease",
                }}
                className={`col-start-1 row-start-1 w-full max-w-[1040px] will-change-transform ${
                  isCenter
                    ? "pointer-events-auto"
                    : isSide
                    ? "cursor-pointer"
                    : "pointer-events-none"
                }`}
              >
                <div
                  className={`rounded-3xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0F172A]/95 backdrop-blur-xl shadow-[0_28px_75px_-18px_rgba(2,132,199,0.22)] dark:shadow-[0_28px_80px_-18px_rgba(14,165,233,0.25)] overflow-hidden ${
                    !isCenter ? "pointer-events-none select-none" : ""
                  }`}
                >
                  {/* Minimal bright window bar */}
                  <div className="flex items-center gap-3 px-5 sm:px-7 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80">
                    <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    </div>
                    <div className="px-3 py-0.5 rounded-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-[11px] font-mono text-slate-700 dark:text-slate-300 truncate">
                      {page.route}
                    </div>
                  </div>

                  {/* Page body */}
                  <div className="p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                    <div className="lg:col-span-6 space-y-5">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100/90 dark:bg-sky-950/60 border border-sky-300 dark:border-sky-700 text-[11px] uppercase tracking-[0.14em] font-bold text-[#0369A1] dark:text-sky-300">
                        <PageIcon className="w-3.5 h-3.5 text-[#0284C7] dark:text-sky-400" aria-hidden="true" />
                        <span>{page.badge}</span>
                      </div>

                      <div className="space-y-3">
                        <HeadingTag className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.08] text-[#091526] dark:text-white">
                          {page.title}
                        </HeadingTag>
                        <p className="font-display text-base sm:text-lg font-bold text-[#0284C7] dark:text-sky-400">
                          {page.subtitle}
                        </p>
                        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                          {page.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <Link
                          href={page.ctaHref}
                          tabIndex={isCenter ? 0 : -1}
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-sm transition-colors shadow-sm"
                        >
                          {page.ctaLabel}
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                        <Link
                          href={page.secondaryHref}
                          tabIndex={isCenter ? 0 : -1}
                          className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-indigo-50 text-[#4338CA] hover:bg-indigo-100 border border-indigo-300 dark:bg-indigo-950/60 dark:text-indigo-200 dark:border-indigo-700 dark:hover:bg-indigo-900/70 font-bold text-sm transition-colors"
                        >
                          {page.secondaryLabel}
                        </Link>
                        {page.showWalkthrough && isCenter && <DemoWalkthroughModal />}
                      </div>
                    </div>

                    <div className="lg:col-span-6">
                      {page.visualType === "metricsCard" ? (
                        <EvaluationPreviewCard />
                      ) : (
                        <div className="rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-2.5 sm:p-3">
                          <Image
                            src={page.imageSrc}
                            alt={page.imageAlt}
                            width={660}
                            height={430}
                            unoptimized
                            priority={idx === 0}
                            className="w-full h-auto rounded-xl"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Subtle side navigation arrows */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous page"
            className="hidden sm:flex absolute left-2 lg:left-6 z-40 w-10 h-10 rounded-full bg-white hover:bg-slate-100 border-2 border-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 dark:border-slate-600 items-center justify-center text-[#091526] dark:text-white shadow-md transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next page"
            className="hidden sm:flex absolute right-2 lg:right-6 z-40 w-10 h-10 rounded-full bg-white hover:bg-slate-100 border-2 border-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 dark:border-slate-600 items-center justify-center text-[#091526] dark:text-white shadow-md transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Minimal dots only (no timer bar or labels) */}
        <div className="mt-7 flex items-center justify-center gap-2">
          {FLOATING_PAGES.map((page, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={page.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to ${page.title}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  active
                    ? "w-7 bg-[#0284C7] dark:bg-sky-400"
                    : "w-2 bg-slate-300 hover:bg-slate-400 dark:bg-slate-700 dark:hover:bg-slate-500"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
