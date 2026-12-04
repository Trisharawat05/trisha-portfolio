"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Sparkles, X } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/data/portfolio";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("/#home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) {
      return;
    }

    const sectionIds = NAV_LINKS.map((item) => item.href.replace("/#", ""));
    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      if (window.scrollY < 80) {
        setActiveSection("/#home");
        return;
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60;
      if (nearBottom) {
        setActiveSection("/#contact");
        return;
      }

      let current = `/#${sectionIds[0]}`;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 160) {
          current = `/#${id}`;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isHome]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const effectiveActiveSection = isHome ? activeSection : "/#services";

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-400/12 bg-[#080B16]/85 backdrop-blur-xl shadow-[0_12px_40px_rgba(8,11,22,0.58)]"
          : "border-b border-transparent bg-[#080B16]/45 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="/#home"
          className="group inline-flex items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          aria-label="TRISHA.DEV Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-500/35 bg-gradient-to-br from-[#8B5CF6]/25 to-[#3B82F6]/20 shadow-[0_0_20px_rgba(139,92,246,0.22)] transition-transform duration-300 group-hover:scale-105">
            <Sparkles className="h-4 w-4 text-sky-300" aria-hidden="true" />
          </span>
          <div className="flex flex-col">
            <span className="font-display text-lg font-bold leading-none tracking-wider text-[#F8FAFC]">
              TRISHA
              <span className="bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] bg-clip-text text-transparent">
                .DEV
              </span>
            </span>
            <span className="mt-0.5 hidden font-mono text-[9px] uppercase tracking-[0.16em] text-[#94A3B8] sm:block">
              Creative &amp; Tech Studio
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = effectiveActiveSection === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-[#F8FAFC]"
                    : "text-[#94A3B8] hover:text-[#F8FAFC]"
                }`}
              >
                {link.label}
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6]"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Highlighted CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/#contact"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] p-[1px] shadow-[0_0_24px_rgba(139,92,246,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_32px_rgba(59,130,246,0.45)]"
          >
            <span className="inline-flex items-center gap-1.5 rounded-[11px] bg-[#101528]/90 px-4 py-2 text-sm font-semibold text-[#F8FAFC] transition-colors hover:bg-transparent">
              Hire Me
              <ArrowUpRight className="h-4 w-4 text-sky-300" aria-hidden="true" />
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-400/20 bg-[#121A30]/80 text-[#F8FAFC] transition-colors hover:border-sky-400/50 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-t border-slate-400/12 bg-[#101528]/95 backdrop-blur-xl md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
              {NAV_LINKS.map((link) => {
                const isActive = effectiveActiveSection === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "border border-violet-500/30 bg-[#121A30] text-[#F8FAFC]"
                        : "text-[#94A3B8] hover:bg-[#121A30]/60 hover:text-[#F8FAFC]"
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive ? (
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                    ) : null}
                  </Link>
                );
              })}

              <div className="mt-3 flex flex-col gap-2 border-t border-slate-400/12 pt-3">
                <Link
                  href="/#contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(139,92,246,0.3)]"
                >
                  Hire Me
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={SITE_CONFIG.links.fiverr}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-400/20 bg-[#121A30] px-4 py-2.5 text-sm font-medium text-[#F8FAFC]"
                >
                  Visit Fiverr Profile
                  <ArrowUpRight className="h-4 w-4 text-sky-300" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
