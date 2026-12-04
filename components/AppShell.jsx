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
  { href: "/evaluation", label: "Evaluation", icon: BarChart3 },
  { href: "/tutor", label: "AI Tutor", icon: MessageSquareText },
  { href: "/worklab", label: "WorkLab", icon: Cpu },
  { href: "/pricing", label: "Pricing", icon: Tag },
];

export default function AppShell({ children, bannerTitle, bannerDetail, variant }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA]">
      <Navbar />
      <div className="flex-1 max-w-[1480px] w-full mx-auto px-4 sm:px-8 lg:px-12 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          <aside className="lg:w-60 shrink-0" aria-label="Workspace navigation">
            <div className="bg-white rounded-2xl border border-zinc-200 p-3 lg:sticky lg:top-22">
              <div className="px-3.5 py-3 mb-2 rounded-xl bg-[#09090B] text-white">
                <p className="text-[10px] uppercase tracking-[0.14em] text-[#299DCC] font-semibold">
                  Learner Workspace
                </p>
                <p className="font-display text-sm font-bold mt-1">Rafiq Hasan (CSE)</p>
                <p className="text-xs text-zinc-400 mt-0.5 font-mono">24 / 30 credits</p>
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
                      className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] font-medium transition-colors ${
                        active
                          ? "bg-[#09090B] text-white font-semibold"
                          : "text-zinc-600 hover:bg-zinc-100 hover:text-[#09090B]"
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          active ? "text-[#299DCC]" : "text-zinc-400"
                        }`}
                        aria-hidden="true"
                      />
                      <span className="truncate">{item.label}</span>
                    </Link>
                  );
                })}
              </nav>

              <div className="hidden lg:block mt-4 pt-3 border-t border-zinc-100 px-2">
                <p className="text-[11px] text-zinc-500 leading-relaxed">
                  Bounded templates only — no unrestricted GPU shells.
                </p>
              </div>
            </div>
          </aside>

          <main className="flex-1 min-w-0 space-y-6">
            <SimulationBanner title={bannerTitle} detail={bannerDetail} variant={variant} />
            {children}
          </main>
        </div>
      </div>
      <Footer />
    </div>
  );
}
