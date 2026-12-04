"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Briefcase,
  Code2,
  FileText,
  Palette,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import {
  getFiverrOrderUrl,
  SERVICES,
  type FreelanceService,
  type ServiceId,
} from "@/data/portfolio";
import { selectPortfolioFilterAndScroll } from "@/lib/galleryNavigation";
import { Reveal } from "./MotionPrimitives";

const ICON_MAP: Record<FreelanceService["iconName"], LucideIcon> = {
  Code2,
  BarChart3,
  FileText,
  Palette,
};

export function FreelanceConversionSection() {
  const [selectedServiceId, setSelectedServiceId] =
    useState<ServiceId>("web-development");

  const activeService =
    SERVICES.find((s) => s.id === selectedServiceId) ?? SERVICES[0];
  const fiverrUrl =
    activeService.fiverrGigUrl ?? getFiverrOrderUrl(activeService.slug);

  return (
    <section className="relative py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="gradient-border-card relative overflow-hidden rounded-3xl p-6 shadow-[0_24px_70px_rgba(4,7,18,0.65)] sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#3B82F6]/16 blur-[90px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 -bottom-24 h-64 w-64 rounded-full bg-[#8B5CF6]/18 blur-[90px]"
            />

            <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              {/* Left Prompt */}
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-[#080B16]/80 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-sky-300">
                  <Sparkles
                    className="h-3.5 w-3.5 text-violet-400"
                    aria-hidden="true"
                  />
                  Quick Service Finder
                </span>
                <h2 className="mt-4 font-display text-2xl font-bold leading-tight tracking-tight text-[#F8FAFC] sm:text-3xl">
                  Looking for someone to bring your ideas to life?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                  Choose any of my four confirmed services below to inspect what
                  is included, jump to its dedicated section, or order directly
                  on Fiverr.
                </p>
              </div>

              {/* Right 4-Service Interactive Selector */}
              <div className="lg:col-span-7">
                <div
                  role="tablist"
                  aria-label="Select a freelance service"
                  className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
                >
                  {SERVICES.map((service) => {
                    const Icon = ICON_MAP[service.iconName];
                    const isSelected = service.id === selectedServiceId;
                    return (
                      <button
                        key={service.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setSelectedServiceId(service.id)}
                        className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-3 text-left transition-all ${
                          isSelected
                            ? "border-sky-400/60 bg-gradient-to-r from-[#8B5CF6]/25 to-[#3B82F6]/25 text-[#F8FAFC] shadow-[0_0_24px_rgba(59,130,246,0.2)]"
                            : "border-slate-400/16 bg-[#080B16]/75 text-[#94A3B8] hover:border-slate-400/35 hover:text-[#F8FAFC]"
                        }`}
                      >
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            isSelected ? "text-sky-300" : "text-violet-400"
                          }`}
                          aria-hidden="true"
                        />
                        <span className="text-xs font-semibold leading-snug sm:text-sm">
                          {service.title}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22 }}
                  className="mt-4 rounded-2xl border border-slate-400/15 bg-[#080B16]/85 p-5"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-sky-300">
                        Service {activeService.number} &bull;{" "}
                        {activeService.tagline}
                      </p>
                      <p className="mt-1 text-sm text-[#94A3B8]">
                        {activeService.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <a
                      href={`#${activeService.anchorId}`}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-4 py-2 text-xs font-semibold text-white shadow-[0_0_24px_rgba(139,92,246,0.3)] transition-transform hover:-translate-y-0.5 sm:text-sm"
                    >
                      Go to Section
                      <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() =>
                        selectPortfolioFilterAndScroll(activeService.filterId)
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-400/20 bg-[#101528] px-4 py-2 text-xs font-medium text-[#F8FAFC] hover:border-sky-400/50 sm:text-sm"
                    >
                      View Samples
                      <ArrowRight className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                    </button>

                    <a
                      href={fiverrUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-medium text-sky-300 hover:border-sky-300 sm:text-sm"
                    >
                      <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                      Order on Fiverr
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    <Link
                      href={`/services/${activeService.slug}`}
                      className="ml-auto font-mono text-[11px] text-[#94A3B8] hover:text-sky-300"
                    >
                      Full details &rarr;
                    </Link>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
