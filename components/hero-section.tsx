"use client";

import { useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { PROFILE, type SectionId } from "@/lib/portfolio-data";
import { EDITORIAL_EASE, TACTILE_SPRING } from "./motion-primitives";

interface HeroSectionProps {
  onNavigate: (id: SectionId) => void;
}

const CONSTELLATION_FACETS = [
  // Top edge (echoing the neon ceiling lights)
  { d: "M38 102 L92 60 L166 24 L230 16 L316 44 L388 76 L426 118", delay: 0 },
  { d: "M166 24 L144 82 L92 60", delay: 0.28 },
  { d: "M230 16 L212 72 L292 68 L316 44", delay: 0.56 },
  { d: "M316 44 L356 14 L424 38", delay: 0.84 },
  // Bottom-right corner edge
  { d: "M440 418 L428 474 L394 504 L318 522", delay: 1.4 },
  { d: "M428 474 L374 456 L394 504", delay: 1.68 },
  // Bottom-left corner edge
  { d: "M150 520 L74 502 L34 470 L22 418", delay: 2.4 },
  { d: "M74 502 L90 454 L34 470", delay: 2.68 },
];

const CONSTELLATION_NODES = [
  // Top nodes
  { x: 92, y: 60, delay: 0.12 },
  { x: 166, y: 24, delay: 0.34 },
  { x: 230, y: 16, delay: 0.56 },
  { x: 316, y: 44, delay: 0.78 },
  { x: 388, y: 76, delay: 1.0 },
  // Bottom-right nodes
  { x: 428, y: 474, delay: 1.5 },
  { x: 394, y: 504, delay: 1.72 },
  // Bottom-left nodes
  { x: 74, y: 502, delay: 2.5 },
  { x: 34, y: 470, delay: 2.72 },
];

const LINE_ONE_WORDS = ["I", "build", "interfaces", "that"];
const LINE_TWO_WORDS = ["as", "fast", "as", "the", "people", "using", "them."];

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.5,
  });

  // Headline scroll-linked upward exit choreography
  const lineOneExitY = useTransform(smoothScroll, [0, 0.72], [0, -96]);
  const lineOneExitRotateX = useTransform(smoothScroll, [0, 0.72], [0, 28]);
  const lineOneExitRotateZ = useTransform(smoothScroll, [0, 0.72], [0, -2]);
  const lineOneExitOpacity = useTransform(smoothScroll, [0.02, 0.62], [1, 0]);

  const lineTwoExitY = useTransform(smoothScroll, [0.06, 0.8], [0, -118]);
  const lineTwoExitRotateX = useTransform(smoothScroll, [0.06, 0.8], [0, 28]);
  const lineTwoExitRotateZ = useTransform(smoothScroll, [0.06, 0.8], [0, 1.8]);
  const lineTwoExitOpacity = useTransform(smoothScroll, [0.08, 0.7], [1, 0]);

  // Lede paragraph glides left on scroll down and returns on scroll up
  const ledeExitX = useTransform(smoothScroll, [0.04, 0.78], [0, -120]);
  const ledeExitRotateZ = useTransform(smoothScroll, [0.04, 0.78], [0, -1.6]);
  const ledeExitOpacity = useTransform(smoothScroll, [0.08, 0.72], [1, 0]);

  // Portrait figure glides right on scroll down and returns on scroll up
  const portraitExitX = useTransform(smoothScroll, [0.04, 0.84], [0, 130]);
  const portraitExitRotateZ = useTransform(smoothScroll, [0.04, 0.84], [0, 2.6]);
  const portraitExitOpacity = useTransform(smoothScroll, [0.1, 0.78], [1, 0]);

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 34]);
  const svgY = useTransform(scrollYProgress, [0, 1], [0, -22]);
  const glowScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  return (
    <section
      ref={sectionRef}
      data-sec="top"
      className="grid grid-cols-1 items-end gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,340px)] lg:gap-12"
    >
      <div className="min-w-0">
        <h1 className="font-serif text-[clamp(44px,6.8vw,92px)] font-normal leading-[0.98] tracking-[-0.018em] text-[var(--ink)] [perspective:1100px] [text-wrap:balance]">
          <motion.span
            className="block will-change-transform [transform-style:preserve-3d]"
            style={{
              y: lineOneExitY,
              rotateX: lineOneExitRotateX,
              rotateZ: lineOneExitRotateZ,
              opacity: lineOneExitOpacity,
              transformOrigin: "left center",
            }}
          >
            {LINE_ONE_WORDS.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                className="mr-[0.22em] inline-block overflow-visible align-bottom"
              >
                <motion.span
                  className="inline-block will-change-transform"
                  style={{ transformOrigin: "left bottom" }}
                  initial={{
                    opacity: 0,
                    y: "58%",
                    rotateX: -68,
                    rotateZ: -4.5,
                  }}
                  animate={{
                    opacity: 1,
                    y: "0%",
                    rotateX: 0,
                    rotateZ: 0,
                  }}
                  transition={{
                    duration: 1.08,
                    delay: idx * 0.085,
                    ease: EDITORIAL_EASE,
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
            <span className="inline-block overflow-visible align-bottom">
              <motion.em
                className="relative inline-block italic text-[var(--amber)] will-change-transform"
                style={{ transformOrigin: "left bottom" }}
                initial={{
                  opacity: 0,
                  y: "62%",
                  rotateX: -72,
                  rotateZ: -5.5,
                }}
                animate={{
                  opacity: 1,
                  y: "0%",
                  rotateX: 0,
                  rotateZ: 0,
                }}
                transition={{
                  duration: 1.15,
                  delay: LINE_ONE_WORDS.length * 0.085,
                  ease: EDITORIAL_EASE,
                }}
              >
                think
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-[0.06em] -z-10 h-[0.12em] origin-left rounded-full bg-[var(--glow)]/25"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: 0.78,
                    delay: 1.12,
                    ease: EDITORIAL_EASE,
                  }}
                />
              </motion.em>
            </span>
          </motion.span>

          <motion.span
            className="block will-change-transform [transform-style:preserve-3d]"
            style={{
              y: lineTwoExitY,
              rotateX: lineTwoExitRotateX,
              rotateZ: lineTwoExitRotateZ,
              opacity: lineTwoExitOpacity,
              transformOrigin: "left center",
            }}
          >
            {LINE_TWO_WORDS.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                className={`${idx < LINE_TWO_WORDS.length - 1 ? "mr-[0.22em]" : ""
                  } inline-block overflow-visible align-bottom`}
              >
                <motion.span
                  className="inline-block will-change-transform"
                  style={{ transformOrigin: "left bottom" }}
                  initial={{
                    opacity: 0,
                    y: "58%",
                    rotateX: -68,
                    rotateZ: -3.5,
                  }}
                  animate={{
                    opacity: 1,
                    y: "0%",
                    rotateX: 0,
                    rotateZ: 0,
                  }}
                  transition={{
                    duration: 1.08,
                    delay: 0.42 + idx * 0.075,
                    ease: EDITORIAL_EASE,
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </motion.span>
        </h1>

        <motion.div
          style={{
            x: ledeExitX,
            rotateZ: ledeExitRotateZ,
            opacity: ledeExitOpacity,
            transformOrigin: "left center",
          }}
          className="will-change-transform"
        >
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.24, ease: EDITORIAL_EASE }}
            className="mt-7 max-w-[48ch] text-[17.5px] leading-[1.6] text-[var(--muted)] sm:text-[18px]"
          >
            {PROFILE.heroLede}
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.68, delay: 0.34, ease: EDITORIAL_EASE }}
          className="mt-8 flex flex-wrap gap-3"
        >
          <LiquidWaveButton
            href="#hire"
            variant="gold-to-white"
            onClick={() => onNavigate("hire")}
          >
            <span>Work with me</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </LiquidWaveButton>

          <LiquidWaveButton
            href="#journey"
            variant="outline-to-gold"
            onClick={() => onNavigate("journey")}
          >
            <span>Read the journal</span>
            <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </LiquidWaveButton>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.48, ease: EDITORIAL_EASE }}
          className="mt-10 grid max-w-[560px] grid-cols-3 gap-4 border-t border-[var(--line)] pt-5 sm:gap-6"
        >
          {PROFILE.heroStats.map((stat) => (
            <div key={stat.value} className="min-w-0">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-serif text-[clamp(22px,2.5vw,30px)] leading-none tabular-nums text-[var(--ink)]">
                {stat.value}
              </dd>
              <p className="mt-1.5 text-[12px] leading-snug text-[var(--muted)] sm:text-[12.5px]">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.dl>
      </div>

      <motion.div
        style={{
          x: portraitExitX,
          rotateZ: portraitExitRotateZ,
          opacity: portraitExitOpacity,
          transformOrigin: "center bottom",
        }}
        className="w-full max-w-[360px] will-change-transform lg:max-w-none"
      >
        <motion.figure
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.22, ease: EDITORIAL_EASE }}
          className="relative m-0 w-full"
        >
          {/* Warm amber ambient glow echoing the lighting in the photo */}
          <motion.div
            aria-hidden="true"
            style={{ scale: glowScale }}
            className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-[radial-gradient(circle_at_50%_22%,color-mix(in_srgb,var(--glow)_22%,transparent),transparent_68%)]"
          />

          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[6px] border border-[var(--line)]/80 bg-[var(--paper)] shadow-[0_18px_48px_-24px_rgba(20,24,31,0.35)]">
              <motion.div
                style={{ y: imageY }}
                className="absolute inset-[-6%_0_0_0] h-[112%] w-full"
              >
                <Image
                  src={PROFILE.portraitSrc}
                  alt={PROFILE.portraitAlt}
                  fill
                  preload
                  sizes="(max-width: 1024px) 360px, 340px"
                  className="object-cover object-[50%_38%]"
                />
              </motion.div>

              {/* Subtle bottom vignette to ground the frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/25 to-transparent"
              />
            </div>

            {/* Edge constellations on top, bottom-right, and bottom-left cycling forever */}
            <motion.svg
              style={{ y: svgY }}
              viewBox="0 0 460 540"
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.2, ease: EDITORIAL_EASE }}
              className="pointer-events-none absolute inset-[-11.8%_-15.3%_-10.9%_-15.3%] h-[122.7%] w-[130.6%] overflow-visible"
            >
              {/* Faint persistent guide lines along top, bottom-right, and bottom-left edges */}
              {CONSTELLATION_FACETS.map((facet) => (
                <path
                  key={`base-${facet.d}`}
                  d={facet.d}
                  fill="none"
                  stroke="var(--glow)"
                  strokeWidth="0.95"
                  strokeOpacity="0.18"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))}

              {/* Animated clockwise draw-on lines cycling Top → Bottom-Right → Bottom-Left forever */}
              {CONSTELLATION_FACETS.map((facet) => (
                <motion.path
                  key={`glow-${facet.d}`}
                  d={facet.d}
                  fill="none"
                  stroke="var(--glow)"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, pathOffset: 0, opacity: 0 }}
                  animate={{
                    pathLength: [0, 1, 1, 0],
                    pathOffset: [0, 0, 0.15, 1],
                    opacity: [0, 1, 0.85, 0],
                  }}
                  transition={{
                    duration: 1.7,
                    delay: facet.delay,
                    repeat: Infinity,
                    repeatDelay: 2.1,
                    ease: EDITORIAL_EASE,
                  }}
                  style={{
                    filter:
                      "drop-shadow(0 0 5px color-mix(in srgb, var(--glow) 78%, transparent))",
                  }}
                />
              ))}

              {/* Twinkling vertex nodes cycling around the three edge clusters */}
              {CONSTELLATION_NODES.map((node) => (
                <motion.circle
                  key={`${node.x}-${node.y}`}
                  cx={node.x}
                  cy={node.y}
                  r="2.9"
                  fill="var(--glow)"
                  initial={{ opacity: 0.2, scale: 0.75 }}
                  animate={{
                    opacity: [0.2, 0.98, 0.2],
                    scale: [0.75, 1.3, 0.75],
                  }}
                  transition={{
                    duration: 1.9,
                    delay: node.delay,
                    repeat: Infinity,
                    repeatDelay: 1.9,
                    ease: "easeInOut",
                  }}
                  style={{
                    filter:
                      "drop-shadow(0 0 6px color-mix(in srgb, var(--glow) 85%, transparent))",
                  }}
                />
              ))}
            </motion.svg>
          </div>

          <figcaption className="relative z-10 mt-6 flex items-center gap-2 text-[13px] text-[var(--muted)]">
            <span
              aria-hidden="true"
              className="inline-block h-px w-4 bg-[var(--amber)]"
            />
            <span>
              {PROFILE.location}. {PROFILE.currentRole}
            </span>
          </figcaption>
        </motion.figure>
      </motion.div>
    </section>
  );
}

interface LiquidWaveButtonProps {
  href: string;
  variant: "gold-to-white" | "outline-to-gold";
  onClick: () => void;
  children: ReactNode;
}

const LIQUID_EASE = [0.22, 1, 0.36, 1] as const;

function LiquidWaveButton({
  href,
  variant,
  onClick,
  children,
}: LiquidWaveButtonProps) {
  const [hovered, setHovered] = useState(false);
  const isGoldToWhite = variant === "gold-to-white";

  // Dual wave fill palette (trailing main body + softer leading crest)
  const mainFill = isGoldToWhite
    ? "#ffffff"
    : "linear-gradient(90deg, #9a5506 0%, #b86c0b 65%, #d08215 100%)";
  const crestSolidColor = isGoldToWhite ? "#ffffff" : "#d08215";
  const leadFill = isGoldToWhite
    ? "rgba(255, 255, 255, 0.55)"
    : "rgba(233, 162, 59, 0.5)";
  const leadCrestColor = isGoldToWhite
    ? "rgba(255, 255, 255, 0.55)"
    : "rgba(233, 162, 59, 0.5)";

  return (
    <motion.a
      href={href}
      onClick={(e) => {
        e.preventDefault();
        onClick();
      }}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={TACTILE_SPRING}
      className={`group relative isolate inline-flex items-center gap-2 overflow-hidden rounded-full border px-6 py-3 text-[15px] font-medium no-underline transition-[border-color,box-shadow] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${isGoldToWhite
        ? "border-[var(--amber)] bg-[var(--amber)] shadow-[0_6px_20px_-8px_color-mix(in_srgb,var(--amber)_55%,transparent)] hover:shadow-[0_10px_28px_-8px_color-mix(in_srgb,var(--amber)_65%,transparent)]"
        : "border-[var(--ink)] bg-transparent hover:border-[#b86c0b] hover:shadow-[0_10px_26px_-10px_rgba(168,95,8,0.55)]"
        }`}
    >
      {/* Translucent leading wave crest (flows slightly ahead) */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{
          x: hovered ? "0%" : "-102%",
        }}
        transition={{
          duration: hovered ? 1.05 : 0.72,
          delay: hovered ? 0 : 0.08,
          ease: LIQUID_EASE,
        }}
        className="pointer-events-none absolute -inset-y-1 left-0 flex w-[calc(100%+44px)] will-change-transform"
      >
        <span
          className="h-full flex-1"
          style={{ background: leadFill }}
        />
        <svg
          viewBox="0 0 44 100"
          preserveAspectRatio="none"
          className="-ml-px h-full w-[44px] shrink-0"
        >
          <path
            d="M0 0 C22 18, 42 30, 30 50 C18 70, 44 84, 0 100 L0 0 Z"
            fill={leadCrestColor}
          />
        </svg>
      </motion.span>

      {/* Main flowing paint / water wave */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{
          x: hovered ? "0%" : "-102%",
        }}
        transition={{
          duration: hovered ? 1.22 : 0.68,
          delay: hovered ? 0.1 : 0,
          ease: LIQUID_EASE,
        }}
        className="pointer-events-none absolute -inset-y-1 left-0 flex w-[calc(100%+44px)] will-change-transform"
      >
        <span
          className="h-full flex-1"
          style={{ background: mainFill }}
        />
        <svg
          viewBox="0 0 44 100"
          preserveAspectRatio="none"
          className="-ml-px h-full w-[44px] shrink-0"
        >
          <path
            d="M0 0 C32 16, 42 34, 24 52 C8 70, 38 86, 0 100 L0 0 Z"
            fill={crestSolidColor}
          />
        </svg>
      </motion.span>

      {/* Foreground label & icon smoothly transitioning as paint flows */}
      <span
        className={`relative z-10 inline-flex items-center gap-2 transition-colors duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${isGoldToWhite
          ? hovered
            ? "text-[#a85f08]"
            : "text-[var(--amber-ink)]"
          : hovered
            ? "text-white"
            : "text-[var(--ink)]"
          }`}
      >
        {children}
      </span>
    </motion.a>
  );
}
