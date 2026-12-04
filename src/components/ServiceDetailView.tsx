"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Briefcase,
  Check,
  Code2,
  FileText,
  FolderKanban,
  Palette,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import {
  CREATIVE_GALLERY_ITEMS,
  getFiverrOrderUrl,
  SERVICES,
  TECHNICAL_PROJECTS,
  type FreelanceService,
} from "@/data/portfolio";
import { ProjectPreview } from "./ProjectPreview";
import { SampleSlotCard } from "./SampleSlotCard";

const ICON_MAP: Record<FreelanceService["iconName"], LucideIcon> = {
  Code2,
  BarChart3,
  FileText,
  Palette,
};

export function ServiceDetailView({ service }: { service: FreelanceService }) {
  const Icon = ICON_MAP[service.iconName];
  const fiverrUrl = service.fiverrGigUrl ?? getFiverrOrderUrl(service.slug);

  const relatedTechnical = TECHNICAL_PROJECTS.filter(
    (project) => project.filterId === service.filterId
  );
  const relatedCreative = CREATIVE_GALLERY_ITEMS.filter(
    (item) => item.filterId === service.filterId
  );
  const otherServices = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/#services"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-400/18 bg-[#121A30]/80 px-4 py-2 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-sky-400/50 hover:text-sky-300"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to All Services
        </Link>

        <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#94A3B8]">
          Service {service.number} &bull; {service.tagline}
        </span>
      </div>

      {/* Hero Header Card */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="gradient-border-card relative mt-8 overflow-hidden rounded-3xl p-7 shadow-[0_24px_70px_rgba(4,7,18,0.7)] sm:p-11"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#3B82F6]/18 blur-[100px]"
        />

        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-400/35 bg-gradient-to-br from-[#8B5CF6]/25 to-[#3B82F6]/20 text-sky-300">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="rounded-full border border-blue-400/30 bg-[#080B16]/80 px-3.5 py-1 font-mono text-xs uppercase tracking-wider text-sky-300">
                {service.tagline}
              </span>
            </div>

            <h1 className="mt-6 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-5xl">
              {service.title}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
              {service.detailedSummary}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:min-w-[240px] lg:flex-col">
            <a
              href={fiverrUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(139,92,246,0.35)] transition-transform hover:-translate-y-0.5"
            >
              <Briefcase className="h-4 w-4" aria-hidden="true" />
              Order on Fiverr
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <Link
              href={`/?filter=${service.filterId}#projects`}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-400/22 bg-[#080B16]/80 px-6 py-3.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-sky-400/55"
            >
              <FolderKanban className="h-4 w-4 text-sky-300" aria-hidden="true" />
              View Sample Gallery
            </Link>
          </div>
        </div>
      </motion.section>

      {/* Deliverables & Tools */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="gradient-border-card rounded-2xl p-6 sm:p-8 lg:col-span-7">
          <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
            What&apos;s Included
          </h2>
          <p className="mt-2 text-sm text-[#94A3B8]">
            Core deliverables structured around your requirements.
          </p>

          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {service.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 rounded-xl border border-slate-400/12 bg-[#080B16]/75 p-3.5 text-sm text-slate-200"
              >
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-6 lg:col-span-5">
          <div className="gradient-border-card rounded-2xl p-6 sm:p-7">
            <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
              Technologies &amp; Tools
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {service.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-xl border border-slate-400/18 bg-[#080B16]/80 px-3.5 py-2 font-mono text-xs text-slate-200"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="gradient-border-card rounded-2xl p-6 sm:p-7">
            <h2 className="flex items-center gap-2 font-display text-xl font-bold text-[#F8FAFC]">
              <Sparkles className="h-4 w-4 text-violet-400" aria-hidden="true" />
              Ideal For
            </h2>
            <ul className="mt-4 space-y-2.5">
              {service.idealFor.map((useCase) => (
                <li
                  key={useCase}
                  className="flex items-start gap-2.5 text-sm text-[#94A3B8]"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6]" />
                  <span>{useCase}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Related Work */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-sky-300">
              Relevant Work
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#F8FAFC]">
              Projects &amp; Sample Gallery
            </h2>
          </div>

          <Link
            href={`/?filter=${service.filterId}#projects`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-300 hover:text-sky-200"
          >
            Open Filtered Portfolio
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {relatedTechnical.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {relatedTechnical.map((project) => (
              <article
                key={project.id}
                className="group gradient-border-card overflow-hidden rounded-2xl"
              >
                <ProjectPreview
                  type={project.visualType}
                  title={project.title}
                  screenshotUrl={project.screenshotUrl}
                />
                <div className="p-6">
                  <span className="font-mono text-xs uppercase tracking-wider text-sky-300">
                    {project.category}
                  </span>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-[#F8FAFC]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#94A3B8]">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-400/15 bg-[#080B16]/80 px-2.5 py-1 font-mono text-xs text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : null}

        {relatedCreative.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {relatedCreative.map((item) => (
              <SampleSlotCard key={item.id} item={item} headingLevel="h3" />
            ))}
          </div>
        ) : null}
      </section>

      {/* Other 3 Confirmed Services */}
      <section className="mt-14 border-t border-slate-400/12 pt-10">
        <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
          Explore My Other Services
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {otherServices.map((other) => (
            <Link
              key={other.slug}
              href={`/services/${other.slug}`}
              className="group flex items-center justify-between rounded-2xl border border-slate-400/15 bg-[#121A30]/75 p-4 transition-all hover:-translate-y-0.5 hover:border-blue-400/45"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-sky-300">
                  Service {other.number}
                </p>
                <p className="mt-1 font-display text-sm font-semibold text-[#F8FAFC] group-hover:text-sky-200">
                  {other.title}
                </p>
              </div>
              <ArrowRight
                className="h-4 w-4 text-[#94A3B8] transition-transform group-hover:translate-x-0.5 group-hover:text-sky-300"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
