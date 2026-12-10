"use client";

import Image from "next/image";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectPreviewProps {
  type: ProjectItem["visualType"];
  title: string;
  previewImage?: string;
  previewImageAlt?: string;
  previewImageLabel?: string;
  className?: string;
}

/**
 * Renders verified repository assets when available, or polished CSS-styled technical illustrations.
 */
export function ProjectPreview({
  type,
  title,
  previewImage,
  previewImageAlt,
  previewImageLabel,
  className = "h-56 sm:h-60",
}: ProjectPreviewProps) {
  if (previewImage) {
    return (
      <div
        className={`relative w-full overflow-hidden border-b border-[var(--border-subtle)] bg-white p-3 sm:p-4 ${className}`}
      >
        <div className="relative h-full w-full">
          <Image
            src={previewImage}
            alt={previewImageAlt ?? `${title} verified project visual`}
            fill
            sizes="(max-width: 1024px) 100vw, 560px"
            className="object-contain"
          />
        </div>
        {previewImageLabel ? (
          <span className="absolute right-3 top-3 rounded-md border border-zinc-200 bg-zinc-50/95 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-700 shadow-xs">
            {previewImageLabel}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`Technical illustration for ${title}`}
      className={`relative w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[#0B0D14] ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {type === "sightmate" ? <SightMateIllustration /> : null}
      {type === "herbal" ? <HerbalGardenIllustration /> : null}
      {type === "traffic" ? <SightMateIllustration /> : null}
      {type === "vessel" ? <SightMateIllustration /> : null}
    </div>
  );
}

function SightMateIllustration() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center p-5"
    >
      <div className="grid w-full max-w-md grid-cols-12 items-center gap-4 rounded-xl border border-white/10 bg-[#121520]/95 p-4 shadow-lg">
        {/* Camera Detection Reticle */}
        <div className="col-span-7 relative rounded-lg border border-blue-500/35 bg-[#090B10] p-3">
          <div className="flex items-center justify-between font-mono text-[10px] text-blue-400">
            <span>YOLO + OpenCV</span>
            <span>OCR READY</span>
          </div>
          <div className="mt-3 flex h-20 items-center justify-center rounded border border-dashed border-blue-400/40 bg-blue-500/5">
            <div className="rounded border border-blue-400/70 bg-blue-500/15 px-2.5 py-1 font-mono text-[10px] text-blue-200">
              object_detected
            </div>
          </div>
        </div>

        {/* Voice & TTS Feedback */}
        <div className="col-span-5 flex flex-col justify-between gap-2.5">
          <div className="rounded-lg border border-white/10 bg-[#090B10] p-2.5">
            <p className="font-mono text-[9px] uppercase tracking-wider text-zinc-400">
              Voice Input
            </p>
            <p className="mt-1 font-mono text-[11px] text-zinc-100">
              &ldquo;identify / read&rdquo;
            </p>
          </div>
          <div className="rounded-lg border border-blue-500/30 bg-blue-500/10 p-2.5">
            <p className="font-mono text-[9px] uppercase tracking-wider text-blue-300">
              Audio Output
            </p>
            <div className="mt-1.5 flex items-end gap-1 h-5">
              <span className="w-1.5 h-2 rounded-full bg-blue-400/60" />
              <span className="w-1.5 h-4 rounded-full bg-blue-400" />
              <span className="w-1.5 h-5 rounded-full bg-blue-300" />
              <span className="w-1.5 h-3 rounded-full bg-blue-400" />
              <span className="w-1.5 h-2 rounded-full bg-blue-400/60" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HerbalGardenIllustration() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center p-5"
    >
      <div className="grid w-full max-w-md grid-cols-12 items-center gap-4 rounded-xl border border-white/10 bg-[#121520]/95 p-4 shadow-lg">
        {/* 3D Specimen Viewport */}
        <div className="col-span-7 relative flex h-32 items-center justify-center rounded-lg border border-emerald-500/25 bg-[#090B10]">
          <span className="absolute left-2.5 top-2 font-mono text-[9px] uppercase tracking-wider text-emerald-300">
            Three.js 3D Scene
          </span>
          <svg viewBox="0 0 160 100" className="h-24 w-36">
            <ellipse cx="80" cy="74" rx="54" ry="14" fill="none" stroke="#3B82F6" strokeOpacity="0.4" />
            <ellipse cx="80" cy="74" rx="34" ry="8" fill="none" stroke="#34D399" strokeOpacity="0.45" />
            <path d="M 80 74 L 80 28" stroke="#6EE7B7" strokeWidth="1.8" />
            <path d="M 80 50 C 62 46, 56 32, 66 26 C 75 26, 79 38, 80 50 Z" fill="#34D399" fillOpacity="0.25" stroke="#34D399" strokeWidth="1.2" />
            <path d="M 80 56 C 98 52, 104 38, 94 32 C 85 32, 81 44, 80 56 Z" fill="#3B82F6" fillOpacity="0.25" stroke="#60A5FA" strokeWidth="1.2" />
          </svg>
        </div>

        {/* Educational Info Card */}
        <div className="col-span-5 space-y-2">
          <div className="rounded-lg border border-white/10 bg-[#090B10] p-2.5">
            <p className="font-mono text-[9px] uppercase tracking-wider text-zinc-400">
              Specimen View
            </p>
            <p className="mt-1 font-mono text-[11px] text-zinc-100">
              Orbit &amp; Inspect
            </p>
          </div>
          <div className="rounded-lg border border-white/10 bg-[#090B10] p-2.5">
            <p className="font-mono text-[9px] uppercase tracking-wider text-emerald-300">
              Botanical Notes
            </p>
            <p className="mt-1 font-mono text-[11px] text-zinc-300">
              Interactive Guide
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
