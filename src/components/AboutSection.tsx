"use client";

import { Globe, Layers, Terminal } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";

const PILLARS = [
  {
    icon: Globe,
    title: "Full-Stack & Frontend Engineering",
    text: "Building responsive interfaces and structured web applications with React, Next.js, TypeScript, and Tailwind CSS.",
  },
  {
    icon: Terminal,
    title: "Python, APIs & Automation",
    text: "Writing clean Python scripts, REST API integrations, and FastAPI services to automate manual workflows.",
  },
  {
    icon: Layers,
    title: "Applied AI & Data Analysis",
    text: "Developing computer vision systems with YOLO/OpenCV and turning raw datasets into clear visual insights.",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-b border-[var(--border-subtle)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left Bio */}
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="About Me" title={`About ${SITE_CONFIG.name}`} />

            <Reveal
              delay={0.06}
              className="mt-6 space-y-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-[17px]"
            >
              <p>
                I&apos;m a Computer Science and Engineering undergraduate
                passionate about building practical technology solutions. My
                interests span full-stack development, Python engineering,
                artificial intelligence, and data science.
              </p>
              <p className="text-[var(--text-muted)]">
                I enjoy taking ideas from concept to implementation, solving
                technical challenges, and building applications that are both
                functional and user-friendly.
              </p>
              <p className="text-[var(--text-muted)]">
                I&apos;m open to collaborating with startups, founders, agencies,
                and businesses on meaningful digital projects.
              </p>
            </Reveal>
          </div>

          {/* Right Practical Pillars */}
          <div className="space-y-4 lg:col-span-5">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={0.05 + idx * 0.04}>
                  <div className="editorial-card flex items-start gap-4 rounded-xl p-5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--accent)]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-sm font-bold text-[var(--text-main)] sm:text-base">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
                        {pillar.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
