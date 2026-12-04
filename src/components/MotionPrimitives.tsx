"use client";

import { MotionConfig, motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

interface RevealProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  yOffset = 14,
  className = "",
  ...rest
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{
        duration: 0.36,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const alignClass =
    align === "center" ? "mx-auto text-center items-center" : "text-left items-start";

  return (
    <Reveal className={`flex flex-col max-w-2xl ${alignClass}`}>
      <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/25 bg-[#121A30]/80 px-3.5 py-1 font-mono text-xs uppercase tracking-[0.18em] text-cyan-300 shadow-[0_0_24px_rgba(34,211,238,0.12)]">
        <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE]" />
        {eyebrow}
      </span>
      <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}

export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Architectural grid */}
      <div className="studio-grid absolute inset-0 opacity-75 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />

      {/* Top-left violet nebula */}
      <div className="absolute -left-40 -top-40 h-[540px] w-[540px] rounded-full bg-[#8B5CF6]/16 blur-[140px]" />

      {/* Top-right cyan glow */}
      <div className="absolute -right-32 top-24 h-[460px] w-[460px] rounded-full bg-[#22D3EE]/12 blur-[140px]" />

      {/* Lower ambient depth */}
      <div className="absolute bottom-[-180px] left-1/3 h-[520px] w-[520px] rounded-full bg-[#8B5CF6]/10 blur-[160px]" />
    </div>
  );
}
