"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Check,
  Cpu,
  Globe,
  Terminal,
  type LucideIcon,
} from "lucide-react";
import type { FreelanceService } from "@/data/portfolio";
import { discussProjectForService } from "@/lib/hireNavigation";

const SERVICE_ICON_MAP: Record<FreelanceService["iconName"], LucideIcon> = {
  Globe,
  Terminal,
  Cpu,
  BarChart3,
};

export function ServiceCard({ service }: { service: FreelanceService }) {
  const Icon = SERVICE_ICON_MAP[service.iconName];

  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="editorial-card flex h-full flex-col justify-between rounded-xl p-6 sm:p-8"
    >
      <div>
        <div className="flex items-start justify-between gap-4">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--accent)]">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>

          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-[var(--text-muted)]">
              {service.number} &middot; {service.tagline}
            </span>
          </div>
        </div>

        <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-[var(--text-main)] sm:text-2xl">
          <Link
            href={`/services/${service.slug}`}
            className="transition-colors hover:text-[var(--accent)] focus-visible:outline-none focus-visible:underline"
          >
            {service.title}
          </Link>
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-[15px]">
          {service.description}
        </p>

        {/* Deliverables */}
        <div className="mt-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
            Deliverables
          </p>
          <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {service.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-xs text-[var(--text-secondary)] sm:text-[13px]"
              >
                <Check
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5">
        <button
          type="button"
          onClick={() => discussProjectForService(service.inquiryType, service.id)}
          className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-card)] sm:text-sm"
        >
          Discuss a Project
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>

        <Link
          href={`/services/${service.slug}`}
          className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-muted)] transition-colors hover:text-[var(--text-main)] focus-visible:outline-none focus-visible:underline"
        >
          Service details
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </motion.article>
  );
}
