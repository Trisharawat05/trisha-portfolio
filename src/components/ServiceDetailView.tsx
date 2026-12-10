"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Check,
  Cpu,
  FolderGit2,
  Globe,
  Terminal,
  type LucideIcon,
} from "lucide-react";
import {
  getProjectBySlug,
  SERVICES,
  type FreelanceService,
} from "@/data/portfolio";
import { discussProjectForService } from "@/lib/hireNavigation";
import { ProjectPreview } from "./ProjectPreview";

const ICON_MAP: Record<FreelanceService["iconName"], LucideIcon> = {
  Globe,
  Terminal,
  Cpu,
  BarChart3,
};

export function ServiceDetailView({ service }: { service: FreelanceService }) {
  const Icon = ICON_MAP[service.iconName];
  const relatedProject = getProjectBySlug(service.relatedProjectSlug);
  const otherServices = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/#services"
          className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2 text-sm font-medium text-[var(--text-main)] transition-colors hover:border-[var(--border-strong)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Services
        </Link>

        <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
          Service {service.number} &middot; {service.tagline}
        </span>
      </div>

      {/* Service Header */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="editorial-card mt-8 rounded-xl p-6 sm:p-10"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--accent)]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                {service.tagline}
              </span>
            </div>

            <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-[var(--text-main)] sm:text-4xl">
              {service.title}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
              {service.detailedSummary}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:min-w-[220px] lg:flex-col">
            <Link
              href={`/?service=${service.id}#hire`}
              onClick={(e) => {
                if (window.location.pathname === "/") {
                  e.preventDefault();
                  discussProjectForService(service.inquiryType, service.id);
                }
              }}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              Discuss a Project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="/#projects"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-5 py-3 text-sm font-medium text-[var(--text-main)] transition-colors hover:bg-[var(--bg-card)]"
            >
              View All Projects
            </Link>
          </div>
        </div>
      </motion.section>

      {/* Deliverables, Tools & Ideal For */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="editorial-card rounded-xl p-6 sm:p-8 lg:col-span-7">
          <h2 className="font-display text-xl font-bold text-[var(--text-main)]">
            What&apos;s Included
          </h2>
          <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {service.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3 text-sm text-[var(--text-secondary)]"
              >
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-6 lg:col-span-5">
          <div className="editorial-card rounded-xl p-6">
            <h2 className="font-display text-lg font-bold text-[var(--text-main)]">
              Technologies &amp; Tools
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {service.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="editorial-card rounded-xl p-6">
            <h2 className="font-display text-lg font-bold text-[var(--text-main)]">
              Ideal For
            </h2>
            <ul className="mt-4 space-y-2.5">
              {service.idealFor.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[var(--text-muted)]"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Related Case Study */}
      {relatedProject ? (
        <section className="mt-12">
          <h2 className="font-display text-xl font-bold text-[var(--text-main)]">
            Relevant Case Study
          </h2>
          <article className="editorial-card mt-4 grid grid-cols-1 overflow-hidden rounded-xl md:grid-cols-12">
            <div className="md:col-span-5">
              <ProjectPreview
                type={relatedProject.visualType}
                title={relatedProject.title}
                className="h-full min-h-[200px]"
              />
            </div>
            <div className="flex flex-col justify-between p-6 md:col-span-7">
              <div>
                <span className="font-mono text-xs text-[var(--accent)]">
                  {relatedProject.category}
                </span>
                <h3 className="mt-1.5 font-display text-xl font-bold text-[var(--text-main)]">
                  {relatedProject.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--text-muted)]">
                  {relatedProject.shortDescription}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link
                  href={`/projects/${relatedProject.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white"
                >
                  Read Case Study
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                {relatedProject.githubUrl ? (
                  <a
                    href={relatedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2 text-xs font-medium text-[var(--text-main)]"
                  >
                    <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Source Code
                  </a>
                ) : null}
              </div>
            </div>
          </article>
        </section>
      ) : null}

      {/* Other Services */}
      <section className="mt-12 border-t border-[var(--border-subtle)] pt-10">
        <h2 className="font-display text-lg font-bold text-[var(--text-main)]">
          Other Services
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {otherServices.map((other) => (
            <Link
              key={other.slug}
              href={`/services/${other.slug}`}
              className="editorial-card group flex items-center justify-between rounded-xl p-4"
            >
              <div>
                <p className="font-mono text-[11px] text-[var(--accent)]">
                  {other.number}
                </p>
                <p className="mt-1 font-display text-sm font-semibold text-[var(--text-main)] group-hover:text-[var(--accent)]">
                  {other.title}
                </p>
              </div>
              <ArrowRight
                className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
