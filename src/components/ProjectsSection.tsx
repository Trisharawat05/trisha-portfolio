"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, ExternalLink, FolderGit2 } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";
import { ProjectPreview } from "./ProjectPreview";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/40 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Selected Work"
            title="Featured Projects & Case Studies"
            description="Verified technical builds across computer vision, AIS data analytics, AI accessibility, and interactive 3D web visualization."
          />

          <Reveal delay={0.08}>
            <a
              href="#hire"
              className="inline-flex shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2.5 text-sm font-medium text-[var(--text-main)] transition-colors hover:bg-[var(--bg-secondary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              Discuss a similar project
              <ArrowRight className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.slug} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: ProjectItem;
  index: number;
}) {
  return (
    <Reveal delay={index * 0.04}>
      <motion.article
        whileHover={{ y: -3 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="editorial-card group flex h-full flex-col overflow-hidden rounded-xl"
      >
        <ProjectPreview
          type={project.visualType}
          title={project.title}
          previewImage={project.previewImage}
          previewImageAlt={project.previewImageAlt}
          previewImageLabel={project.previewImageLabel}
        />

        <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent)]">
                {project.category}
              </span>
              <span className="font-mono text-xs text-[var(--text-muted)]">
                {project.number}
              </span>
            </div>

            <h3 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-[var(--text-main)]">
              <Link
                href={`/projects/${project.slug}`}
                className="transition-colors hover:text-[var(--accent)] focus-visible:outline-none focus-visible:underline"
              >
                {project.title}
              </Link>
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-[15px]">
              {project.shortDescription}
            </p>

            {/* Problem, Personal Contribution & Solution */}
            <div className="mt-5 space-y-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 p-4 text-xs leading-relaxed sm:text-[13px]">
              <p className="text-[var(--text-secondary)]">
                <span className="font-mono font-semibold uppercase tracking-wider text-[var(--text-main)]">
                  Problem:{" "}
                </span>
                {project.problem}
              </p>
              <p className="text-[var(--text-secondary)]">
                <span className="font-mono font-semibold uppercase tracking-wider text-[var(--text-main)]">
                  What I Built:{" "}
                </span>
                {project.personalContribution}
              </p>
            </div>

            {/* Key Capabilities */}
            <ul className="mt-5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs text-[var(--text-secondary)]"
                >
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Technologies */}
            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Card Footer Actions */}
          <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-5">
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:text-sm"
            >
              Case Study
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2 text-xs font-medium text-[var(--text-main)] transition-colors hover:bg-[var(--bg-secondary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:text-sm"
              >
                <FolderGit2 className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
                Source Code
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
              </a>
            ) : null}

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2 text-xs font-medium text-[var(--text-main)] transition-colors hover:bg-[var(--bg-secondary)] sm:text-sm"
              >
                Live Demo
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
      </motion.article>
    </Reveal>
  );
}
