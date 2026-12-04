"use client";

import type { ProjectItem } from "@/data/portfolio";

interface ProjectPreviewProps {
  type: ProjectItem["visualType"];
  title: string;
  screenshotUrl?: string;
}

/**
 * Renders the actual project screenshot when supplied, or a clean conceptual architectural schematic.
 */
export function ProjectPreview({
  type,
  title,
  screenshotUrl,
}: ProjectPreviewProps) {
  if (screenshotUrl) {
    return (
      <div className="relative h-56 sm:h-64 w-full overflow-hidden border-b border-slate-400/12 bg-[#080B16]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={screenshotUrl}
          alt={`${title} project preview screenshot`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#121A30] to-transparent"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`Conceptual visual preview for ${title}`}
      className="relative h-56 sm:h-64 w-full overflow-hidden border-b border-slate-400/12 bg-[#080B16]"
    >
      <div className="studio-grid absolute inset-0 opacity-60" />

      <div className="relative z-10 flex items-center justify-between px-4 pt-3.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-violet-400/75" />
          <span className="h-2 w-2 rounded-full bg-blue-400/75" />
          <span className="h-2 w-2 rounded-full bg-slate-500/70" />
        </div>
        <span className="rounded-full border border-slate-400/15 bg-[#101528]/85 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#94A3B8] backdrop-blur-sm">
          Visual Preview
        </span>
      </div>

      {type === "traffic" && <TrafficSchematic />}
      {type === "vessel" && <VesselSchematic />}
      {type === "sightmate" && <SightMateSchematic />}
      {type === "herbal" && <HerbalGardenSchematic />}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#121A30] to-transparent"
      />
    </div>
  );
}

function TrafficSchematic() {
  return (
    <svg
      viewBox="0 0 420 200"
      className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="trafficGlow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#080B16" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="420" height="200" fill="url(#trafficGlow)" />
      <rect x="155" y="0" width="110" height="200" fill="#101528" opacity="0.85" />
      <rect x="0" y="58" width="420" height="84" fill="#101528" opacity="0.85" />
      <line x1="210" y1="0" x2="210" y2="200" stroke="#94A3B8" strokeOpacity="0.22" strokeDasharray="6 6" />
      <line x1="0" y1="100" x2="420" y2="100" stroke="#94A3B8" strokeOpacity="0.22" strokeDasharray="6 6" />

      <g>
        <rect x="74" y="70" width="46" height="22" rx="4" fill="#3B82F6" fillOpacity="0.14" stroke="#38BDF8" strokeWidth="1.5" />
        <text x="76" y="65" fill="#38BDF8" fontSize="8" fontFamily="monospace">
          vehicle_01
        </text>
      </g>
      <g>
        <rect x="284" y="108" width="56" height="24" rx="4" fill="#8B5CF6" fillOpacity="0.16" stroke="#8B5CF6" strokeWidth="1.5" />
        <text x="286" y="103" fill="#C4B5FD" fontSize="8" fontFamily="monospace">
          track_id:04
        </text>
      </g>
      <g>
        <rect x="168" y="24" width="28" height="32" rx="4" fill="#3B82F6" fillOpacity="0.14" stroke="#38BDF8" strokeWidth="1.5" />
      </g>

      <g transform="translate(230, 68)">
        <rect width="26" height="64" rx="8" fill="#080B16" stroke="#94A3B8" strokeOpacity="0.35" />
        <circle cx="13" cy="16" r="5" fill="#94A3B8" fillOpacity="0.25" />
        <circle cx="13" cy="32" r="5" fill="#94A3B8" fillOpacity="0.25" />
        <circle cx="13" cy="48" r="5" fill="#38BDF8" />
      </g>
    </svg>
  );
}

function VesselSchematic() {
  return (
    <svg
      viewBox="0 0 420 200"
      className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="vesselGlow" cx="65%" cy="45%" r="50%">
          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#080B16" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="420" height="200" fill="url(#vesselGlow)" />
      <circle cx="210" cy="105" r="36" fill="none" stroke="#94A3B8" strokeOpacity="0.14" />
      <circle cx="210" cy="105" r="72" fill="none" stroke="#94A3B8" strokeOpacity="0.12" />
      <circle cx="210" cy="105" r="108" fill="none" stroke="#94A3B8" strokeOpacity="0.08" />

      <path d="M 35 145 Q 130 130 210 105 T 385 65" fill="none" stroke="#38BDF8" strokeWidth="2" strokeOpacity="0.75" />
      <path d="M 155 118 C 195 110, 220 55, 275 44 C 310 38, 330 78, 360 112" fill="none" stroke="#8B5CF6" strokeWidth="2" strokeDasharray="5 4" />

      <circle cx="155" cy="118" r="4" fill="#38BDF8" />
      <circle cx="210" cy="105" r="4" fill="#38BDF8" />
      <circle cx="275" cy="44" r="6" fill="#8B5CF6" fillOpacity="0.35" stroke="#8B5CF6" strokeWidth="2" />
      <text x="287" y="42" fill="#C4B5FD" fontSize="8" fontFamily="monospace">
        AIS_ANOMALY_NODE
      </text>
    </svg>
  );
}

function SightMateSchematic() {
  return (
    <svg
      viewBox="0 0 420 200"
      className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="sightGlow" cx="45%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#080B16" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="420" height="200" fill="url(#sightGlow)" />

      <path d="M 65 48 L 65 34 L 82 34" fill="none" stroke="#38BDF8" strokeWidth="2" />
      <path d="M 245 34 L 262 34 L 262 48" fill="none" stroke="#38BDF8" strokeWidth="2" />
      <path d="M 65 148 L 65 162 L 82 162" fill="none" stroke="#38BDF8" strokeWidth="2" />
      <path d="M 245 162 L 262 162 L 262 148" fill="none" stroke="#38BDF8" strokeWidth="2" />

      <rect x="108" y="64" width="112" height="72" rx="8" fill="#8B5CF6" fillOpacity="0.14" stroke="#8B5CF6" strokeWidth="1.5" />
      <circle cx="164" cy="100" r="14" fill="none" stroke="#38BDF8" strokeWidth="1.2" strokeDasharray="3 3" />
      <text x="114" y="58" fill="#38BDF8" fontSize="8" fontFamily="monospace">
        YOLO :: object_detected
      </text>

      <g transform="translate(290, 74)">
        <rect x="0" y="20" width="5" height="16" rx="2.5" fill="#8B5CF6" />
        <rect x="10" y="10" width="5" height="36" rx="2.5" fill="#38BDF8" />
        <rect x="20" y="4" width="5" height="48" rx="2.5" fill="#8B5CF6" />
        <rect x="30" y="14" width="5" height="28" rx="2.5" fill="#38BDF8" />
        <rect x="40" y="22" width="5" height="12" rx="2.5" fill="#8B5CF6" />
        <text x="-4" y="68" fill="#94A3B8" fontSize="8" fontFamily="monospace">
          AUDIO_ASSIST
        </text>
      </g>
    </svg>
  );
}

function HerbalGardenSchematic() {
  return (
    <svg
      viewBox="0 0 420 200"
      className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="herbalGlow" cx="50%" cy="52%" r="52%">
          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.25" />
          <stop offset="65%" stopColor="#8B5CF6" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#080B16" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="420" height="200" fill="url(#herbalGlow)" />

      <ellipse cx="210" cy="112" rx="115" ry="34" fill="none" stroke="#38BDF8" strokeOpacity="0.34" strokeWidth="1.2" />
      <ellipse cx="210" cy="112" rx="80" ry="22" fill="none" stroke="#8B5CF6" strokeOpacity="0.45" strokeWidth="1.2" />
      <ellipse cx="210" cy="100" rx="52" ry="52" fill="none" stroke="#94A3B8" strokeOpacity="0.18" strokeDasharray="4 4" />

      <path d="M 210 132 L 210 56" stroke="#38BDF8" strokeWidth="2" />
      <path d="M 210 92 C 185 88, 174 68, 186 58 C 200 58, 208 74, 210 92 Z" fill="#3B82F6" fillOpacity="0.22" stroke="#38BDF8" strokeWidth="1.4" />
      <path d="M 210 100 C 236 96, 248 76, 236 64 C 222 64, 212 82, 210 100 Z" fill="#8B5CF6" fillOpacity="0.25" stroke="#8B5CF6" strokeWidth="1.4" />

      <text x="58" y="156" fill="#94A3B8" fontSize="8" fontFamily="monospace">
        THREE.JS // 3D_SPECIMEN_VIEW
      </text>
      <circle cx="126" cy="106" r="3" fill="#38BDF8" />
      <circle cx="294" cy="116" r="3" fill="#8B5CF6" />
    </svg>
  );
}
