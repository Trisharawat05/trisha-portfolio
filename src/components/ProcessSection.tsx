"use client";

import { motion } from "framer-motion";
import { WORK_PROCESS } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";

export function ProcessSection() {
  return (
    <section
      id="process"
      className="relative py-20 sm:py-28 border-t border-slate-400/8 bg-[#101528]/35"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Workflow"
          title="How We Go From Idea to Launch"
          description="A transparent, four-step workflow so you always know what is being built, why it is structured that way, and when deliverables arrive."
          align="center"
        />

        <div className="relative mt-16">
          {/* Desktop horizontal connector */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-[2px] bg-gradient-to-r from-[#8B5CF6]/45 via-[#22D3EE]/55 to-[#8B5CF6]/45"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WORK_PROCESS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.035}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.22 }}
                  className="group gradient-border-card relative flex h-full flex-col rounded-2xl p-6 sm:p-7 shadow-[0_14px_40px_rgba(4,7,18,0.45)]"
                >
                  {/* Step Badge */}
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-violet-500/40 bg-[#080B16] font-mono text-sm font-bold text-cyan-300 shadow-[0_0_24px_rgba(139,92,246,0.25)] transition-all duration-300 group-hover:border-cyan-400 group-hover:shadow-[0_0_28px_rgba(34,211,238,0.35)]">
                      {item.step}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-widest text-[#94A3B8]">
                      Phase {item.step}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold text-[#F8FAFC]">
                    <span className="text-slate-400 font-mono text-base mr-2">
                      {item.step} —
                    </span>
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                    {item.description}
                  </p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
