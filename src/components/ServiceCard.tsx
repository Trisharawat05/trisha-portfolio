"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Briefcase,
  Check,
  Code2,
  FileText,
  FolderKanban,
  Palette,
  type LucideIcon,
} from "lucide-react";
import { getFiverrOrderUrl, type FreelanceService } from "@/data/portfolio";
import { selectPortfolioFilterAndScroll } from "@/lib/galleryNavigation";

const SERVICE_ICON_MAP: Record<FreelanceService["iconName"], LucideIcon> = {
  Code2,
  BarChart3,
  FileText,
  Palette,
};

export const SERVICE_ACCENT_STYLES: Record<
  FreelanceService["accentTheme"],
  {
    topBar: string;
    iconBox: string;
    badge: string;
    check: string;
    hoverGlow: string;
    cornerAura: string;
  }
> = {
  "electric-blue": {
    topBar: "from-[#3B82F6] via-[#60A5FA] to-[#8B5CF6]",
    iconBox:
      "border-blue-500/40 bg-gradient-to-br from-[#3B82F6]/25 to-[#1D4ED8]/20 text-sky-300",
    badge: "border-blue-500/35 bg-blue-500/12 text-sky-300",
    check: "text-sky-400",
    hoverGlow: "hover:shadow-[0_22px_55px_rgba(59,130,246,0.2)]",
    cornerAura: "bg-[#3B82F6]/18",
  },
  "violet-cyan": {
    topBar: "from-[#8B5CF6] via-[#6366F1] to-[#22D3EE]",
    iconBox:
      "border-cyan-400/40 bg-gradient-to-br from-[#8B5CF6]/25 to-[#22D3EE]/20 text-cyan-300",
    badge: "border-cyan-400/35 bg-cyan-400/10 text-cyan-300",
    check: "text-cyan-400",
    hoverGlow: "hover:shadow-[0_22px_55px_rgba(34,211,238,0.18)]",
    cornerAura: "bg-[#22D3EE]/16",
  },
  "indigo-emerald": {
    topBar: "from-[#6366F1] via-[#3B82F6] to-[#34D399]",
    iconBox:
      "border-emerald-400/35 bg-gradient-to-br from-[#6366F1]/25 to-[#10B981]/20 text-emerald-300",
    badge: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
    check: "text-emerald-400",
    hoverGlow: "hover:shadow-[0_22px_55px_rgba(52,211,153,0.16)]",
    cornerAura: "bg-[#34D399]/14",
  },
  "purple-sky": {
    topBar: "from-[#A855F7] via-[#8B5CF6] to-[#38BDF8]",
    iconBox:
      "border-purple-400/40 bg-gradient-to-br from-[#A855F7]/28 to-[#38BDF8]/20 text-purple-300",
    badge: "border-purple-400/35 bg-purple-500/12 text-purple-300",
    check: "text-purple-400",
    hoverGlow: "hover:shadow-[0_22px_55px_rgba(168,85,247,0.2)]",
    cornerAura: "bg-[#A855F7]/18",
  },
};

export function ServiceCard({ service }: { service: FreelanceService }) {
  const Icon = SERVICE_ICON_MAP[service.iconName];
  const style = SERVICE_ACCENT_STYLES[service.accentTheme];
  const fiverrUrl = service.fiverrGigUrl ?? getFiverrOrderUrl(service.slug);

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.24, ease: "easeOut" }}
      className={`group gradient-border-card relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-8 shadow-[0_16px_45px_rgba(4,7,18,0.5)] transition-shadow duration-300 ${style.hoverGlow}`}
    >
      {/* Distinct top accent gradient bar */}
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${style.topBar} opacity-80 transition-opacity group-hover:opacity-100`}
      />

      {/* Distinct subtle corner aura */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full blur-[55px] transition-opacity duration-300 group-hover:opacity-100 opacity-65 ${style.cornerAura}`}
      />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div
            className={`flex h-13 w-13 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-105 ${style.iconBox}`}
          >
            <Icon className="h-6 w-6" aria-hidden="true" />
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${style.badge}`}
            >
              {service.number} &bull; {service.tagline}
            </span>
          </div>
        </div>

        {/* Title & Summary */}
        <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-[#F8FAFC]">
          <a
            href={`#${service.anchorId}`}
            className="transition-colors hover:text-sky-300 focus:outline-none focus-visible:underline"
          >
            {service.title}
          </a>
        </h3>

        <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#94A3B8]">
          {service.description}
        </p>

        {/* Deliverables */}
        <div className="mt-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-300">
            Key Deliverables
          </p>
          <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {service.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-200/95"
              >
                <Check
                  className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${style.check}`}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Technologies / Tools */}
        <div className="mt-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-300">
            Technologies &amp; Tools
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {service.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-lg border border-slate-400/16 bg-[#080B16]/75 px-2.5 py-1 font-mono text-[11px] text-slate-200 transition-colors group-hover:border-violet-400/35"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="relative z-10 mt-8 border-t border-slate-400/12 pt-5">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() => selectPortfolioFilterAndScroll(service.filterId)}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-400/24 bg-[#080B16]/85 px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-all hover:border-sky-400/55 hover:bg-[#101528] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <FolderKanban className="h-4 w-4 text-sky-300" aria-hidden="true" />
            Sample Work
          </button>

          <a
            href={fiverrUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(139,92,246,0.28)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_32px_rgba(59,130,246,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
          >
            <Briefcase className="h-4 w-4" aria-hidden="true" />
            Order on Fiverr
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-3.5 flex items-center justify-between text-xs text-slate-300">
          <a
            href={`#${service.anchorId}`}
            className="inline-flex items-center gap-1 transition-colors hover:text-sky-300 focus-visible:outline-none focus-visible:underline"
          >
            Read full breakdown
            <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <Link
            href={`/services/${service.slug}`}
            className="inline-flex items-center gap-1 font-mono text-[11px] transition-colors hover:text-sky-300 focus-visible:outline-none focus-visible:underline"
          >
            Service page
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
