"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, Moon, Sun, X } from "lucide-react";

export const NAV_ITEMS = [
  { href: "/", label: "Nexus" },
  { href: "/proof", label: "Proof" },
  { href: "/blast", label: "Blast" },
  { href: "/tasks", label: "Tasks" },
  { href: "/internship", label: "Internship" },
];

export function NexlevrLogo({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="Nexlevr home"
      className="flex flex-col leading-[0.80] font-black tracking-tighter text-[#111111] dark:text-white select-none shrink-0"
    >
      <span className="text-[22px] sm:text-[25px] italic -skew-x-6">NEX</span>
      <span className="text-[22px] sm:text-[25px] italic -skew-x-6 pl-[3px]">
        LEVR
      </span>
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [darkMode]);

  const handleNexusClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setMenuOpen(false);
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 sm:pt-5">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between rounded-full px-2 py-2 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        {/* Left: Nexlevr Logo */}
        <div className="flex items-center justify-self-start lg:pl-3">
          <NexlevrLogo
            onClick={() => {
              setMenuOpen(false);
              if (pathname === "/") {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
          />
        </div>

        {/* Center: Pill Navigation Menu */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-2.5 rounded-full bg-[#F0E8E1] p-1.5 ring-1 ring-black/5 backdrop-blur-xl lg:flex dark:bg-white/[0.05] dark:ring-white/10"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={item.href === "/" ? handleNexusClick : undefined}
                aria-current={isActive ? "page" : undefined}
                className={
                  isActive
                    ? "rounded-full px-6 py-2.5 text-[18px] leading-6 font-medium transition-colors bg-[#111111] text-white dark:bg-white dark:text-black"
                    : "rounded-full px-6 py-2.5 text-[18px] leading-6 font-medium transition-colors text-black/65 hover:bg-black/5 hover:text-black dark:text-white/65 dark:hover:bg-white/10 dark:hover:text-white"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Dark Mode Toggle + Call Button */}
        <div className="flex items-center gap-2 justify-self-end shrink-0">
          <button
            type="button"
            onClick={() => setDarkMode((prev) => !prev)}
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={darkMode}
            className="grid h-[52px] w-[52px] place-items-center rounded-full bg-[#F0E8E1] text-[#111111] ring-1 ring-black/5 backdrop-blur-md transition-colors hover:bg-[#E7DDD4] dark:bg-white/[0.06] dark:text-white dark:ring-white/15 dark:hover:bg-white/[0.12]"
          >
            {darkMode ? (
              <Sun className="h-[22px] w-[22px]" strokeWidth={2} />
            ) : (
              <Moon className="h-[22px] w-[22px]" strokeWidth={2} />
            )}
          </button>

          <Link
            href="/contact"
            className="inline-flex h-[52px] items-center gap-3 rounded-full bg-[#111111] py-1.5 pr-2 pl-6 text-[18px] leading-6 font-bold text-white transition-colors hover:bg-[#2A2622] dark:bg-white dark:text-black dark:hover:bg-[#e8e4dc]"
          >
            <span>Call</span>
            <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#111111] dark:bg-[#0a0a0a] dark:text-white">
              <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
            </span>
          </Link>

          {/* Mobile / Tablet Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="grid lg:hidden h-12 w-12 place-items-center rounded-full bg-[#F0E8E1] text-[#111111] ring-1 ring-black/5 dark:bg-white/[0.06] dark:text-white dark:ring-white/15"
          >
            {menuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Dropdown Pill Menu */}
      {menuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="mx-auto mt-3 max-w-[1440px] rounded-[24px] bg-[#F0E8E1] p-2 ring-1 ring-black/5 shadow-sm backdrop-blur-md lg:hidden dark:bg-[#211F1C]/95 dark:ring-white/10"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    if (item.href === "/") {
                      handleNexusClick(e);
                    } else {
                      setMenuOpen(false);
                    }
                  }}
                  aria-current={isActive ? "page" : undefined}
                  className={
                    isActive
                      ? "rounded-full bg-[#111111] px-5 py-2.5 text-[17px] leading-6 font-medium text-white dark:bg-white dark:text-black"
                      : "rounded-full px-5 py-2.5 text-[17px] leading-6 font-medium text-black/65 transition-colors hover:bg-black/5 hover:text-black dark:text-white/65 dark:hover:bg-white/10 dark:hover:text-white"
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
