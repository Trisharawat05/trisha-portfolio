"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import gsap from "gsap";
import {
  BarChart3,
  CheckCircle2,
  Code2,
  FileText,
  Palette,
  Sparkles,
} from "lucide-react";

type StudioTab = "web" | "data" | "creative";

const STUDIO_TABS: Record<
  StudioTab,
  {
    label: string;
    filename: string;
    lines: { num: string; tokens: { text: string; color: string }[] }[];
  }
> = {
  web: {
    label: "Web Dev",
    filename: "studio/fullstack.tsx",
    lines: [
      {
        num: "01",
        tokens: [
          { text: "export const ", color: "text-violet-400" },
          { text: "webStack ", color: "text-sky-300" },
          { text: "= {", color: "text-slate-200" },
        ],
      },
      {
        num: "02",
        tokens: [
          { text: "  frontend: ", color: "text-slate-300" },
          { text: "['React.js', 'Next.js']", color: "text-emerald-300" },
          { text: ",", color: "text-slate-400" },
        ],
      },
      {
        num: "03",
        tokens: [
          { text: "  backend: ", color: "text-slate-300" },
          { text: "['Node.js', 'REST APIs']", color: "text-emerald-300" },
          { text: ",", color: "text-slate-400" },
        ],
      },
      {
        num: "04",
        tokens: [
          { text: "  database: ", color: "text-slate-300" },
          { text: "'Integrated & Responsive'", color: "text-amber-300" },
        ],
      },
      {
        num: "05",
        tokens: [{ text: "};", color: "text-slate-200" }],
      },
    ],
  },
  data: {
    label: "Data Analysis",
    filename: "analysis/eda_insights.py",
    lines: [
      {
        num: "01",
        tokens: [
          { text: "import", color: "text-violet-400" },
          { text: " pandas as pd, numpy as np", color: "text-slate-200" },
        ],
      },
      {
        num: "02",
        tokens: [
          { text: "import", color: "text-violet-400" },
          { text: " matplotlib.pyplot as plt", color: "text-sky-300" },
        ],
      },
      {
        num: "03",
        tokens: [
          { text: "df = clean_data(", color: "text-slate-200" },
          { text: '"dataset.csv"', color: "text-emerald-300" },
          { text: ")", color: "text-slate-200" },
        ],
      },
      {
        num: "04",
        tokens: [
          { text: "stats = run_eda_and_stats(df)", color: "text-slate-200" },
        ],
      },
      {
        num: "05",
        tokens: [
          { text: "plot_insights(stats, ", color: "text-sky-300" },
          { text: "clear=True", color: "text-amber-300" },
          { text: ")", color: "text-sky-300" },
        ],
      },
    ],
  },
  creative: {
    label: "Resume & Canva",
    filename: "studio/brand_career.json",
    lines: [
      {
        num: "01",
        tokens: [{ text: "{", color: "text-slate-200" }],
      },
      {
        num: "02",
        tokens: [
          { text: '  "resumeWriting": ', color: "text-sky-300" },
          { text: '["ATS Resume", "CV Format", "LinkedIn"]', color: "text-emerald-300" },
          { text: ",", color: "text-slate-400" },
        ],
      },
      {
        num: "03",
        tokens: [
          { text: '  "canvaDesign": ', color: "text-sky-300" },
          { text: '["IG Posts", "Carousels", "Templates"]', color: "text-emerald-300" },
          { text: ",", color: "text-slate-400" },
        ],
      },
      {
        num: "04",
        tokens: [
          { text: '  "creatives": ', color: "text-sky-300" },
          { text: '"Promotional & On-Brand"', color: "text-amber-300" },
        ],
      },
      {
        num: "05",
        tokens: [{ text: "}", color: "text-slate-200" }],
      },
    ],
  },
};

export function HeroWorkspace() {
  const [activeTab, setActiveTab] = useState<StudioTab>("web");
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 180,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 180,
    damping: 24,
  });

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(".hero-float-slow", {
        y: 6,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.45,
      });

      gsap.to(".hero-float-badge", {
        y: 6,
        x: 3,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.35,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const currentTab = STUDIO_TABS[activeTab];

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto w-full max-w-[560px] py-6 sm:py-10 [perspective:1200px]"
    >
      <div
        aria-hidden="true"
        className="absolute -left-6 top-6 h-56 w-56 rounded-full bg-[#8B5CF6]/28 blur-[95px]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-6 bottom-6 h-56 w-56 rounded-full bg-[#3B82F6]/26 blur-[95px]"
      />

      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        {/* Top Floating Pills */}
        <div className="hero-float-badge mb-4 flex flex-wrap items-center justify-end gap-2 pr-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/35 bg-[#121A30]/90 px-3 py-1 font-mono text-xs text-violet-200 shadow-[0_8px_24px_rgba(139,92,246,0.22)] backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
            TRISHA.DEV Studio
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/35 bg-[#121A30]/90 px-3 py-1 font-mono text-xs text-sky-200 shadow-[0_8px_24px_rgba(59,130,246,0.2)] backdrop-blur-md">
            4 Focused Services
          </span>
        </div>

        {/* Interactive Code & Capabilities Window */}
        <div className="gradient-border-card overflow-hidden rounded-2xl shadow-[0_28px_70px_rgba(4,7,18,0.8)]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-400/12 bg-[#0D1326]/90 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              <span className="ml-2 font-mono text-[11px] text-[#94A3B8]">
                {currentTab.filename}
              </span>
            </div>

            <div className="flex items-center gap-1 rounded-lg border border-slate-400/15 bg-[#080B16]/75 p-0.5">
              {(["web", "data", "creative"] as StudioTab[]).map((tabKey) => (
                <button
                  key={tabKey}
                  type="button"
                  onClick={() => setActiveTab(tabKey)}
                  className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                    activeTab === tabKey
                      ? "bg-gradient-to-r from-[#8B5CF6]/35 to-[#3B82F6]/30 text-[#F8FAFC]"
                      : "text-[#94A3B8] hover:text-[#F8FAFC]"
                  }`}
                >
                  {STUDIO_TABS[tabKey].label}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto px-4 pt-5 pb-12 font-mono text-xs leading-6 sm:text-[13px]">
            {currentTab.lines.map((line) => (
              <div key={line.num} className="flex items-start gap-4">
                <span className="w-5 shrink-0 select-none text-right text-slate-600">
                  {line.num}
                </span>
                <pre className="whitespace-pre font-mono">
                  {line.tokens.map((tok, i) => (
                    <span key={i} className={tok.color}>
                      {tok.text}
                    </span>
                  ))}
                </pre>
              </div>
            ))}
          </div>
        </div>

        {/* Floating 4-Service Checklist Window */}
        <div className="hero-float-slow gradient-border-card relative -mt-2 ml-auto mr-2 w-[92%] overflow-hidden rounded-2xl shadow-[0_24px_60px_rgba(4,7,18,0.85)] sm:w-[84%]">
          <div className="flex items-center justify-between border-b border-slate-400/12 bg-[#0B1021]/95 px-4 py-2.5">
            <span className="font-mono text-[11px] text-sky-300">
              confirmed-services
            </span>
            <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
              FIVERR READY
            </span>
          </div>

          <div className="space-y-1.5 bg-[#080B16]/85 px-4 py-3.5 font-mono text-[11.5px] sm:text-xs">
            <div className="flex items-center gap-2 text-sky-300">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Full Stack Web &amp; Python Data Analysis</span>
            </div>
            <div className="flex items-center gap-2 text-purple-300">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Resume &amp; CV Writing + LinkedIn Polish</span>
            </div>
            <div className="flex items-center gap-2 text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Social Media &amp; Canva Design</span>
            </div>
          </div>
        </div>

        {/* Bottom Floating 4-Service Chips */}
        <div className="hero-float-badge mt-4 flex flex-wrap items-center gap-2 pl-2">
          <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-400/15 bg-[#101528]/90 px-3 py-1.5 font-mono text-[11px] text-[#F8FAFC] shadow-lg backdrop-blur-md">
            <Code2 className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
            Web Dev
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-400/15 bg-[#101528]/90 px-3 py-1.5 font-mono text-[11px] text-[#F8FAFC] shadow-lg backdrop-blur-md">
            <BarChart3 className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
            Data Analysis
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-400/15 bg-[#101528]/90 px-3 py-1.5 font-mono text-[11px] text-[#F8FAFC] shadow-lg backdrop-blur-md">
            <FileText className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            Resume &amp; CV
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-400/15 bg-[#101528]/90 px-3 py-1.5 font-mono text-[11px] text-[#F8FAFC] shadow-lg backdrop-blur-md">
            <Palette className="h-3.5 w-3.5 text-purple-400" aria-hidden="true" />
            Canva Design
          </span>
        </div>
      </motion.div>
    </div>
  );
}
