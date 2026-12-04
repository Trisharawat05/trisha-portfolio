"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Copy,
  FolderGit2,
  Mail,
  MessageSquare,
  Send,
} from "lucide-react";
import { SERVICES, SITE_CONFIG } from "@/data/portfolio";
import { Reveal } from "./MotionPrimitives";

export function ContactSection() {
  const [composerOpen, setComposerOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>(
    SERVICES[0].title
  );
  const [clientName, setClientName] = useState("");
  const [projectIdea, setProjectIdea] = useState("");
  const [copied, setCopied] = useState(false);

  const formattedBrief = `Hi Trisha,\n\nI'm interested in: ${selectedService}.\n${
    clientName.trim() ? `Name: ${clientName.trim()}\n` : ""
  }\nProject details:\n${
    projectIdea.trim() ||
    "[Share your goals, deliverables, references, and preferred timeline]"
  }`;

  const mailtoHref = `${SITE_CONFIG.links.email}?subject=${encodeURIComponent(
    `Freelance Inquiry: ${selectedService}`
  )}&body=${encodeURIComponent(formattedBrief)}`;

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedBrief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Ignore clipboard fallback errors
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-slate-400/8 bg-[#101528]/40 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="gradient-border-card relative overflow-hidden rounded-3xl p-8 shadow-[0_28px_80px_rgba(4,7,18,0.75)] sm:p-12 lg:p-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#8B5CF6]/20 blur-[100px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-[#3B82F6]/20 blur-[100px]"
            />

            <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-[#080B16]/80 px-3.5 py-1 font-mono text-xs uppercase tracking-[0.16em] text-sky-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                  Start a Project
                </span>

                <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-[2.85rem] lg:leading-[1.12]">
                  Have an Idea?{" "}
                  <span className="animate-gradient-text">
                    Let&apos;s Build It.
                  </span>
                </h2>

                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
                  Need a full-stack web app, Python data analysis, an
                  ATS-friendly resume, or Canva social media creatives? Tell me
                  what you&apos;re planning.
                </p>

                <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                  <a
                    href={SITE_CONFIG.links.fiverr}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_32px_rgba(139,92,246,0.38)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_40px_rgba(59,130,246,0.5)]"
                  >
                    <Briefcase className="h-4 w-4" aria-hidden="true" />
                    Order on Fiverr
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>

                  <button
                    type="button"
                    onClick={() => setComposerOpen((prev) => !prev)}
                    aria-expanded={composerOpen}
                    className={`inline-flex items-center justify-center gap-2 rounded-xl border px-6 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                      composerOpen
                        ? "border-sky-400/75 bg-[#121A30] text-sky-200 shadow-[0_0_26px_rgba(59,130,246,0.25)]"
                        : "border-slate-400/24 bg-[#080B16]/80 text-[#F8FAFC] hover:border-sky-400/55 hover:bg-[#0D1326]"
                    }`}
                  >
                    <MessageSquare className="h-4 w-4 text-sky-300" aria-hidden="true" />
                    {composerOpen ? "Hide Project Brief" : "Draft a Project Brief"}
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  <SocialLinkCard
                    label="Fiverr"
                    sublabel="Browse gigs or place an order"
                    href={SITE_CONFIG.links.fiverr}
                    icon={<Briefcase className="h-4 w-4 text-sky-300" aria-hidden="true" />}
                  />
                  <SocialLinkCard
                    label="LinkedIn"
                    sublabel="Connect professionally"
                    href={SITE_CONFIG.links.linkedin}
                    icon={
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4 text-sky-300"
                        aria-hidden="true"
                      >
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                        <rect width="4" height="12" x="2" y="9" />
                        <circle cx="4" cy="4" r="2" />
                      </svg>
                    }
                  />
                  <SocialLinkCard
                    label="GitHub"
                    sublabel="Explore code & technical repos"
                    href={SITE_CONFIG.links.github}
                    icon={<FolderGit2 className="h-4 w-4 text-violet-300" aria-hidden="true" />}
                  />
                  <SocialLinkCard
                    label="Email"
                    sublabel={SITE_CONFIG.links.emailDisplay}
                    href={SITE_CONFIG.links.email}
                    icon={<Mail className="h-4 w-4 text-violet-300" aria-hidden="true" />}
                    external={false}
                  />
                </div>
              </div>
            </div>

            <AnimatePresence>
              {composerOpen ? (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="relative z-10 overflow-hidden"
                >
                  <div className="mt-10 rounded-2xl border border-slate-400/18 bg-[#080B16]/85 p-6 sm:p-8">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                        Quick Project Brief Builder
                      </h3>
                      <p className="text-xs text-[#94A3B8] sm:text-sm">
                        Choose one of the four services below, describe your
                        goal, and copy the brief for Fiverr or send via email.
                      </p>
                    </div>

                    <div className="mt-5">
                      <span className="mb-2.5 block font-mono text-[11px] uppercase tracking-wider text-[#94A3B8]">
                        Select Service
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {SERVICES.map((srv) => {
                          const active = selectedService === srv.title;
                          return (
                            <button
                              key={srv.slug}
                              type="button"
                              onClick={() => setSelectedService(srv.title)}
                              className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-all ${
                                active
                                  ? "border border-sky-400/60 bg-gradient-to-r from-[#8B5CF6]/25 to-[#3B82F6]/25 text-[#F8FAFC]"
                                  : "border border-slate-400/15 bg-[#101528]/80 text-[#94A3B8] hover:text-[#F8FAFC]"
                              }`}
                            >
                              {srv.title}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="brief-name"
                          className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-[#94A3B8]"
                        >
                          Your Name (Optional)
                        </label>
                        <input
                          id="brief-name"
                          type="text"
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder="Alex / Brand Name"
                          className="w-full rounded-xl border border-slate-400/20 bg-[#101528]/80 px-4 py-2.5 text-sm text-[#F8FAFC] placeholder:text-slate-400 focus:border-sky-400/60 focus:outline-none"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="brief-idea"
                          className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-[#94A3B8]"
                        >
                          Project Summary &amp; Goals
                        </label>
                        <textarea
                          id="brief-idea"
                          rows={3}
                          value={projectIdea}
                          onChange={(e) => setProjectIdea(e.target.value)}
                          placeholder="Tell me what you need (e.g., web app features, dataset analysis goals, resume target role, or Canva post/carousel count)..."
                          className="w-full rounded-xl border border-slate-400/20 bg-[#101528]/80 px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-slate-400 focus:border-sky-400/60 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={handleCopyBrief}
                        className="inline-flex items-center gap-2 rounded-xl border border-sky-400/40 bg-[#121A30] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-sky-400"
                      >
                        {copied ? (
                          <>
                            <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                            Copied Brief for Fiverr
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4 text-sky-300" aria-hidden="true" />
                            Copy Brief for Fiverr
                          </>
                        )}
                      </button>

                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-4 py-2.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
                      >
                        <Send className="h-4 w-4" aria-hidden="true" />
                        Send via Email
                      </a>
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function SocialLinkCard({
  label,
  sublabel,
  href,
  icon,
  external = true,
}: {
  label: string;
  sublabel: string;
  href: string;
  icon: React.ReactNode;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="group flex items-center justify-between rounded-2xl border border-slate-400/16 bg-[#080B16]/75 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/45 hover:bg-[#0D1326]"
    >
      <div className="flex items-center gap-3.5">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-400/15 bg-[#121A30]">
          {icon}
        </span>
        <div>
          <p className="font-display text-sm font-semibold text-[#F8FAFC]">
            {label}
          </p>
          <p className="text-xs text-[#94A3B8]">{sublabel}</p>
        </div>
      </div>

      <ArrowUpRight
        className="h-4 w-4 text-[#94A3B8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-300"
        aria-hidden="true"
      />
    </a>
  );
}
