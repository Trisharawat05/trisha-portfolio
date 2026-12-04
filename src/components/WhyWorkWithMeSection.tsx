"use client";

import { motion } from "framer-motion";
import {
  CheckCircle2,
  Code2,
  MessageSquareText,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { TRUST_POINTS, type TrustPoint } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";

const TRUST_ICON_MAP: Record<TrustPoint["iconName"], LucideIcon> = {
  Sparkles,
  Code2,
  MessageSquareText,
  CheckCircle2,
};

export function WhyWorkWithMeSection() {
  return (
    <section id="why-me" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Client Commitment"
          title="Why Work With Me"
          description="Thoughtful execution across code, data, design, and documents—built around clarity and reliable delivery."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {TRUST_POINTS.map((point, idx) => {
            const Icon = TRUST_ICON_MAP[point.iconName];
            return (
              <Reveal key={point.title} delay={idx * 0.07}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.22 }}
                  className="group gradient-border-card flex h-full items-start gap-5 rounded-2xl p-6 sm:p-7 shadow-[0_14px_40px_rgba(4,7,18,0.45)]"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-400/30 bg-gradient-to-br from-[#8B5CF6]/20 to-[#3B82F6]/18 text-sky-300 transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-[#F8FAFC]">
                      {point.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                      {point.description}
                    </p>
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
