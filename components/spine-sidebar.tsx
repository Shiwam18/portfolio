"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { NAV_ITEMS, PROFILE, type SectionId } from "@/lib/portfolio-data";
import { EDITORIAL_EASE, TACTILE_SPRING } from "./motion-primitives";

interface SpineSidebarProps {
  activeSection: SectionId;
  activeYear: string;
  activeWhere: string;
  onNavigate: (id: SectionId) => void;
}

type ThemeMode = "light" | "dark";

export function SpineSidebar({
  activeSection,
  activeYear,
  activeWhere,
  onNavigate,
}: SpineSidebarProps) {
  const [theme, setTheme] = useState<ThemeMode | null>(null);

  useEffect(() => {
    const syncTheme = () => {
      const explicit = document.documentElement.getAttribute("data-theme");
      if (explicit === "dark" || explicit === "light") {
        setTheme(explicit);
        return;
      }
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;
      setTheme(prefersDark ? "dark" : "light");
    };

    syncTheme();
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (!document.documentElement.getAttribute("data-theme")) {
        syncTheme();
      }
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const toggleTheme = () => {
    const current: ThemeMode =
      theme ??
      (document.documentElement.getAttribute("data-theme") === "dark" ||
      window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light");
    const next: ThemeMode = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    setTheme(next);
    try {
      localStorage.setItem("sy-theme", next);
    } catch {
      // Ignore storage failures in restricted browsing contexts
    }
  };

  return (
    <aside className="min-w-0 flex flex-col gap-5 lg:sticky lg:top-8 lg:self-start lg:gap-8">
      <div className="flex items-start justify-between gap-4 lg:flex-col lg:items-start lg:gap-5">
        <div>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("top");
            }}
            className="group block no-underline"
          >
            <div className="font-serif text-[30px] leading-[1.04] tracking-[-0.01em] text-[var(--ink)] transition-colors group-hover:text-[var(--amber)]">
              {PROFILE.name}
            </div>
            <div className="mt-1.5 font-sans text-[13px] text-[var(--muted)]">
              {PROFILE.subtitle}
            </div>
          </a>
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle color theme"
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--paper)] px-3 py-1.5 text-[12.5px] font-medium text-[var(--muted)] transition-colors hover:border-[var(--amber)] hover:text-[var(--ink)] lg:hidden"
        >
          <ThemeIcon mode={theme} />
          <span>{theme === "dark" ? "Light" : "Dark"}</span>
        </button>
      </div>

      <motion.span
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
        className="inline-flex w-max items-center gap-2.5 rounded-full border border-[var(--line)] bg-[var(--paper)] px-3.5 py-1.5 text-[13px] font-medium text-[var(--ink)] shadow-[0_1px_2px_color-mix(in_srgb,var(--ink)_4%,transparent)]"
      >
        <i
          aria-hidden="true"
          className="avail-dot block h-2 w-2 rounded-full bg-[var(--glow)]"
        />
        {PROFILE.availability}
      </motion.span>

      <nav
        aria-label="Sections"
        className="flex flex-row flex-wrap gap-x-5 gap-y-2 border-y border-[var(--line)]/70 py-3 lg:flex-col lg:gap-1 lg:border-y-0 lg:py-0"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={isActive ? "true" : undefined}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.id);
              }}
              className={`relative w-max py-1 text-[15px] no-underline transition-colors ${
                isActive
                  ? "font-medium text-[var(--ink)]"
                  : "text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              <span>{item.label}</span>
              {isActive ? (
                <motion.span
                  layoutId="spine-active-rule"
                  transition={TACTILE_SPRING}
                  className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[var(--amber)]"
                />
              ) : null}
            </a>
          );
        })}
      </nav>

      <div
        aria-live="polite"
        className="hidden border-t border-[var(--line)] pt-5 lg:block"
      >
        <p className="text-[11.5px] font-medium tracking-[0.1em] uppercase text-[var(--muted)]">
          Now reading
        </p>
        <div className="relative mt-1.5 h-[68px] overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.strong
              key={activeYear}
              initial={{ y: "65%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              exit={{ y: "-65%", opacity: 0 }}
              transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
              className="block font-serif text-[66px] font-normal leading-none tabular-nums text-[var(--ink)]"
            >
              {activeYear}
            </motion.strong>
          </AnimatePresence>
        </div>
        <div className="relative mt-1.5 min-h-[2.8em] overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={activeWhere}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              className="text-[14px] leading-snug text-[var(--muted)]"
            >
              {activeWhere}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      <button
        type="button"
        onClick={toggleTheme}
        className="hidden w-max cursor-pointer items-center gap-2 border-b border-[var(--line)] pb-1 text-[13px] text-[var(--muted)] transition-colors hover:border-[var(--amber)] hover:text-[var(--ink)] lg:inline-flex"
      >
        <ThemeIcon mode={theme} />
        <span>
          {theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
        </span>
      </button>
    </aside>
  );
}

function ThemeIcon({ mode }: { mode: ThemeMode | null }) {
  return (
    <span className="relative inline-flex h-3.5 w-3.5 items-center justify-center">
      <AnimatePresence mode="wait" initial={false}>
        {mode === "dark" ? (
          <motion.span
            key="sun"
            initial={{ rotate: -45, scale: 0.6, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: 45, scale: 0.6, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="inline-flex"
          >
            <Sun className="h-3.5 w-3.5 text-[var(--amber)]" />
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            initial={{ rotate: 45, scale: 0.6, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: -45, scale: 0.6, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="inline-flex"
          >
            <Moon className="h-3.5 w-3.5" />
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
