"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ExternalLink, FolderGit2 } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { ProjectPreview } from "./ProjectPreview";

export function ProjectDetailView({ project }: { project: ProjectItem }) {
  const otherProjects = PROJECTS.filter((p) => p.slug !== project.slug);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2 text-sm font-medium text-[var(--text-main)] transition-colors hover:border-[var(--border-strong)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Projects
        </Link>

        <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
          Project {project.number} &middot; {project.category}
        </span>
      </div>

      {/* Header */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="editorial-card mt-8 overflow-hidden rounded-xl"
      >
        <ProjectPreview
          type={project.visualType}
          title={project.title}
          className="h-56 sm:h-64"
        />

        <div className="p-6 sm:p-10">
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent)]">
            {project.category}
          </span>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-main)] sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
            {project.shortDescription}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-6">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                View Source Code
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-5 py-2.5 text-sm font-semibold text-[var(--text-main)]"
              >
                Live Demo
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}

            <Link
              href="/#hire"
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-2.5 text-sm font-medium text-[var(--text-main)] transition-colors hover:bg-[var(--bg-secondary)]"
            >
              Build Something Similar
              <ArrowRight className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </motion.section>

      {/* Problem & Solution */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="editorial-card rounded-xl p-6 sm:p-8">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
            The Problem
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {project.problem}
          </p>
        </div>

        <div className="editorial-card rounded-xl p-6 sm:p-8">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
            The Solution
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {project.solution}
          </p>
        </div>
      </div>

      {/* Key Features / Highlights */}
      <section className="editorial-card mt-8 rounded-xl p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold text-[var(--text-main)]">
          Key Features &amp; Capabilities
        </h2>
        <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {project.highlights.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5 text-sm text-[var(--text-secondary)]"
            >
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                aria-hidden="true"
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Verified Architecture Asset when available */}
      {project.architectureImage ? (
        <section className="editorial-card mt-8 overflow-hidden rounded-xl p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-[var(--text-main)]">
            System Architecture Diagram
          </h2>
          <p className="mt-1.5 text-sm text-[var(--text-muted)]">
            Architecture asset directly from the verified project repository.
          </p>
          <div className="mt-5 overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-white p-3">
            <Image
              src={project.architectureImage}
              alt={project.architectureImageAlt ?? `${project.title} architecture diagram`}
              width={1200}
              height={600}
              className="h-auto w-full object-contain"
            />
          </div>
        </section>
      ) : null}

      {/* Other Projects */}
      <section className="mt-12 border-t border-[var(--border-subtle)] pt-10">
        <h2 className="font-display text-lg font-bold text-[var(--text-main)]">
          More Projects
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {otherProjects.map((other) => (
            <Link
              key={other.slug}
              href={`/projects/${other.slug}`}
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
