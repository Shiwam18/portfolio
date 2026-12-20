"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  Database,
  Expand,
  FileCode2,
  Mic,
  X,
} from "lucide-react";
import {
  AI_WORK_NOTES,
  PROJECTS,
  type AiWorkNote,
  type ProjectEntry,
} from "@/lib/portfolio-data";
import {
  ChapterHeader,
  EDITORIAL_EASE,
  TACTILE_SPRING,
} from "./motion-primitives";

export function ProjectsSection() {
  const [expandedProject, setExpandedProject] = useState<ProjectEntry | null>(
    null
  );
  const notesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!expandedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpandedProject(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [expandedProject]);

  return (
    <section
      id="projects"
      data-sec="projects"
      className="scroll-mt-8 overflow-x-clip"
    >
      <ChapterHeader
        eyebrow="Chapter 02"
        title="Things I've built"
        description="Selected products and the AI workspace I'm shipping day to day. Click any preview to inspect it in full detail."
      />

      <div className="flex flex-col">
        {PROJECTS.map((project, index) => (
          <ProjectRow
            key={project.id}
            project={project}
            index={index}
            onExpand={setExpandedProject}
          />
        ))}
      </div>

      <motion.div
        ref={notesRef}
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
        className="mt-16 border-t border-[var(--line)] pt-12"
      >
        <div className="mb-6 flex items-baseline justify-between gap-4">
          <h3 className="font-serif text-[clamp(28px,3.2vw,36px)] font-normal leading-tight text-[var(--ink)]">
            AI work at Klizo
          </h3>
          <span className="text-[11.5px] font-medium tracking-[0.12em] uppercase text-[var(--muted)]">
            Field notes
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {AI_WORK_NOTES.map((note, idx) => (
            <AiNoteCard key={note.id} note={note} index={idx} />
          ))}
        </div>
      </motion.div>

      <AnimatePresence>
        {expandedProject ? (
          <ProjectLightbox
            project={expandedProject}
            onClose={() => setExpandedProject(null)}
          />
        ) : null}
      </AnimatePresence>
    </section>
  );
}

interface ProjectRowProps {
  project: ProjectEntry;
  index: number;
  onExpand: (project: ProjectEntry) => void;
}

function ProjectRow({ project, index, onExpand }: ProjectRowProps) {
  const rowRef = useRef<HTMLElement>(null);
  const isReversed = index % 2 === 1;

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.6,
  });

  // Scroll-linked left-slide + 3D rotatory settle for the preview frame
  const cardX = useTransform(
    smoothProgress,
    [0, 0.36, 0.7, 1],
    [-46, 0, 0, 18]
  );
  const cardRotateZ = useTransform(
    smoothProgress,
    [0, 0.38, 0.72, 1],
    [-3.2, 0, 0, 1.5]
  );
  const cardRotateY = useTransform(
    smoothProgress,
    [0, 0.4, 0.72, 1],
    [13, 0, 0, -5]
  );
  const cardRotateX = useTransform(
    smoothProgress,
    [0, 0.4, 0.72, 1],
    [5, 0, 0, -2.5]
  );
  const cardScale = useTransform(
    smoothProgress,
    [0, 0.38, 0.75, 1],
    [0.93, 1, 1, 0.97]
  );
  const cardOpacity = useTransform(
    smoothProgress,
    [0, 0.24, 0.85, 1],
    [0.32, 1, 1, 0.72]
  );

  // Subtle internal image parallax & zoom for glass-depth feel
  const imgScale = useTransform(smoothProgress, [0, 0.5, 1], [1.07, 1.0, 1.04]);
  const imgY = useTransform(smoothProgress, [0, 1], [10, -10]);

  // Opposite editorial glide & gentle settle for the copy column
  const textX = useTransform(
    smoothProgress,
    [0, 0.38, 0.76, 1],
    [28, 0, 0, -10]
  );
  const textRotateZ = useTransform(
    smoothProgress,
    [0, 0.4, 1],
    [1.1, 0, -0.4]
  );
  const textOpacity = useTransform(
    smoothProgress,
    [0, 0.28, 0.85, 1],
    [0.35, 1, 1, 0.75]
  );

  // Decorative compass/asterisk index mark rotation synced to scroll
  const emblemRotate = useTransform(smoothProgress, [0, 1], [-48, 96]);

  return (
    <article
      ref={rowRef}
      className="group relative grid grid-cols-1 items-center gap-8 border-t border-[var(--line)] py-12 first:border-t-0 first:pt-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-12 lg:py-16 [perspective:1200px]"
    >
      {/* Animated preview card */}
      <motion.div
        style={{
          x: cardX,
          rotateZ: cardRotateZ,
          rotateY: cardRotateY,
          rotateX: cardRotateX,
          scale: cardScale,
          opacity: cardOpacity,
          transformStyle: "preserve-3d",
        }}
        className={`relative will-change-transform ${
          isReversed ? "lg:order-2" : ""
        }`}
      >
        {/* Warm ambient backlight that intensifies subtly on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-3 -z-10 rounded-[16px] bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--glow)_18%,transparent),transparent_70%)] opacity-45 transition-opacity duration-500 group-hover:opacity-100"
        />

        <motion.button
          type="button"
          onClick={() => onExpand(project)}
          whileHover={{ y: -6, rotateZ: isReversed ? 0.5 : -0.5 }}
          whileTap={{ scale: 0.99 }}
          transition={TACTILE_SPRING}
          aria-label={`Expand ${project.title} screenshot`}
          className="block w-full cursor-zoom-in overflow-hidden rounded-[12px] border border-[var(--line)] bg-[var(--paper)] text-left shadow-[0_18px_42px_-26px_rgba(20,24,31,0.42)] transition-colors duration-300 group-hover:border-[var(--amber)]/55 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--amber)]"
        >
          {/* Minimal browser chrome */}
          <div className="flex items-center gap-1.5 border-b border-[var(--line)] bg-[var(--paper)] px-3.5 py-2.5 text-[12px] text-[var(--muted)]">
            <i className="h-2 w-2 rounded-full bg-[var(--line)] transition-colors duration-300 group-hover:bg-[var(--amber)]/75" />
            <i className="h-2 w-2 rounded-full bg-[var(--line)] transition-colors duration-300 group-hover:bg-[var(--glow)]/60" />
            <i className="h-2 w-2 rounded-full bg-[var(--line)]" />
            <span className="ml-2 min-w-0 flex-1 truncate font-medium text-[var(--ink)]/80">
              {project.domain}
            </span>
            <span className="shrink-0 rounded-full border border-[var(--amber)]/25 bg-[var(--amber-soft)] px-2.5 py-0.5 text-[10.5px] font-medium tracking-[0.02em] text-[var(--amber)]">
              {project.metricBadge}
            </span>
          </div>

          {/* Real project screenshot with smooth parallax & subtle hover zoom */}
          <div className="relative aspect-[2/1] w-full overflow-hidden bg-[var(--bg)]">
            <motion.div
              style={{ scale: imgScale, y: imgY }}
              className="absolute inset-0 will-change-transform"
            >
              <Image
                src={project.imageSrc}
                alt={project.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              />
            </motion.div>

            {/* Discreet gradient scrim for legibility of bottom pill */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/28 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />

            <div className="pointer-events-none absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full border border-white/25 bg-black/65 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-sm backdrop-blur-sm transition-all duration-300 translate-y-1 group-hover:translate-y-0 group-hover:opacity-100">
              <Expand className="h-3 w-3" />
              <span>Preview</span>
            </div>
          </div>

          {/* Discreet archival caption bar */}
          <div className="flex items-center justify-between gap-2 border-t border-[var(--line)]/70 bg-[var(--paper)] px-3.5 py-2 text-[11.5px] text-[var(--muted)]">
            <span className="truncate">{project.metricSub}</span>
            <span className="shrink-0 font-serif text-[14px] tabular-nums text-[var(--amber)]">
              Plate {project.index}
            </span>
          </div>
        </motion.button>
      </motion.div>

      {/* Editorial copy column */}
      <motion.div
        style={{
          x: textX,
          rotateZ: textRotateZ,
          opacity: textOpacity,
        }}
        className="min-w-0 will-change-transform"
      >
        <div className="flex items-center gap-3 text-[13px] text-[var(--muted)]">
          <motion.span
            aria-hidden="true"
            style={{ rotate: emblemRotate }}
            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--amber)]/40 text-[10px] font-medium text-[var(--amber)]"
          >
            ✦
          </motion.span>
          <span className="font-medium tabular-nums text-[var(--ink)]/75">
            {project.index}
          </span>
          <span aria-hidden="true" className="text-[var(--line)]">
            /
          </span>
          <span>{project.period}</span>
          <span aria-hidden="true" className="hidden text-[var(--line)] sm:inline">
            ·
          </span>
          <span className="hidden text-[var(--ink)]/75 sm:inline">
            {project.category}
          </span>
        </div>

        <h3 className="mt-2 font-serif text-[clamp(32px,3.8vw,46px)] font-normal leading-[1.03] tracking-[-0.01em] text-[var(--ink)]">
          {project.title}
        </h3>

        <p className="mt-3.5 max-w-[52ch] text-[15.5px] leading-relaxed text-[var(--muted)]">
          {project.summary}
        </p>

        <ul className="mt-5 flex flex-col gap-2.5">
          {project.highlights.map((item) => (
            <li
              key={item}
              className="relative pl-5 text-[15px] leading-snug text-[var(--ink)]/90"
            >
              <span
                aria-hidden="true"
                className="absolute top-[0.72em] left-0 h-px w-2.5 bg-[var(--amber)] transition-all duration-300 group-hover:w-3.5"
              />
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[var(--line)] bg-[var(--paper)] px-3 py-0.5 text-[12.5px] text-[var(--muted)] transition-colors hover:border-[var(--amber)]/50 hover:text-[var(--ink)]"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-5">
          {project.href ? (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-1.5 border-b border-[var(--amber)] pb-0.5 text-[15px] font-medium text-[var(--ink)] no-underline transition-colors hover:text-[var(--amber)]"
            >
              <span>Visit {project.domain}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
            </a>
          ) : null}

          <button
            type="button"
            onClick={() => onExpand(project)}
            className="group/preview inline-flex cursor-pointer items-center gap-1.5 border-b border-[var(--line)] pb-0.5 text-[14px] text-[var(--muted)] transition-colors hover:border-[var(--amber)] hover:text-[var(--ink)]"
          >
            <Expand className="h-3.5 w-3.5 transition-transform group-hover/preview:scale-110" />
            <span>View full screenshot</span>
          </button>
        </div>
      </motion.div>
    </article>
  );
}

function AiNoteCard({ note, index }: { note: AiWorkNote; index: number }) {
  const Icon =
    note.icon === "mic"
      ? Mic
      : note.icon === "database"
        ? Database
        : FileCode2;

  const initialRotate = index === 0 ? -2.4 : index === 2 ? 2.4 : -0.8;

  return (
    <motion.div
      initial={{ opacity: 0, x: -24, y: 20, rotateZ: initialRotate }}
      whileInView={{ opacity: 1, x: 0, y: 0, rotateZ: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.68,
        delay: index * 0.1,
        ease: EDITORIAL_EASE,
      }}
      whileHover={{ y: -6, rotateZ: index % 2 === 0 ? -0.8 : 0.8 }}
      className="journal-note-surface group relative flex min-w-0 flex-col rounded-[8px] border border-[var(--line)] p-6 shadow-[0_8px_24px_-20px_rgba(20,24,31,0.3)] transition-colors duration-300 hover:border-[var(--amber)]/55"
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg)]/85 text-[var(--amber)] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
          <Icon className="h-4 w-4" />
        </span>
        <span className="font-serif text-[20px] tabular-nums text-[var(--muted)]/80">
          {note.index}
        </span>
      </div>

      <h4 className="mb-2 font-serif text-[24px] font-normal leading-[1.1] text-[var(--ink)]">
        {note.title}
      </h4>
      <p className="flex-1 text-[14.5px] leading-relaxed text-[var(--muted)]">
        {note.description}
      </p>

      <div className="mt-4 border-t border-[var(--line)]/70 pt-2.5 text-[12px] font-medium text-[var(--amber)]">
        {note.metric}
      </div>
    </motion.div>
  );
}

function ProjectLightbox({
  project,
  onClose,
}: {
  project: ProjectEntry;
  onClose: () => void;
}) {
  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} screenshot preview`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-8"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, rotateZ: -1.2, y: 18 }}
        animate={{ opacity: 1, scale: 1, rotateZ: 0, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, rotateZ: 0.8, y: 12 }}
        transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[1080px] overflow-hidden rounded-[12px] border border-[var(--line)] bg-[var(--paper)] shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4 border-b border-[var(--line)] px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-serif text-[22px] leading-none text-[var(--ink)]">
                {project.title}
              </span>
              <span className="hidden rounded-full bg-[var(--amber-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--amber)] sm:inline-block">
                {project.category}
              </span>
            </div>
            <p className="mt-0.5 truncate text-[12.5px] text-[var(--muted)]">
              {project.domain} · {project.period}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {project.href ? (
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center gap-1 rounded-full border border-[var(--amber)] bg-[var(--amber)] px-3.5 py-1.5 text-[12.5px] font-medium text-[var(--amber-ink)] no-underline transition-opacity hover:opacity-90 sm:inline-flex"
              >
                <span>Visit site</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : null}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] transition-colors hover:border-[var(--amber)] hover:text-[var(--amber)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="relative aspect-[2/1] w-full bg-[var(--bg)]">
          <Image
            src={project.imageSrc}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 1120px) 100vw, 1080px"
            className="object-cover object-top"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
