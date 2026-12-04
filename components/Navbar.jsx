"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";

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
    <header className="sticky top-0 z-40 bg-[#09090B]/95 backdrop-blur-md text-white border-b border-white/10">
      <div className="max-w-[1480px] mx-auto px-4 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-2.5 shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#299DCC]"
        >
          <Image
            src="/images/logo-mark.svg"
            alt="ShikhoDrive logo"
            width={32}
            height={32}
            unoptimized
            className="w-8 h-8 rounded-lg ring-1 ring-white/15"
          />
          <div className="leading-none">
            <span className="font-display font-bold text-lg tracking-tight text-white">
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
                    ? "bg-white text-[#09090B] font-semibold"
                    : "text-zinc-300 hover:text-white hover:bg-white/10"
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
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#299DCC] hover:bg-[#38B2E3] text-[#09090B] font-semibold text-xs tracking-wide uppercase transition-colors"
          >
            Explore AI Lab
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="lg:hidden p-2 rounded-lg text-zinc-300 hover:text-white hover:bg-white/10"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#111115] border-t border-white/10 px-4 py-4 space-y-1.5">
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
                  active ? "bg-white text-[#09090B] font-semibold" : "text-zinc-200 hover:bg-white/5"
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
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#299DCC] text-[#09090B] font-semibold text-sm"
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
