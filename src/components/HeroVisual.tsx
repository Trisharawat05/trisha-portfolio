"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Cpu, Globe, Terminal } from "lucide-react";

type SystemMode = "web" | "python" | "ai";

const SYSTEM_VIEWS: Record<
  SystemMode,
  {
    tab: string;
    file: string;
    summary: string;
    codeLines: string[];
    outputs: string[];
  }
> = {
  web: {
    tab: "Web & UI",
    file: "app/page.tsx",
    summary: "Responsive React & Next.js interfaces connected to typed APIs",
    codeLines: [
      "export async function ProductView() {",
      "  const data = await getApi('/metrics');",
      "  return <ResponsiveGrid items={data} />;",
      "}",
    ],
    outputs: ["Next.js App Router", "TypeScript + Tailwind CSS", "Mobile-first UI"],
  },
  python: {
    tab: "Python & Data",
    file: "scripts/pipeline.py",
    summary: "Automated data cleaning, exploratory analysis & REST integrations",
    codeLines: [
      "def process_records(df: pd.DataFrame):",
      "    cleaned = standardize_columns(df)",
      "    return compute_anomaly_flags(cleaned)",
    ],
    outputs: ["Pandas & NumPy", "Statistical EDA", "FastAPI utilities"],
  },
  ai: {
    tab: "AI & Vision",
    file: "vision/detector.py",
    summary: "Computer vision object detection & applied ML prototypes",
    codeLines: [
      "detections = yolo_model.predict(frame)",
      "tracks = deepsort.update(detections)",
      "signal_state = controller.step(tracks)",
    ],
    outputs: ["YOLOv8 & OpenCV", "Scikit-learn models", "Dockerized services"],
  },
};

export function HeroVisual() {
  const [mode, setMode] = useState<SystemMode>("web");
  const active = SYSTEM_VIEWS[mode];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="editorial-card overflow-hidden rounded-xl shadow-sm"
    >
      {/* Window Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3">
        <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
          <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
          <span>{active.file}</span>
        </div>

        <div
          role="tablist"
          aria-label="Engineering discipline preview"
          className="flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-0.5"
        >
          {(["web", "python", "ai"] as SystemMode[]).map((key) => {
            const selected = mode === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setMode(key)}
                className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                  selected
                    ? "bg-[var(--accent)] text-white"
                    : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                {SYSTEM_VIEWS[key].tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Code Block */}
      <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 px-4 py-5 font-mono text-[11px] leading-6 sm:px-5 sm:text-[13px]">
        {active.codeLines.map((line, i) => (
          <div key={line} className="flex gap-3 sm:gap-4">
            <span className="w-4 shrink-0 select-none text-right text-[var(--text-muted)]/60">
              0{i + 1}
            </span>
            <pre className="whitespace-pre-wrap break-words text-[var(--text-main)]">{line}</pre>
          </div>
        ))}
      </div>

      {/* Architecture Flow Summary */}
      <div className="space-y-4 p-5">
        <div className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
          {mode === "web" ? (
            <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
          ) : mode === "python" ? (
            <Terminal className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
          ) : (
            <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
          )}
          <span>{active.summary}</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {active.outputs.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
            >
              <Check className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
