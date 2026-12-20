"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export const TACTILE_SPRING = {
  type: "spring",
  stiffness: 380,
  damping: 34,
  mass: 0.85,
} as const;

interface ChapterHeaderProps {
  title: string;
  description?: string;
  eyebrow?: string;
}

export function ChapterHeader({
  title,
  description,
  eyebrow,
}: ChapterHeaderProps) {
  return (
    <motion.div
      className="mb-12 flex flex-col gap-3"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
    >
      {eyebrow ? (
        <span className="text-xs font-medium tracking-[0.12em] uppercase text-[var(--amber)]">
          {eyebrow}
        </span>
      ) : null}
      <h2 className="font-serif text-[clamp(36px,5vw,60px)] font-normal leading-[1] tracking-[-0.01em] text-[var(--ink)]">
        {title}
      </h2>
      {description ? (
        <p className="max-w-[52ch] text-[15.5px] leading-relaxed text-[var(--muted)] sm:text-[16px]">
          {description}
        </p>
      ) : null}
      <motion.div
        className="mt-2 h-px w-full origin-left bg-[var(--line)]"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.85, delay: 0.12, ease: EDITORIAL_EASE }}
      />
    </motion.div>
  );
}

export function ReadingProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-[var(--amber)] shadow-[0_0_10px_color-mix(in_srgb,var(--glow)_65%,transparent)]"
      style={{ scaleX }}
    />
  );
}
