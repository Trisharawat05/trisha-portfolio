"use client";

import Link from "next/link";
import { Briefcase, FolderGit2, Mail, Sparkles } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-slate-400/12 bg-[#080B16] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <Link
              href="/#home"
              className="inline-flex items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-violet-500/35 bg-[#121A30]">
                <Sparkles className="h-4 w-4 text-sky-300" aria-hidden="true" />
              </span>
              <span className="font-display text-base font-bold tracking-wider text-[#F8FAFC]">
                TRISHA
                <span className="bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] bg-clip-text text-transparent">
                  .DEV
                </span>
              </span>
            </Link>
            <p className="mt-2.5 text-sm font-medium text-slate-300">
              {SITE_CONFIG.positioning}
            </p>
            <p className="mt-1 text-xs text-[#94A3B8]">{SITE_CONFIG.tagline}</p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={SITE_CONFIG.links.fiverr}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Fiverr"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-400/16 bg-[#121A30]/80 text-[#94A3B8] transition-all hover:border-sky-400/50 hover:text-sky-300"
            >
              <Briefcase className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={SITE_CONFIG.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-400/16 bg-[#121A30]/80 text-[#94A3B8] transition-all hover:border-sky-400/50 hover:text-sky-300"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a
              href={SITE_CONFIG.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-400/16 bg-[#121A30]/80 text-[#94A3B8] transition-all hover:border-violet-400/50 hover:text-violet-300"
            >
              <FolderGit2 className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={SITE_CONFIG.links.email}
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-400/16 bg-[#121A30]/80 text-[#94A3B8] transition-all hover:border-violet-400/50 hover:text-violet-300"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-slate-400/10 pt-6 text-xs text-[#94A3B8] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 {SITE_CONFIG.brand}. All rights reserved.</p>
          <p className="font-mono">
            Web Development &bull; Data Analysis &bull; Resumes &bull; Canva Design
          </p>
        </div>
      </div>
    </footer>
  );
}
