"use client";

import { useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  FolderGit2,
  Info,
  Layers,
  Sparkles,
} from "lucide-react";
import {
  CREATIVE_GALLERY_ITEMS,
  PORTFOLIO_FILTERS,
  SITE_CONFIG,
  TECHNICAL_PROJECTS,
  type PortfolioFilterId,
  type ProjectItem,
} from "@/data/portfolio";
import {
  PORTFOLIO_FILTER_EVENT,
  selectPortfolioFilterAndScroll,
} from "@/lib/galleryNavigation";
import { Reveal, SectionHeading } from "./MotionPrimitives";
import { ProjectPreview } from "./ProjectPreview";
import { SampleSlotCard } from "./SampleSlotCard";

const VALID_FILTERS = new Set<PortfolioFilterId>(
  PORTFOLIO_FILTERS.map((f) => f.id)
);

function subscribeFilterStore(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener(PORTFOLIO_FILTER_EVENT, callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener(PORTFOLIO_FILTER_EVENT, callback);
  };
}

function getFilterSnapshot(): PortfolioFilterId {
  const param = new URLSearchParams(window.location.search).get(
    "filter"
  ) as PortfolioFilterId | null;
  if (param && VALID_FILTERS.has(param)) {
    return param;
  }
  return "all";
}

function getServerFilterSnapshot(): PortfolioFilterId {
  return "all";
}

export function ProjectsSection() {
  const activeFilter = useSyncExternalStore(
    subscribeFilterStore,
    getFilterSnapshot,
    getServerFilterSnapshot
  );
  const [pendingNoticeId, setPendingNoticeId] = useState<string | null>(null);

  const filteredTechnicalProjects =
    activeFilter === "all"
      ? TECHNICAL_PROJECTS
      : TECHNICAL_PROJECTS.filter((p) => p.filterId === activeFilter);

  const filteredCreativeItems =
    activeFilter === "all"
      ? CREATIVE_GALLERY_ITEMS
      : CREATIVE_GALLERY_ITEMS.filter((c) => c.filterId === activeFilter);

  return (
    <section
      id="projects"
      className="relative border-t border-slate-400/8 bg-[#101528]/35 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading & CTA */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Portfolio Showcase"
            title="Projects & Creative Gallery"
            description="Filter across technical engineering builds and dedicated creative & resume galleries—only authentic projects and honest sample slots."
          />

          <Reveal delay={0.1}>
            <a
              href="#contact"
              className="inline-flex shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-xl border border-slate-400/22 bg-[#121A30]/90 px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-all hover:border-sky-400/55 hover:text-sky-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              Start a project together
              <ArrowUpRight className="h-4 w-4 text-sky-300" aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        {/* Filterable Portfolio Bar */}
        <div
          role="tablist"
          aria-label="Filter portfolio work"
          className="mt-10 flex flex-wrap gap-2.5"
        >
          {PORTFOLIO_FILTERS.map((filter) => {
            const isActive = filter.id === activeFilter;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => selectPortfolioFilterAndScroll(filter.id)}
                className={`rounded-xl px-4 py-2.5 text-xs font-medium transition-all sm:text-sm ${
                  isActive
                    ? "bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] text-white shadow-[0_0_24px_rgba(139,92,246,0.32)]"
                    : "border border-slate-400/18 bg-[#080B16]/80 text-[#94A3B8] hover:border-blue-400/45 hover:text-[#F8FAFC]"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Technical Projects Subsection */}
        {filteredTechnicalProjects.length > 0 ? (
          <div className="mt-12">
            <div className="mb-6 flex items-center gap-2.5">
              <Layers className="h-4 w-4 text-sky-300" aria-hidden="true" />
              <h3 className="font-display text-xl font-bold text-[#F8FAFC] sm:text-2xl">
                Technical &amp; AI Projects
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              {filteredTechnicalProjects.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={idx}
                  showPendingNotice={pendingNoticeId === project.id}
                  onTogglePendingNotice={() =>
                    setPendingNoticeId((prev) =>
                      prev === project.id ? null : project.id
                    )
                  }
                />
              ))}
            </div>
          </div>
        ) : null}

        {/* Separate Creative & Resume Portfolio Gallery */}
        {filteredCreativeItems.length > 0 ? (
          <div
            id="creative-gallery"
            className={`${
              filteredTechnicalProjects.length > 0
                ? "mt-16 border-t border-slate-400/12 pt-14"
                : "mt-12"
            }`}
          >
            <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <div className="flex items-center gap-2.5">
                  <Sparkles
                    className="h-4 w-4 text-purple-400"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-xl font-bold text-[#F8FAFC] sm:text-2xl">
                    Creative &amp; Career Sample Gallery
                  </h3>
                </div>
                <p className="mt-1.5 text-sm text-[#94A3B8]">
                  Dedicated gallery for Social Media Designs, Instagram
                  Carousels, and ATS Resume Samples.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              {filteredCreativeItems.map((item) => (
                <SampleSlotCard key={item.id} item={item} headingLevel="h4" />
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  showPendingNotice: boolean;
  onTogglePendingNotice: () => void;
}

function ProjectCard({
  project,
  index,
  showPendingNotice,
  onTogglePendingNotice,
}: ProjectCardProps) {
  return (
    <Reveal delay={index * 0.06}>
      <motion.article
        layout
        whileHover={{ y: -5 }}
        transition={{ duration: 0.24, ease: "easeOut" }}
        className="group gradient-border-card flex h-full flex-col overflow-hidden rounded-2xl shadow-[0_18px_50px_rgba(4,7,18,0.55)] transition-shadow duration-300 hover:shadow-[0_24px_60px_rgba(139,92,246,0.18)]"
      >
        <ProjectPreview
          type={project.visualType}
          title={project.title}
          screenshotUrl={project.screenshotUrl}
        />

        <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-sky-300">
                {project.category}
              </span>
              <span className="font-mono text-xs text-[#94A3B8]">
                0{index + 1}
              </span>
            </div>

            <h4 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-[#F8FAFC] transition-colors group-hover:text-white">
              {project.title}
            </h4>

            <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-[15px]">
              {project.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-slate-400/15 bg-[#080B16]/75 px-3 py-1 font-mono text-xs text-slate-200 transition-colors group-hover:border-violet-400/35"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-7 border-t border-slate-400/12 pt-5">
            <div className="flex flex-wrap items-center gap-3">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-400/22 bg-[#080B16]/85 px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-all hover:border-violet-400/60 hover:bg-[#101528]"
                >
                  <FolderGit2 className="h-4 w-4 text-violet-400" aria-hidden="true" />
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onTogglePendingNotice}
                  aria-expanded={showPendingNotice}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-400/22 bg-[#080B16]/85 px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-all hover:border-violet-400/60 hover:bg-[#101528]"
                >
                  <FolderGit2 className="h-4 w-4 text-violet-400" aria-hidden="true" />
                  GitHub
                </button>
              )}

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-4 py-2.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
                >
                  Live Demo
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </div>

            {showPendingNotice && !project.githubUrl ? (
              <div className="mt-3 flex items-start gap-2 rounded-xl border border-sky-400/25 bg-[#080B16]/90 px-3.5 py-2.5 text-xs text-[#94A3B8]">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-300" aria-hidden="true" />
                <span>
                  Direct repo link pending. Browse{" "}
                  <a
                    href={SITE_CONFIG.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-sky-300 underline underline-offset-2 hover:text-sky-200"
                  >
                    my GitHub profile
                  </a>{" "}
                  or{" "}
                  <a
                    href="#contact"
                    className="font-medium text-sky-300 underline underline-offset-2 hover:text-sky-200"
                  >
                    request a walkthrough
                  </a>
                  .
                </span>
              </div>
            ) : null}
          </div>
        </div>
      </motion.article>
    </Reveal>
  );
}
