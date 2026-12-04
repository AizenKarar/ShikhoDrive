"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Sparkles, ArrowRight } from "lucide-react";

const NAV_LINKS = [
  { href: "/learn", label: "Learn AI" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/lab", label: "Model Lab" },
  { href: "/evaluation", label: "Evaluation" },
  { href: "/tutor", label: "Tutor Preview" },
  { href: "/worklab", label: "WorkLab" },
  { href: "/pricing", label: "Pricing" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#10243B] text-white border-b border-white/10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DCC] rounded-lg"
        >
          <Image
            src="/images/logo-mark.svg"
            alt="ShikhoDrive logo"
            width={34}
            height={34}
            unoptimized
            className="w-8 h-8 rounded-lg"
          />
          <div className="leading-tight">
            <span className="font-bold text-lg tracking-tight text-white">ShikhoDrive</span>
            <span className="hidden sm:block text-[10px] uppercase tracking-wider text-[#299DCC] font-medium">
              How to Train Your AI
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {NAV_LINKS.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname?.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#17324D] text-[#299DCC]"
                    : "text-slate-200 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <Link
            href="/lab"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#299DCC] hover:bg-[#1D7FA8] text-[#0B1929] font-semibold text-sm transition-colors shadow-sm"
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            Explore AI Lab
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="lg:hidden p-2 rounded-lg text-slate-200 hover:text-white hover:bg-white/10"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#17324D] border-t border-white/10 px-4 py-4 space-y-2">
          {NAV_LINKS.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname?.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${
                  active ? "bg-[#10243B] text-[#299DCC]" : "text-slate-100 hover:bg-white/5"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="pt-2 border-t border-white/10">
            <Link
              href="/lab"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#299DCC] text-[#0B1929] font-semibold text-sm"
            >
              Explore AI Lab
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
