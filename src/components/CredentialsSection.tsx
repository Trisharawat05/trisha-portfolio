"use client";

import { Award } from "lucide-react";
import { CREDENTIALS } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";

export function CredentialsSection() {
  return (
    <section
      id="credentials"
      className="relative border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/40 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Credentials"
          title="Achievements & Background"
          description="Verified academic standing, industry internship experience, and competitive problem-solving milestones."
        />

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CREDENTIALS.map((item, idx) => (
            <Reveal key={item.value} delay={idx * 0.03}>
              <div className="editorial-card flex h-full flex-col justify-between rounded-xl p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
                      {item.label}
                    </span>
                    <Award
                      className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-3 font-display text-base font-bold text-[var(--text-main)]">
                    {item.value}
                  </p>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                  {item.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
