"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";
import SimulationBanner from "./SimulationBanner";
import {
  LayoutDashboard,
  FlaskConical,
  Activity,
  BarChart3,
  MessageSquareText,
  BookOpen,
  Cpu,
  Tag,
} from "lucide-react";

const APP_SIDEBAR_LINKS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/learn", label: "Learn AI", icon: BookOpen },
  { href: "/lab", label: "AI Model Lab", icon: FlaskConical },
  { href: "/lab/monitor", label: "Training Monitor", icon: Activity },
  { href: "/evaluation", label: "Evaluation & Analyzer", icon: BarChart3 },
  { href: "/tutor", label: "AI Tutor Preview", icon: MessageSquareText },
  { href: "/worklab", label: "Project WorkLab", icon: Cpu },
  { href: "/pricing", label: "Plans & Campus", icon: Tag },
];

export default function AppShell({ children, bannerTitle, bannerDetail }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FA]">
      <Navbar />
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Desktop-first sidebar */}
          <aside
            className="lg:w-64 shrink-0"
            aria-label="Workspace navigation"
          >
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-3 lg:sticky lg:top-24">
              <div className="px-3 py-2.5 mb-2 rounded-xl bg-[#10243B] text-white">
                <p className="text-[11px] uppercase tracking-wider text-[#299DCC] font-semibold">
                  Learner Workspace
                </p>
                <p className="text-sm font-semibold mt-0.5">Rafiq Hasan (CSE)</p>
                <p className="text-xs text-slate-300 mt-0.5">24 / 30 credits</p>
              </div>

              <nav className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-1">
                {APP_SIDEBAR_LINKS.map((item) => {
                  const Icon = item.icon;
                  const active =
                    item.href === "/lab"
                      ? pathname === "/lab"
                      : pathname === item.href || pathname?.startsWith(`${item.href}/`);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                        active
                          ? "bg-[#17324D] text-white shadow-xs"
                          : "text-slate-700 hover:bg-slate-100 hover:text-[#10243B]"
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          active ? "text-[#299DCC]" : "text-slate-500"
                        }`}
                        aria-hidden="true"
                      />
                      <span className="truncate">{item.label}</span>
                    </Link>
                  );
                })}
              </nav>

              <div className="hidden lg:block mt-4 pt-3 border-t border-slate-100 px-2">
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Guardrails active: approved model templates only, no unrestricted GPU shells.
                </p>
              </div>
            </div>
          </aside>

          {/* Main content area */}
          <main className="flex-1 min-w-0 space-y-6">
            <SimulationBanner title={bannerTitle} detail={bannerDetail} />
            {children}
          </main>
        </div>
      </div>
      <Footer />
    </div>
  );
}
