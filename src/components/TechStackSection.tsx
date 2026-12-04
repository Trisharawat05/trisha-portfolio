"use client";

import { motion } from "framer-motion";
import { BarChart3, Code2, FileText, Palette } from "lucide-react";
import { TECH_STACK, type TechGroup } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";

const CATEGORY_ICON: Record<TechGroup["category"], typeof Code2> = {
  "Web Development": Code2,
  "Python & Data Analysis": BarChart3,
  "Resume & LinkedIn": FileText,
  "Social Media & Canva": Palette,
};

const CATEGORY_ACCENT: Record<TechGroup["category"], string> = {
  "Web Development":
    "from-blue-500/25 to-violet-500/18 text-sky-300 border-sky-400/30",
  "Python & Data Analysis":
    "from-violet-500/25 to-cyan-400/18 text-cyan-300 border-cyan-400/30",
  "Resume & LinkedIn":
    "from-indigo-500/25 to-emerald-400/18 text-emerald-300 border-emerald-400/30",
  "Social Media & Canva":
    "from-purple-500/25 to-sky-400/18 text-purple-300 border-purple-400/30",
};

export function TechStackSection() {
  return (
    <section id="stack" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Tools & Stack"
          title="Technologies & Tools Across All Four Services"
          description="Every service is backed by practical tools—from React, Next.js, and Python data libraries to ATS formatting and Canva design systems."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {TECH_STACK.map((group, idx) => {
            const Icon = CATEGORY_ICON[group.category];
            const accentStyle = CATEGORY_ACCENT[group.category];

            return (
              <Reveal key={group.category} delay={idx * 0.07}>
                <div className="gradient-border-card h-full rounded-2xl p-6 sm:p-7 shadow-[0_14px_40px_rgba(4,7,18,0.4)]">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border bg-gradient-to-br ${accentStyle}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                          {group.category}
                        </h3>
                        <p className="text-xs text-[#94A3B8]">{group.subtitle}</p>
                      </div>
                    </div>

                    <span className="rounded-full border border-slate-400/15 bg-[#080B16]/70 px-2.5 py-1 font-mono text-[11px] text-[#94A3B8]">
                      {group.items.length}
                    </span>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {group.items.map((tech) => (
                      <motion.div
                        key={tech.name}
                        whileHover={{ y: -2, scale: 1.02 }}
                        transition={{ duration: 0.18 }}
                        className="group/badge flex items-center gap-2 rounded-xl border border-slate-400/16 bg-[#080B16]/75 px-3 py-1.5 transition-all duration-200 hover:border-sky-400/45 hover:bg-[#101528] hover:shadow-[0_0_20px_rgba(59,130,246,0.16)]"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] transition-transform duration-200 group-hover/badge:scale-125" />
                        <span className="whitespace-nowrap text-xs sm:text-sm font-medium text-[#F8FAFC]">
                          {tech.name}
                        </span>
                        <span className="hidden whitespace-nowrap border-l border-slate-400/15 pl-2 font-mono text-[10px] text-[#94A3B8] xl:inline">
                          {tech.role}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
