"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  JOURNEY_ENTRIES,
  type JourneyBullet,
  type JourneyEntry,
  type JourneyLogo,
} from "@/lib/portfolio-data";
import { ChapterHeader, EDITORIAL_EASE } from "./motion-primitives";

interface JourneySectionProps {
  onActiveEntryChange: (entry: { year: string; where: string }) => void;
}

export function JourneySection({ onActiveEntryChange }: JourneySectionProps) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const entryRefs = useRef<(HTMLElement | null)[]>([]);
  const [litCount, setLitCount] = useState(JOURNEY_ENTRIES.length);
  const [activeIndex, setActiveIndex] = useState(0);
  const hasScrolledRef = useRef(false);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 55%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    let rafId = 0;

    const evaluateEntries = () => {
      rafId = 0;
      const vh = window.innerHeight;
      const focalY = vh * 0.55;
      const tl = timelineRef.current;
      if (!tl) return;

      const tlRect = tl.getBoundingClientRect();
      if (tlRect.top > vh * 0.9 && !hasScrolledRef.current) {
        setLitCount(JOURNEY_ENTRIES.length);
        return;
      }

      let bestIdx = 0;
      let bestDist = Number.POSITIVE_INFINITY;
      let lit = 0;

      entryRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const anchor = rect.top + Math.min(rect.height, vh * 0.5) / 2;
        const dist = Math.abs(anchor - focalY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
        if (rect.top < focalY) {
          lit += 1;
        }
      });

      if (tlRect.top > vh * 0.85) {
        setLitCount(1);
      } else {
        setLitCount(Math.max(1, lit));
      }

      if (tlRect.top < vh && tlRect.bottom > 0) {
        setActiveIndex(bestIdx);
        const current = JOURNEY_ENTRIES[bestIdx];
        onActiveEntryChange({ year: current.year, where: current.where });
      }
    };

    const onScroll = () => {
      hasScrolledRef.current = true;
      if (!rafId) rafId = requestAnimationFrame(evaluateEntries);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [onActiveEntryChange]);

  return (
    <section id="journey" data-sec="journey" className="scroll-mt-8">
      <ChapterHeader
        eyebrow="Chapter 01"
        title="The journey so far"
        description="From a college hackathon team lead to a senior role building AI products. Scroll through the entries; each one lights up as you reach it."
      />

      <div ref={timelineRef} className="relative pl-11 sm:pl-12">
        {/* Static base track */}
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-[11px] w-[2px] rounded-full bg-[var(--line)]"
        />

        {/* Scroll-driven amber progress fill */}
        <motion.div
          aria-hidden="true"
          style={{ scaleY: smoothProgress }}
          className="absolute top-2 bottom-2 left-[11px] w-[2px] origin-top rounded-full bg-[var(--amber)] shadow-[0_0_12px_color-mix(in_srgb,var(--glow)_65%,transparent)]"
        />

        {JOURNEY_ENTRIES.map((entry, idx) => (
          <TimelineEntryCard
            key={entry.id}
            entry={entry}
            isLit={idx < litCount}
            isFocused={idx === activeIndex}
            setRef={(el) => {
              entryRefs.current[idx] = el;
            }}
            isLast={idx === JOURNEY_ENTRIES.length - 1}
          />
        ))}
      </div>
    </section>
  );
}

interface TimelineEntryCardProps {
  entry: JourneyEntry;
  isLit: boolean;
  isFocused: boolean;
  isLast: boolean;
  setRef: (el: HTMLElement | null) => void;
}

function TimelineEntryCard({
  entry,
  isLit,
  isFocused,
  isLast,
  setRef,
}: TimelineEntryCardProps) {
  const articleRef = useRef<HTMLElement | null>(null);

  const attachRef = useCallback(
    (el: HTMLElement | null) => {
      articleRef.current = el;
      setRef(el);
    },
    [setRef]
  );

  const { scrollYProgress } = useScroll({
    target: articleRef,
    offset: ["start 92%", "center 46%"],
  });

  const smoothEntryProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.55,
  });

  const tagsOpacity = useTransform(smoothEntryProgress, [0.55, 0.96], [0, 1]);
  const tagsY = useTransform(smoothEntryProgress, [0.55, 0.96], [14, 0]);
  const tagsRotateZ = useTransform(smoothEntryProgress, [0.55, 0.96], [-1.5, 0]);

  return (
    <motion.article
      ref={attachRef}
      initial={{ opacity: 0.35, x: -10 }}
      animate={{
        opacity: isLit ? 1 : 0.42,
        x: isLit ? 0 : -8,
      }}
      transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
      className={`relative ${isLast ? "pb-0" : "pb-16"}`}
    >
      {/* Timeline milestone node */}
      <motion.span
        aria-hidden="true"
        animate={{
          scale: isFocused ? 1.15 : 1,
          backgroundColor: isLit ? "var(--amber)" : "var(--bg)",
          borderColor: isLit ? "var(--amber)" : "var(--line)",
          boxShadow: isLit
            ? isFocused
              ? "0 0 0 7px color-mix(in srgb, var(--glow) 28%, transparent)"
              : "0 0 0 4px color-mix(in srgb, var(--glow) 18%, transparent)"
            : "0 0 0 0px transparent",
        }}
        transition={{ duration: 0.38, ease: EDITORIAL_EASE }}
        className="absolute top-[9px] -left-[39px] h-[14px] w-[14px] rounded-full border-2 sm:-left-[43px]"
      />

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] tabular-nums text-[var(--muted)]">
        <span>{entry.period}</span>
        <span aria-hidden="true" className="text-[var(--line)]">
          ·
        </span>
        <span className="font-medium text-[var(--ink)]/70">{entry.year}</span>
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-4">
        {entry.logo ? (
          <OrganizationLogo logo={entry.logo} isLit={isLit} isFocused={isFocused} />
        ) : null}
        <div className="min-w-0">
          <h3 className="font-serif text-[clamp(28px,3.4vw,40px)] font-normal leading-[1.06] text-[var(--ink)]">
            {entry.title}
          </h3>
          <div className="mt-1 text-[15px] font-medium text-[var(--amber)]">
            {entry.role}
          </div>
        </div>
      </div>

      <ul className="mt-5 flex max-w-[62ch] flex-col gap-3.5">
        {entry.bullets.map((bullet, idx) => (
          <InvisibleWallBullet
            key={idx}
            bullet={bullet}
            index={idx}
            total={entry.bullets.length}
            progress={smoothEntryProgress}
          />
        ))}
      </ul>

      <motion.div
        style={{
          opacity: tagsOpacity,
          y: tagsY,
          rotateZ: tagsRotateZ,
          transformOrigin: "left center",
        }}
        className="mt-5 flex flex-wrap gap-2 will-change-transform"
      >
        {entry.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-[var(--line)] bg-[var(--paper)] px-3 py-0.5 text-[12.5px] text-[var(--muted)] transition-colors hover:border-[var(--amber)]/50 hover:text-[var(--ink)]"
          >
            {tag}
          </span>
        ))}
      </motion.div>
    </motion.article>
  );
}

interface InvisibleWallBulletProps {
  bullet: JourneyBullet;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

function InvisibleWallBullet({
  bullet,
  index,
  total,
  progress,
}: InvisibleWallBulletProps) {
  // Stagger each bullet cleanly across the company's scroll window
  const step = total > 1 ? 0.42 / (total - 1) : 0;
  const start = Math.min(index * step, 0.48);
  const end = Math.min(start + 0.5, 0.98);

  const dashScaleX = useTransform(progress, [start, start + 0.24], [0, 1]);
  const textY = useTransform(progress, [start, end], ["105%", "0%"]);
  const textX = useTransform(progress, [start, end], [-16, 0]);
  const textRotateX = useTransform(progress, [start, end], [-64, 0]);
  const textRotateZ = useTransform(progress, [start, end], [-2.2, 0]);
  const textOpacity = useTransform(
    progress,
    [start, start + 0.18, end],
    [0, 0.72, 1]
  );

  return (
    <li className="relative pl-5 text-[15.5px] leading-relaxed text-[var(--muted)]">
      <motion.span
        aria-hidden="true"
        style={{ scaleX: dashScaleX }}
        className="absolute top-[0.78em] left-0 h-px w-2.5 origin-left bg-[var(--amber)]"
      />
      {/* Invisible wall mask clips the rotating line until it emerges */}
      <div className="overflow-hidden py-0.5 [perspective:900px]">
        <motion.div
          style={{
            y: textY,
            x: textX,
            rotateX: textRotateX,
            rotateZ: textRotateZ,
            opacity: textOpacity,
            transformOrigin: "left bottom",
          }}
          className="will-change-transform"
        >
          {bullet.lead ? (
            <strong className="font-medium text-[var(--ink)]">
              {bullet.lead}
            </strong>
          ) : null}
          {bullet.rest}
        </motion.div>
      </div>
    </li>
  );
}

function OrganizationLogo({
  logo,
  isLit,
  isFocused,
}: {
  logo: JourneyLogo;
  isLit: boolean;
  isFocused: boolean;
}) {
  const frameClass =
    logo.variant === "wide"
      ? "h-12 w-[132px] rounded-[10px] px-2.5 py-1.5"
      : logo.variant === "round"
        ? "h-12 w-12 rounded-full p-0.5"
        : "h-12 w-12 rounded-[10px] p-1";

  return (
    <motion.div
      animate={{
        scale: isFocused ? 1.04 : 1,
        borderColor: isFocused
          ? "color-mix(in srgb, var(--amber) 55%, var(--line))"
          : "var(--line)",
        filter: isLit ? "grayscale(0%)" : "grayscale(45%)",
      }}
      whileHover={{ y: -2, scale: 1.06 }}
      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
      className={`relative flex shrink-0 items-center justify-center overflow-hidden border bg-white shadow-[0_4px_14px_-8px_rgba(20,24,31,0.3)] ${frameClass}`}
    >
      <Image
        src={logo.src}
        alt={logo.alt}
        width={logo.width}
        height={logo.height}
        className="h-full w-full object-contain"
      />
    </motion.div>
  );
}
