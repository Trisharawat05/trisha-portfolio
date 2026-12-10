"use client";

import { motion } from "framer-motion";
import { PROCESS_STAGES } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";

export function ProcessSection() {
  return (
    <section
      id="process"
      className="relative border-b border-[var(--border-subtle)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Workflow"
          title="How We Work Together"
          description="A clear, four-stage process built for predictability—so you know what is happening at every milestone from initial discovery to final handoff."
        />

        <div className="relative mt-12">
          {/* Desktop horizontal hairline connector */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-10 left-[12%] right-[12%] h-px bg-[var(--border-strong)]"
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STAGES.map((stage, idx) => (
              <Reveal key={stage.step} delay={idx * 0.035}>
                <motion.article
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="editorial-card relative flex h-full flex-col rounded-xl p-6"
                >
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--bg-secondary)] font-mono text-xs font-bold text-[var(--accent)]">
                      {stage.step}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      Stage {stage.step}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-[var(--text-main)]">
                    <span className="mr-1.5 font-mono text-sm font-medium text-[var(--text-muted)]">
                      {stage.step} &mdash;
                    </span>
                    {stage.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                    {stage.description}
                  </p>
                </motion.article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
