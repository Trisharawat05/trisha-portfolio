"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Briefcase } from "lucide-react";
import { SERVICES, SITE_CONFIG } from "@/data/portfolio";
import { HeroWorkspace } from "./HeroWorkspace";

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column */}
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-2.5"
          >
            <span className="inline-flex items-center gap-2.5 rounded-full border border-blue-400/35 bg-[#121A30]/85 px-4 py-1.5 shadow-[0_0_25px_rgba(59,130,246,0.16)] backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-400" />
              </span>
              <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-sky-300">
                {SITE_CONFIG.availabilityBadge}
              </span>
            </span>

            <span className="rounded-full border border-violet-500/30 bg-[#121A30]/75 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-violet-300">
              {SITE_CONFIG.positioning}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-display text-4xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
          >
            Technology,{" "}
            <span className="animate-gradient-text">Creativity &amp; Ideas</span>{" "}
            — Delivered.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#94A3B8] sm:text-lg"
          >
            A versatile freelance studio under one brand—offering Full Stack Web
            Development, Python Data Analysis, Resume &amp; CV Writing, and
            Social Media &amp; Canva Design.
          </motion.p>

          {/* 4 Confirmed Services Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 flex flex-wrap items-center gap-y-2 font-mono text-xs sm:text-sm text-[#94A3B8]"
            aria-label="Core freelance services"
          >
            {SERVICES.map((service, index) => (
              <span key={service.id} className="inline-flex items-center">
                <a
                  href={`#${service.anchorId}`}
                  className="text-slate-200 transition-colors hover:text-sky-300"
                >
                  {service.shortTitle}
                </a>
                {index < SERVICES.length - 1 ? (
                  <span className="mx-3 text-violet-500/70" aria-hidden="true">
                    |
                  </span>
                ) : null}
              </span>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <a
              href="#services"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_32px_rgba(139,92,246,0.36)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_40px_rgba(59,130,246,0.5)]"
            >
              Explore Services
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href={SITE_CONFIG.links.fiverr}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-xl border border-slate-400/22 bg-[#121A30]/80 px-6 py-3.5 text-sm font-semibold text-[#F8FAFC] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-400/60 hover:bg-[#121A30] hover:shadow-[0_0_28px_rgba(59,130,246,0.22)]"
            >
              <Briefcase className="h-4 w-4 text-sky-300" aria-hidden="true" />
              Order on Fiverr
              <ArrowUpRight
                className="h-4 w-4 text-sky-300 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </motion.div>
        </div>

        {/* Right Column: Studio Workspace */}
        <div className="lg:col-span-6">
          <HeroWorkspace />
        </div>
      </div>
    </section>
  );
}
