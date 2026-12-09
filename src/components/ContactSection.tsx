"use client";

import { ArrowUpRight, Briefcase, FolderGit2, Globe, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { Reveal } from "./MotionPrimitives";

export function ContactSection() {
  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="editorial-card rounded-xl p-7 sm:p-10 lg:p-12">
            <div className="max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
                Contact
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-main)] sm:text-4xl">
                Let&apos;s turn your next idea into something real.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                Reach out directly via email or connect across GitHub, LinkedIn,
                and Fiverr for project inquiries and collaborations.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              <ContactLink
                label="Email"
                value={SITE_CONFIG.links.emailDisplay}
                href={SITE_CONFIG.links.email}
                icon={<Mail className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />}
                external={false}
              />
              <ContactLink
                label="GitHub"
                value="github.com/Trisharawat05"
                href={SITE_CONFIG.links.github}
                icon={<FolderGit2 className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />}
              />
              <ContactLink
                label="LinkedIn"
                value="linkedin.com/in/trisha-rawat"
                href={SITE_CONFIG.links.linkedin}
                icon={
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 text-[var(--accent)]"
                    aria-hidden="true"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                }
              />
              <ContactLink
                label="Portfolio"
                value="trisha-portfolio-nu.vercel.app"
                href={SITE_CONFIG.portfolioUrl}
                icon={<Globe className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />}
              />
              <div className="sm:col-span-2 lg:col-span-2">
                <ContactLink
                  label="Fiverr Profile"
                  value="fiverr.com/trisharawat118"
                  href={SITE_CONFIG.links.fiverr}
                  icon={<Briefcase className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />}
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ContactLink({
  label,
  value,
  href,
  icon,
  external = true,
}: {
  label: string;
  value: string;
  href: string;
  icon: React.ReactNode;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="group flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 transition-colors hover:border-[var(--border-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
    >
      <div className="flex min-w-0 items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)]">
          {icon}
        </span>
        <div className="min-w-0">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            {label}
          </p>
          <p className="break-all text-xs font-medium text-[var(--text-main)] sm:text-sm">
            {value}
          </p>
        </div>
      </div>

      <ArrowUpRight
        className="ml-2 h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
        aria-hidden="true"
      />
    </a>
  );
}
