"use client";

import { useCallback, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { JOURNEY_ENTRIES, type SectionId } from "@/lib/portfolio-data";
import { ContactSection } from "./contact-section";
import { HeroSection } from "./hero-section";
import { JourneySection } from "./journey-section";
import { MarginNotesSection } from "./margin-notes-section";
import { ReadingProgressBar } from "./motion-primitives";
import { ProjectsSection } from "./projects-section";
import { SpineSidebar } from "./spine-sidebar";

export function PortfolioShell() {
  const [activeSection, setActiveSection] = useState<SectionId>("top");
  const [activeEntry, setActiveEntry] = useState({
    year: JOURNEY_ENTRIES[0].year,
    where: JOURNEY_ENTRIES[0].where,
  });

  const handleActiveEntryChange = useCallback(
    (entry: { year: string; where: string }) => {
      setActiveEntry((prev) =>
        prev.year === entry.year && prev.where === entry.where ? prev : entry
      );
    },
    []
  );

  const handleNavigate = useCallback((id: SectionId) => {
    setActiveSection(id);
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  useEffect(() => {
    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      const threshold = window.innerHeight * 0.4;
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("section[data-sec]")
      );
      let current: SectionId = "top";
      for (const section of sections) {
        const id = section.dataset.sec as SectionId | undefined;
        if (!id) continue;
        if (section.getBoundingClientRect().top < threshold) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ReadingProgressBar />

      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 overflow-x-clip px-4 pt-7 pb-20 sm:px-6 lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)] lg:gap-[clamp(40px,6vw,96px)] lg:pt-12 lg:pb-24">
        <SpineSidebar
          activeSection={activeSection}
          activeYear={activeEntry.year}
          activeWhere={activeEntry.where}
          onNavigate={handleNavigate}
        />

        <main
          id="top"
          className="flex min-w-0 flex-col gap-[clamp(72px,10vw,140px)]"
        >
          <HeroSection onNavigate={handleNavigate} />
          <JourneySection onActiveEntryChange={handleActiveEntryChange} />
          <ProjectsSection />
          <MarginNotesSection />
          <ContactSection />
        </main>
      </div>
    </MotionConfig>
  );
}
