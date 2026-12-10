"use client";

import { CheckCircle2 } from "lucide-react";
import { WHY_WORK_WITH_ME } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";

export function WhyWorkWithMeSection() {
  return (
    <section
      id="why-me"
      className="relative border-b border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Client Commitment"
          title="Why Work With Me?"
          description="Straightforward engineering standards focused on clear communication, clean architecture, and reliable remote delivery."
        />

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_WORK_WITH_ME.map((item, idx) => (
            <Reveal
              key={item.title}
              delay={idx * 0.03}
              className={
                idx === WHY_WORK_WITH_ME.length - 1
                  ? "sm:col-span-2 lg:col-span-3"
                  : ""
              }
            >
              <div className="editorial-card flex h-full items-start gap-3.5 rounded-xl p-5 sm:p-6">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-base font-bold text-[var(--text-main)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
                    {item.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
