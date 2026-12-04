import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#10243B] text-slate-300 border-t border-white/10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <Image
                src="/images/logo-mark.svg"
                alt="ShikhoDrive mark"
                width={32}
                height={32}
                unoptimized
                className="w-8 h-8 rounded-lg"
              />
              <div>
                <p className="font-bold text-white text-base">ShikhoDrive</p>
                <p className="text-xs text-[#299DCC]">How to Train Your AI • Learn AI. Train Models. Drive Innovation.</p>
              </div>
            </div>
            <p className="text-sm text-slate-300 max-w-md leading-relaxed">
              Bangla-first, project-based AI learning and bounded cloud model-building platform concept for university students and departments in Bangladesh.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#17324D] border border-[#299DCC]/30 text-xs text-sky-100">
              <span className="font-semibold text-[#299DCC]">SDG 4 • Target 4.4</span>
              <span>Technical &amp; practical AI/ML skills for youth</span>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-3">
              Demo Journey
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/learn" className="hover:text-[#299DCC] transition-colors">Learn AI Tracks</Link></li>
              <li><Link href="/lesson" className="hover:text-[#299DCC] transition-colors">Sample Lesson</Link></li>
              <li><Link href="/dashboard" className="hover:text-[#299DCC] transition-colors">Student Dashboard</Link></li>
              <li><Link href="/lab" className="hover:text-[#299DCC] transition-colors">AI Model Lab</Link></li>
              <li><Link href="/lab/monitor" className="hover:text-[#299DCC] transition-colors">Training Monitor</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-3">
              Platform &amp; Kits
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/evaluation" className="hover:text-[#299DCC] transition-colors">Model Evaluation</Link></li>
              <li><Link href="/tutor" className="hover:text-[#299DCC] transition-colors">AI Tutor Preview</Link></li>
              <li><Link href="/worklab" className="hover:text-[#299DCC] transition-colors">Project WorkLab</Link></li>
              <li><Link href="/worklab/ai-smart-car" className="hover:text-[#299DCC] transition-colors">AI Smart Car Kit</Link></li>
              <li><Link href="/pricing" className="hover:text-[#299DCC] transition-colors">Pricing &amp; Universities</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            ShikhoDrive Interactive Prototype — Simulated training runs, metrics, tutor replies &amp; sample orders.
          </p>
          <p className="text-slate-400">
            Pricing &amp; kit listings shown are proposed hypotheses.
          </p>
        </div>
      </div>
    </footer>
  );
}
