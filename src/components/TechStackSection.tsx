"use client";

import { TECH_STACK } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";

export function TechStackSection() {
  return (
    <section
      id="stack"
      className="relative border-b border-[var(--border-subtle)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Technologies & Engineering Tools"
          description="Practical languages, frameworks, data science libraries, and infrastructure tools used across my projects."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TECH_STACK.map((group, idx) => (
            <Reveal
              key={group.category}
              delay={idx * 0.03}
              className={idx === TECH_STACK.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""}
            >
              <div className="editorial-card flex h-full flex-col justify-between rounded-xl p-6">
                <div>
                  <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3.5">
                    <h3 className="font-display text-base font-bold text-[var(--text-main)]">
                      {group.category}
                    </h3>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {group.items.length}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--text-main)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
