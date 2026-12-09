"use client";

import type { ProjectItem } from "@/data/portfolio";

interface ProjectPreviewProps {
  type: ProjectItem["visualType"];
  title: string;
  className?: string;
}

/**
 * Clean editorial schematic preview tailored to each verified project.
 */
export function ProjectPreview({
  type,
  title,
  className = "h-52 sm:h-56",
}: ProjectPreviewProps) {
  return (
    <div
      role="img"
      aria-label={`System overview graphic for ${title}`}
      className={`relative w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[#0C0E14] ${className}`}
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

      {type === "traffic" && <TrafficSchematic />}
      {type === "vessel" && <VesselSchematic />}
      {type === "sightmate" && <SightMateSchematic />}
      {type === "herbal" && <HerbalGardenSchematic />}
    </div>
  );
}

function TrafficSchematic() {
  return (
    <svg viewBox="0 0 420 200" className="h-full w-full" aria-hidden="true">
      <rect x="155" y="0" width="110" height="200" fill="#141722" />
      <rect x="0" y="58" width="420" height="84" fill="#141722" />
      <line x1="210" y1="0" x2="210" y2="200" stroke="#71717A" strokeOpacity="0.3" strokeDasharray="6 6" />
      <line x1="0" y1="100" x2="420" y2="100" stroke="#71717A" strokeOpacity="0.3" strokeDasharray="6 6" />

      <rect x="74" y="70" width="50" height="22" rx="4" fill="#3B82F6" fillOpacity="0.16" stroke="#3B82F6" strokeWidth="1.5" />
      <text x="76" y="64" fill="#93C5FD" fontSize="8" fontFamily="monospace">
        yolov8 :: vehicle
      </text>

      <rect x="280" y="108" width="60" height="24" rx="4" fill="#A1A1AA" fillOpacity="0.12" stroke="#D4D4D8" strokeWidth="1.2" />
      <text x="282" y="102" fill="#D4D4D8" fontSize="8" fontFamily="monospace">
        deepsort_id:04
      </text>

      <rect x="168" y="22" width="28" height="30" rx="4" fill="#3B82F6" fillOpacity="0.14" stroke="#60A5FA" strokeWidth="1.2" />

      <g transform="translate(230, 68)">
        <rect width="26" height="64" rx="6" fill="#09090B" stroke="#52525B" />
        <circle cx="13" cy="16" r="4.5" fill="#3F3F46" />
        <circle cx="13" cy="32" r="4.5" fill="#3F3F46" />
        <circle cx="13" cy="48" r="4.5" fill="#3B82F6" />
      </g>
    </svg>
  );
}

function VesselSchematic() {
  return (
    <svg viewBox="0 0 420 200" className="h-full w-full" aria-hidden="true">
      <circle cx="210" cy="105" r="36" fill="none" stroke="#52525B" strokeOpacity="0.35" />
      <circle cx="210" cy="105" r="72" fill="none" stroke="#52525B" strokeOpacity="0.28" />
      <circle cx="210" cy="105" r="108" fill="none" stroke="#52525B" strokeOpacity="0.2" />

      <path d="M 35 145 Q 130 130 210 105 T 385 65" fill="none" stroke="#94A3B8" strokeWidth="1.8" strokeOpacity="0.7" />
      <path d="M 155 118 C 195 110, 220 55, 275 44 C 310 38, 330 78, 360 112" fill="none" stroke="#3B82F6" strokeWidth="2" strokeDasharray="5 4" />

      <circle cx="155" cy="118" r="3.5" fill="#D4D4D8" />
      <circle cx="210" cy="105" r="3.5" fill="#D4D4D8" />
      <circle cx="275" cy="44" r="5.5" fill="#3B82F6" fillOpacity="0.3" stroke="#3B82F6" strokeWidth="1.8" />
      <text x="287" y="42" fill="#93C5FD" fontSize="8" fontFamily="monospace">
        AIS_DEVIATION
      </text>
    </svg>
  );
}

function SightMateSchematic() {
  return (
    <svg viewBox="0 0 420 200" className="h-full w-full" aria-hidden="true">
      <path d="M 65 48 L 65 34 L 82 34" fill="none" stroke="#3B82F6" strokeWidth="1.8" />
      <path d="M 245 34 L 262 34 L 262 48" fill="none" stroke="#3B82F6" strokeWidth="1.8" />
      <path d="M 65 148 L 65 162 L 82 162" fill="none" stroke="#3B82F6" strokeWidth="1.8" />
      <path d="M 245 162 L 262 162 L 262 148" fill="none" stroke="#3B82F6" strokeWidth="1.8" />

      <rect x="108" y="64" width="112" height="72" rx="6" fill="#3B82F6" fillOpacity="0.12" stroke="#3B82F6" strokeWidth="1.4" />
      <circle cx="164" cy="100" r="14" fill="none" stroke="#93C5FD" strokeWidth="1.1" strokeDasharray="3 3" />
      <text x="112" y="57" fill="#93C5FD" fontSize="8" fontFamily="monospace">
        YOLO :: object + ocr
      </text>

      <g transform="translate(292, 74)">
        <rect x="0" y="20" width="4.5" height="16" rx="2" fill="#71717A" />
        <rect x="10" y="10" width="4.5" height="36" rx="2" fill="#3B82F6" />
        <rect x="20" y="4" width="4.5" height="48" rx="2" fill="#60A5FA" />
        <rect x="30" y="14" width="4.5" height="28" rx="2" fill="#3B82F6" />
        <rect x="40" y="22" width="4.5" height="12" rx="2" fill="#71717A" />
        <text x="-4" y="68" fill="#A1A1AA" fontSize="8" fontFamily="monospace">
          SPEECH_TTS
        </text>
      </g>
    </svg>
  );
}

function HerbalGardenSchematic() {
  return (
    <svg viewBox="0 0 420 200" className="h-full w-full" aria-hidden="true">
      <ellipse cx="210" cy="112" rx="115" ry="34" fill="none" stroke="#3B82F6" strokeOpacity="0.45" strokeWidth="1.2" />
      <ellipse cx="210" cy="112" rx="80" ry="22" fill="none" stroke="#A1A1AA" strokeOpacity="0.35" strokeWidth="1.1" />
      <ellipse cx="210" cy="100" rx="52" ry="52" fill="none" stroke="#52525B" strokeOpacity="0.3" strokeDasharray="4 4" />

      <path d="M 210 132 L 210 56" stroke="#93C5FD" strokeWidth="1.8" />
      <path d="M 210 92 C 185 88, 174 68, 186 58 C 200 58, 208 74, 210 92 Z" fill="#3B82F6" fillOpacity="0.22" stroke="#60A5FA" strokeWidth="1.3" />
      <path d="M 210 100 C 236 96, 248 76, 236 64 C 222 64, 212 82, 210 100 Z" fill="#A1A1AA" fillOpacity="0.18" stroke="#D4D4D8" strokeWidth="1.3" />

      <text x="58" y="158" fill="#A1A1AA" fontSize="8" fontFamily="monospace">
        THREE.JS // 3D SPECIMEN VIEW
      </text>
    </svg>
  );
}
