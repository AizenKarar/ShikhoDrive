import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#09090B] text-zinc-400 border-t border-white/10 mt-auto">
      <div className="max-w-[1480px] mx-auto px-4 sm:px-8 lg:px-12 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <Image
                src="/images/logo-mark.svg"
                alt="ShikhoDrive mark"
                width={32}
                height={32}
                unoptimized
                className="w-8 h-8 rounded-lg ring-1 ring-white/15"
              />
              <span className="font-display font-bold text-white text-lg">ShikhoDrive</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight max-w-md">
              Learn AI. Train Models. Drive Innovation.
            </h2>
            <p className="text-sm text-zinc-400 max-w-md leading-relaxed">
              Bangla-first, project-based AI learning and bounded cloud model-building platform for university students and institutions in Bangladesh.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-zinc-300">
              <span className="w-1.5 h-1.5 rounded-full bg-[#299DCC]" />
              <span>SDG 4 • Target 4.4 Practical Digital &amp; ML Skills</span>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500 mb-4">
              Workflow
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/learn" className="hover:text-white transition-colors">Learn AI Tracks</Link></li>
              <li><Link href="/lesson" className="hover:text-white transition-colors">Sample Lesson</Link></li>
              <li><Link href="/dashboard" className="hover:text-white transition-colors">Student Dashboard</Link></li>
              <li><Link href="/lab" className="hover:text-white transition-colors">AI Model Lab</Link></li>
              <li><Link href="/lab/monitor" className="hover:text-white transition-colors">Training Monitor</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500 mb-4">
              Evaluation &amp; Projects
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/evaluation" className="hover:text-white transition-colors">Model Evaluation</Link></li>
              <li><Link href="/tutor" className="hover:text-white transition-colors">AI Tutor Preview</Link></li>
              <li><Link href="/worklab" className="hover:text-white transition-colors">Project WorkLab</Link></li>
              <li><Link href="/worklab/ai-smart-car" className="hover:text-white transition-colors">AI Smart Car Guide</Link></li>
              <li><Link href="/pricing" className="hover:text-white transition-colors">Pricing &amp; Universities</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <p>
            ShikhoDrive Interactive Prototype — Simulated training runs, metrics, tutor replies &amp; sample orders.
          </p>
          <p>Pricing &amp; kit listings shown are proposed hypotheses.</p>
        </div>
      </div>
    </footer>
  );
}
