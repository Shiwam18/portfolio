"use client";

import { motion } from "framer-motion";
import { SKILL_GROUPS } from "@/lib/portfolio-data";
import { ChapterHeader, EDITORIAL_EASE } from "./motion-primitives";

export function MarginNotesSection() {
  return (
    <section id="margins" data-sec="margins" className="scroll-mt-8">
      <ChapterHeader eyebrow="Chapter 03" title="Margin notes" />

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
        {SKILL_GROUPS.map((group, groupIdx) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: 0.62,
              delay: groupIdx * 0.1,
              ease: EDITORIAL_EASE,
            }}
          >
            <h3 className="mb-3.5 font-serif text-[28px] font-normal leading-tight text-[var(--ink)]">
              {group.title}
            </h3>
            <ul className="m-0 list-none p-0">
              {group.items.map((item, itemIdx) => (
                <motion.li
                  key={item.name}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.48,
                    delay: groupIdx * 0.1 + itemIdx * 0.06,
                    ease: EDITORIAL_EASE,
                  }}
                  className="group relative border-b border-[var(--line)] py-3 transition-colors hover:border-[var(--amber)]/50"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[15.5px] font-medium text-[var(--ink)] transition-transform duration-200 group-hover:translate-x-1.5">
                      {item.name}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[var(--amber)] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    />
                  </div>
                  <span className="mt-0.5 block text-[13px] text-[var(--muted)] transition-transform duration-200 group-hover:translate-x-1.5">
                    {item.detail}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
