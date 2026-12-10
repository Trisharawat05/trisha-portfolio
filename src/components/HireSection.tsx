"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  FolderGit2,
  Globe,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import {
  BUDGET_OPTIONS,
  INQUIRY_PROJECT_TYPES,
  SERVICES,
  SITE_CONFIG,
  TIMELINE_OPTIONS,
} from "@/data/portfolio";
import { HIRE_SERVICE_EVENT } from "@/lib/hireNavigation";
import { Reveal } from "./MotionPrimitives";

export function HireSection() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [projectType, setProjectType] = useState<string>(INQUIRY_PROJECT_TYPES[0]);
  const [budget, setBudget] = useState<string>(BUDGET_OPTIONS[1]);
  const [timeline, setTimeline] = useState<string>(TIMELINE_OPTIONS[1]);
  const [description, setDescription] = useState("");
  // Honeypot spam guard (must remain empty for human submissions)
  const [honeypot, setHoneypot] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get("service");
    if (serviceParam) {
      const matched = SERVICES.find((s) => s.id === serviceParam);
      if (matched) {
        queueMicrotask(() => setProjectType(matched.inquiryType));
      }
    }

    const onServiceSelect = (event: Event) => {
      const custom = event as CustomEvent<string>;
      if (custom.detail) {
        setProjectType(custom.detail);
      }
    };

    window.addEventListener(HIRE_SERVICE_EVENT, onServiceSelect);
    return () => window.removeEventListener(HIRE_SERVICE_EVENT, onServiceSelect);
  }, []);

  const buildInquiryBody = () =>
    [
      `Full Name: ${fullName.trim()}`,
      `Email Address: ${email.trim()}`,
      companyName.trim() ? `Company Name: ${companyName.trim()}` : null,
      `Project Type: ${projectType}`,
      `Estimated Budget: ${budget}`,
      `Expected Timeline: ${timeline}`,
      "",
      "Project Description:",
      description.trim(),
    ]
      .filter((line): line is string => line !== null)
      .join("\n");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    // Silent reject if honeypot trap is filled by an automated bot
    if (honeypot.trim().length > 0) {
      return;
    }

    if (!fullName.trim()) {
      setErrorMsg("Please enter your full name.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email.trim())) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    if (description.trim().length < 15) {
      setErrorMsg(
        "Please provide a short project description (at least 15 characters) so I can understand your goals."
      );
      return;
    }

    setIsSubmitting(true);

    const subject = `Project Inquiry: ${projectType} (${fullName.trim()})`;
    const body = buildInquiryBody();
    const mailtoUrl = `${SITE_CONFIG.links.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.setTimeout(() => {
      setPreparedMailto(mailtoUrl);
      setIsSubmitting(false);

      const mailLink = document.createElement("a");
      mailLink.href = mailtoUrl;
      mailLink.click();
    }, 220);
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildInquiryBody());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard blocked
    }
  };

  const focusForm = () => {
    const el = document.getElementById("inquiry-name") as HTMLInputElement | null;
    el?.focus();
  };

  return (
    <section
      id="hire"
      className="relative border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/40 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Direct Hiring Experience */}
          <div className="lg:col-span-5">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                Direct Client Inquiries
              </span>

              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[var(--text-main)] sm:text-4xl lg:leading-[1.15]">
                Have a Project in Mind? Let&apos;s Build Something Great.
              </h2>

              <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)]">
                Looking for a developer to build your website, automate
                workflows, or develop intelligent applications? Let&apos;s
                discuss your project.
              </p>

              {/* Three Clear Direct Options */}
              <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                <button
                  type="button"
                  onClick={focusForm}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  Start a Project
                </button>

                <a
                  href={SITE_CONFIG.links.email}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2.5 text-sm font-medium text-[var(--text-main)] transition-colors hover:bg-[var(--bg-secondary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  <Mail className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  Email Me Directly
                </a>

                <a
                  href={SITE_CONFIG.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2.5 text-sm font-medium text-[var(--text-main)] transition-colors hover:bg-[var(--bg-secondary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  <FolderGit2 className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
                  View My GitHub
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
                </a>
              </div>

              {/* Availability & International Collaboration Details */}
              <div className="mt-8 space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 text-sm">
                <div className="flex items-start gap-3">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                  <div>
                    <p className="font-semibold text-[var(--text-main)]">
                      {SITE_CONFIG.availability}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                      Flexible scope-based pricing for Indian and international clients.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-[var(--border-subtle)] pt-3">
                  <Globe
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[var(--text-main)]">
                      Remote International Collaboration
                    </p>
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-[var(--text-muted)]">
                      <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                      India &middot; Open to global startups, founders, and businesses
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Functional Project Inquiry Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.06}>
              <form
                onSubmit={handleSubmit}
                noValidate
                className="editorial-card rounded-xl p-6 sm:p-8"
              >
                <div className="border-b border-[var(--border-subtle)] pb-4">
                  <h3 className="font-display text-xl font-bold text-[var(--text-main)]">
                    Project Inquiry Form
                  </h3>
                  <p className="mt-1 text-xs text-[var(--text-muted)] sm:text-sm">
                    Share your scope below to prepare a structured email brief
                    directly to{" "}
                    <span className="font-mono text-[var(--text-secondary)]">
                      {SITE_CONFIG.links.emailDisplay}
                    </span>
                    .
                  </p>
                </div>

                {/* Honeypot anti-spam field */}
                <div aria-hidden="true" className="hidden">
                  <label htmlFor="inquiry-website-hp">Leave this empty</label>
                  <input
                    id="inquiry-website-hp"
                    name="website_url"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
                    >
                      Full Name <span className="text-[var(--accent)]">*</span>
                    </label>
                    <input
                      id="inquiry-name"
                      name="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Jane Doe"
                      className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-sm text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
                    >
                      Email Address <span className="text-[var(--accent)]">*</span>
                    </label>
                    <input
                      id="inquiry-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-sm text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-company"
                      className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
                    >
                      Company Name (optional)
                    </label>
                    <input
                      id="inquiry-company"
                      name="companyName"
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Startup / Business"
                      className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-sm text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-type"
                      className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
                    >
                      Project Type
                    </label>
                    <select
                      id="inquiry-type"
                      name="projectType"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-sm text-[var(--text-main)] focus:border-[var(--accent)] focus:outline-none"
                    >
                      {INQUIRY_PROJECT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-budget"
                      className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
                    >
                      Estimated Budget
                    </label>
                    <select
                      id="inquiry-budget"
                      name="budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-sm text-[var(--text-main)] focus:border-[var(--accent)] focus:outline-none"
                    >
                      {BUDGET_OPTIONS.map((range) => (
                        <option key={range} value={range}>
                          {range}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-timeline"
                      className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
                    >
                      Expected Timeline
                    </label>
                    <select
                      id="inquiry-timeline"
                      name="timeline"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-sm text-[var(--text-main)] focus:border-[var(--accent)] focus:outline-none"
                    >
                      {TIMELINE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="inquiry-description"
                      className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
                    >
                      Project Description <span className="text-[var(--accent)]">*</span>
                    </label>
                    <textarea
                      id="inquiry-description"
                      name="description"
                      rows={4}
                      required
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Describe what you want to build, key features, dataset/automation needs, or reference links..."
                      className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-sm text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>
                </div>

                {errorMsg ? (
                  <p
                    role="alert"
                    className="mt-4 rounded-lg border border-rose-500/35 bg-rose-500/10 px-3.5 py-2.5 text-xs font-medium text-rose-400"
                  >
                    {errorMsg}
                  </p>
                ) : null}

                {preparedMailto ? (
                  <div
                    role="status"
                    className="mt-4 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4 text-xs leading-relaxed text-[var(--text-secondary)]"
                  >
                    <p className="font-semibold text-[var(--text-main)]">
                      Email draft prepared for {SITE_CONFIG.links.emailDisplay}
                    </p>
                    <p className="mt-1 text-[var(--text-muted)]">
                      Your default email app should open with your formatted
                      inquiry. Please send the email there—or click below to
                      re-open or copy your brief.
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <a
                        href={preparedMailto}
                        className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent)] px-3 py-1.5 font-semibold text-white"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        Open Email Draft
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyBrief}
                        className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-card)] px-3 py-1.5 font-medium text-[var(--text-main)]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                            Copied Brief
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            Copy Brief
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ) : null}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-card)]"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        Preparing Email Draft...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        Send Inquiry via Email
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-main)]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                        Copied Brief
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy Brief
                      </>
                    )}
                  </button>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
