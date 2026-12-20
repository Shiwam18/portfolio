"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { PROFILE, SOCIAL_LINKS } from "@/lib/portfolio-data";
import { EDITORIAL_EASE, TACTILE_SPRING } from "./motion-primitives";

type CopyState = "idle" | "copied" | "fallback";

export function ContactSection() {
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const emailRef = useRef<HTMLElement>(null);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    const selectFallback = () => {
      if (!emailRef.current) return;
      const range = document.createRange();
      range.selectNodeContents(emailRef.current);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      setCopyState("fallback");
    };

    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopyState("copied");
    } catch {
      selectFallback();
    }

    if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
    resetTimerRef.current = window.setTimeout(() => {
      setCopyState("idle");
    }, 2000);
  };

  return (
    <>
      <section id="hire" data-sec="hire" className="scroll-mt-8">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.72, ease: EDITORIAL_EASE }}
          className="relative overflow-hidden rounded-[8px] border border-[var(--line)] bg-[var(--paper)] p-7 sm:p-12 lg:p-16"
        >
          {/* Warm amber desk-lamp glow in corner */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--glow)_22%,transparent),transparent_68%)]"
          />

          <div className="relative">
            <span className="text-xs font-medium tracking-[0.12em] uppercase text-[var(--amber)]">
              Get in touch
            </span>

            <h2 className="mt-3 max-w-[18ch] font-serif text-[clamp(36px,5vw,64px)] font-normal leading-[1] tracking-[-0.01em] text-[var(--ink)] [text-wrap:balance]">
              Looking for a full stack developer who can also ship the AI?
            </h2>

            <p className="mt-4 max-w-[50ch] text-[15.5px] leading-relaxed text-[var(--muted)] sm:text-[16px]">
              I&apos;m open to full stack roles, especially on products with AI
              at the center. Email is the fastest way to reach me.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <code
                ref={emailRef}
                className="select-all break-all rounded-[6px] border border-dashed border-[var(--amber)] bg-[var(--bg)]/70 px-4 py-3 font-sans text-[16px] font-medium text-[var(--ink)] sm:text-[17px]"
              >
                {PROFILE.email}
              </code>

              <motion.button
                type="button"
                onClick={handleCopy}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={TACTILE_SPRING}
                className="inline-flex min-w-[136px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[var(--amber)] bg-[var(--amber)] px-5 py-3 text-[15px] font-medium text-[var(--amber-ink)] shadow-[0_6px_18px_-8px_color-mix(in_srgb,var(--amber)_55%,transparent)]"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copyState === "copied" ? (
                    <motion.span
                      key="copied"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      className="inline-flex items-center gap-1.5"
                    >
                      <Check className="h-4 w-4" />
                      Copied
                    </motion.span>
                  ) : copyState === "fallback" ? (
                    <motion.span
                      key="fallback"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                    >
                      Press copy
                    </motion.span>
                  ) : (
                    <motion.span
                      key="idle"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      className="inline-flex items-center gap-1.5"
                    >
                      <Copy className="h-4 w-4" />
                      Copy email
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>

              <motion.a
                href={`mailto:${PROFILE.email}`}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={TACTILE_SPRING}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--bg)] px-4 py-3 text-[15px] font-medium text-[var(--ink)] no-underline transition-colors hover:border-[var(--amber)]"
              >
                <Mail className="h-4 w-4 text-[var(--amber)]" />
                <span>Send mail</span>
              </motion.a>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-[var(--line)]/80 pt-6 text-[14px]">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-[var(--muted)] no-underline transition-colors hover:text-[var(--ink)]"
                >
                  <span className="border-b border-transparent transition-colors group-hover:border-[var(--amber)]">
                    {link.label}
                  </span>
                  <span className="text-[12px] text-[var(--muted)]/65">
                    ({link.note})
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--amber)]" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)]/70 pt-6 text-[13px] text-[var(--muted)]">
        <span>
          {PROFILE.name}, {PROFILE.location}
        </span>
        <span className="text-[12px] opacity-80">
          Built with Next.js &amp; Framer Motion
        </span>
      </footer>
    </>
  );
}
