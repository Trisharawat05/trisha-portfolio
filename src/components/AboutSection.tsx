"use client";

import { motion } from "framer-motion";
import { BarChart3, Code2, Cpu, Palette, Sparkles, UserCheck } from "lucide-react";
import { ABOUT_HIGHLIGHTS } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";

const HIGHLIGHT_ICONS = [Code2, Palette, BarChart3, UserCheck];

export function AboutSection() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative */}
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="About Me" title="A Little About Me" />

            <Reveal
              delay={0.1}
              className="mt-7 space-y-5 text-base sm:text-lg leading-relaxed text-[#94A3B8]"
            >
              <p className="text-slate-200/95">
                I&apos;m a Computer Science and Engineering student with practical
                experience in full-stack software development, Python data
                analysis, artificial intelligence, and digital creativity.
              </p>
              <p>
                Under TRISHA.DEV, I focus on four well-defined freelance
                services—building responsive web applications, uncovering clear
                insights from Python datasets, crafting ATS-ready resumes and
                LinkedIn profiles, and designing branded Canva social media
                visuals.
              </p>
            </Reveal>

            {/* Four Highlights */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {ABOUT_HIGHLIGHTS.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                return (
                  <Reveal key={item.title} delay={0.12 + idx * 0.06}>
                    <motion.div
                      whileHover={{ y: -3 }}
                      transition={{ duration: 0.2 }}
                      className="gradient-border-card h-full rounded-2xl p-5 shadow-[0_10px_30px_rgba(4,7,18,0.4)]"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-violet-500/30 bg-[#080B16]/80 text-sky-300">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                        {item.detail}
                      </p>
                    </motion.div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Right Studio Profile Card */}
          <div className="lg:col-span-5">
            <Reveal delay={0.15}>
              <div className="gradient-border-card rounded-2xl p-6 sm:p-8 shadow-[0_20px_60px_rgba(4,7,18,0.65)]">
                <div className="flex items-center justify-between border-b border-slate-400/12 pb-5">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-sky-300">
                      Studio Profile
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-[#F8FAFC]">
                      Technical &amp; Creative Focus
                    </h3>
                  </div>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/30 bg-gradient-to-br from-[#8B5CF6]/20 to-[#3B82F6]/20 text-sky-300">
                    <Cpu className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="rounded-xl border border-slate-400/12 bg-[#080B16]/75 p-4">
                    <div className="flex items-center gap-2 font-mono text-xs text-violet-300">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>BACKGROUND</span>
                    </div>
                    <p className="mt-1.5 text-sm font-medium text-[#F8FAFC]">
                      Computer Science &amp; Engineering
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                      Grounded in full-stack engineering, Python data analysis,
                      and applied AI systems.
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-400/12 bg-[#080B16]/75 p-4">
                    <p className="font-mono text-xs text-sky-300">
                      FOUR CORE SERVICES
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-[#F8FAFC]">
                      Web Dev &bull; Data Analysis &bull; Resumes &bull; Canva
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                      Focused exclusively on four clear disciplines so every
                      order gets dedicated attention and quality.
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-400/12 bg-[#080B16]/75 p-4">
                    <p className="font-mono text-xs text-emerald-300">
                      BRAND PROMISE
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-[#F8FAFC]">
                      Technology, Creativity &amp; Ideas — Delivered.
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                      Clean architecture, clear communication, and organized
                      deliverables ready to put to work.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
