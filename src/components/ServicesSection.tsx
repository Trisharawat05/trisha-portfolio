"use client";

import Link from "next/link";
import {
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
import {
  CREATIVE_GALLERY_ITEMS,
  getFiverrOrderUrl,
  SERVICES,
  TECHNICAL_PROJECTS,
  type FreelanceService,
} from "@/data/portfolio";
import { selectPortfolioFilterAndScroll } from "@/lib/galleryNavigation";
import { Reveal, SectionHeading } from "./MotionPrimitives";
import { SERVICE_ACCENT_STYLES, ServiceCard } from "./ServiceCard";

const ICON_MAP: Record<FreelanceService["iconName"], LucideIcon> = {
  Code2,
  BarChart3,
  FileText,
  Palette,
};

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative border-t border-slate-400/8 bg-[#101528]/35 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Quick Section Jump Pills */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Four Core Services"
            title="Focused Freelance Services Under One Brand"
            description="Every engagement is built around four clearly defined offerings—combining full-stack web engineering, Python data analysis, ATS resumes, and Canva design."
          />

          <Reveal delay={0.1} className="grid grid-cols-2 gap-2.5 shrink-0">
            {SERVICES.map((service) => (
              <a
                key={service.id}
                href={`#${service.anchorId}`}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-slate-400/20 bg-[#121A30]/90 px-3.5 py-2.5 text-xs font-medium text-[#F8FAFC] transition-all hover:border-blue-400/55 hover:text-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <span className="font-mono text-[10px] text-violet-300">
                  {service.number}
                </span>
                {service.shortTitle}
              </a>
            ))}
          </Reveal>
        </div>

        {/* 4 Visually Distinct Service Cards */}
        <div className="mt-14 grid grid-cols-1 gap-7 lg:grid-cols-2">
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        {/* Dedicated Section For Each of the 4 Services */}
        <div className="mt-24 space-y-10">
          <Reveal>
            <div className="border-t border-slate-400/12 pt-16">
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-[#121A30]/85 px-3.5 py-1 font-mono text-xs uppercase tracking-[0.16em] text-sky-300">
                Service Deep Dives
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
                Dedicated Breakdown For Each Service
              </h3>
              <p className="mt-2 max-w-2xl text-sm text-[#94A3B8] sm:text-base">
                Explore deliverables, tools, ideal project types, and related
                sample work for each of my four services.
              </p>
            </div>
          </Reveal>

          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.iconName];
            const style = SERVICE_ACCENT_STYLES[service.accentTheme];
            const fiverrUrl =
              service.fiverrGigUrl ?? getFiverrOrderUrl(service.slug);

            const relatedTechnical = TECHNICAL_PROJECTS.filter(
              (p) => p.filterId === service.filterId
            );
            const relatedCreative = CREATIVE_GALLERY_ITEMS.filter(
              (c) => c.filterId === service.filterId
            );

            return (
              <Reveal key={service.anchorId}>
                <article
                  id={service.anchorId}
                  className="scroll-mt-24 gradient-border-card relative overflow-hidden rounded-3xl p-6 shadow-[0_20px_60px_rgba(4,7,18,0.55)] sm:p-9 lg:p-10"
                >
                  <div
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${style.topBar}`}
                  />
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full blur-[90px] ${style.cornerAura}`}
                  />

                  <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                    {/* Left Overview & Actions */}
                    <div className="lg:col-span-6">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${style.iconBox}`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <span
                            className={`inline-flex rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${style.badge}`}
                          >
                            Service {service.number} &bull; {service.tagline}
                          </span>
                          <h4 className="mt-1 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
                            {service.title}
                          </h4>
                        </div>
                      </div>

                      <p className="mt-5 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                        {service.detailedSummary}
                      </p>

                      {/* Tools */}
                      <div className="mt-6">
                        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-300">
                          Technologies &amp; Tools
                        </p>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {service.tools.map((tool) => (
                            <span
                              key={tool}
                              className="rounded-lg border border-slate-400/16 bg-[#080B16]/80 px-3 py-1 font-mono text-xs text-slate-200"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="mt-7 flex flex-wrap items-center gap-3">
                        <a
                          href={fiverrUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-5 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(139,92,246,0.3)] transition-transform hover:-translate-y-0.5"
                        >
                          <Briefcase className="h-4 w-4" aria-hidden="true" />
                          Order on Fiverr
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>

                        <button
                          type="button"
                          onClick={() =>
                            selectPortfolioFilterAndScroll(service.filterId)
                          }
                          className="inline-flex items-center gap-2 rounded-xl border border-slate-400/22 bg-[#080B16]/85 px-4 py-3 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-sky-400/55"
                        >
                          <FolderKanban
                            className="h-4 w-4 text-sky-300"
                            aria-hidden="true"
                          />
                          Filter Portfolio
                        </button>

                        <Link
                          href={`/services/${service.slug}`}
                          className="inline-flex items-center gap-1.5 px-2 py-2 text-xs font-medium text-sky-300 hover:text-sky-200"
                        >
                          Dedicated page
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>

                    {/* Right Deliverables, Ideal For & Related Work */}
                    <div className="space-y-5 lg:col-span-6">
                      <div className="rounded-2xl border border-slate-400/14 bg-[#080B16]/75 p-5">
                        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-sky-300">
                          What You Get
                        </p>
                        <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-sm text-slate-200"
                            >
                              <Check
                                className={`mt-0.5 h-4 w-4 shrink-0 ${style.check}`}
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-2xl border border-slate-400/14 bg-[#080B16]/75 p-5">
                        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-violet-300">
                          Relevant Sample Work
                        </p>
                        <div className="mt-3 space-y-2.5">
                          {relatedTechnical.map((proj) => (
                            <button
                              key={proj.id}
                              type="button"
                              onClick={() =>
                                selectPortfolioFilterAndScroll(service.filterId)
                              }
                              className="flex w-full items-center justify-between rounded-xl border border-slate-400/12 bg-[#101528]/80 px-4 py-2.5 text-left transition-colors hover:border-sky-400/45"
                            >
                              <div>
                                <p className="text-sm font-semibold text-[#F8FAFC]">
                                  {proj.title}
                                </p>
                                <p className="font-mono text-[11px] text-[#94A3B8]">
                                  {proj.technologies.join(" • ")}
                                </p>
                              </div>
                              <ArrowRight
                                className="h-4 w-4 shrink-0 text-sky-300"
                                aria-hidden="true"
                              />
                            </button>
                          ))}

                          {relatedCreative.map((sample) => (
                            <button
                              key={sample.id}
                              type="button"
                              onClick={() =>
                                selectPortfolioFilterAndScroll(service.filterId)
                              }
                              className="flex w-full items-center justify-between rounded-xl border border-slate-400/12 bg-[#101528]/80 px-4 py-2.5 text-left transition-colors hover:border-purple-400/45"
                            >
                              <div>
                                <p className="text-sm font-semibold text-[#F8FAFC]">
                                  {sample.title}
                                </p>
                                <p className="font-mono text-[11px] text-[#94A3B8]">
                                  {sample.formats.join(" • ")}
                                </p>
                              </div>
                              <ArrowRight
                                className="h-4 w-4 shrink-0 text-purple-300"
                                aria-hidden="true"
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
