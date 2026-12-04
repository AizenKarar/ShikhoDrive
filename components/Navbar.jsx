"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

const NAV_LINKS = [
  { href: "/learn", label: "Learn AI" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/lab", label: "Model Lab" },
  { href: "/evaluation", label: "Evaluation" },
  { href: "/tutor", label: "Tutor" },
  { href: "/worklab", label: "WorkLab" },
  { href: "/pricing", label: "Pricing" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md text-[#091526] border-b border-slate-200 dark:bg-[#0B1221]/95 dark:text-slate-100 dark:border-slate-800 shadow-xs transition-colors">
      <div className="max-w-[1480px] mx-auto px-4 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-2.5 shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
        >
          <Image
            src="/images/logo-mark.svg"
            alt="ShikhoDrive logo"
            width={32}
            height={32}
            unoptimized
            className="w-8 h-8 rounded-lg ring-1 ring-slate-300 dark:ring-slate-700"
          />
          <div className="leading-none">
            <span className="font-display font-bold text-lg tracking-tight text-[#091526] dark:text-white">
              ShikhoDrive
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
                className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-colors ${
                  active
                    ? "bg-[#0284C7] text-white font-semibold shadow-xs"
                    : "text-slate-700 hover:text-[#091526] hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <ThemeToggle />
          <Link
            href="/lab"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#091526] hover:bg-[#17324D] dark:bg-[#0284C7] dark:hover:bg-[#0369A1] text-white font-semibold text-xs tracking-wide uppercase transition-colors shadow-xs"
          >
            Explore AI Lab
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="lg:hidden flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="p-2 rounded-lg text-slate-700 hover:text-[#091526] hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white dark:bg-[#0B1221] border-t border-slate-200 dark:border-slate-800 px-4 py-4 space-y-1.5 shadow-lg">
          {NAV_LINKS.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname?.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                  active
                    ? "bg-[#0284C7] text-white font-semibold"
                    : "text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
            <Link
              href="/lab"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#091526] dark:bg-[#0284C7] text-white font-semibold text-sm"
            >
              Explore AI Lab
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
