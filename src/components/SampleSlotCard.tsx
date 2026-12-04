"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  ImagePlus,
} from "lucide-react";
import {
  getFiverrOrderUrl,
  type CreativeSampleItem,
} from "@/data/portfolio";

export function SampleSlotCard({
  item,
  headingLevel = "h4",
}: {
  item: CreativeSampleItem;
  headingLevel?: "h3" | "h4";
}) {
  const fiverrUrl = getFiverrOrderUrl(item.serviceSlug);
  const HeadingTag = headingLevel;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="group gradient-border-card flex h-full flex-col overflow-hidden rounded-2xl shadow-[0_18px_50px_rgba(4,7,18,0.55)]"
    >
      {/* Visual Preview Area */}
      <div className="relative h-56 w-full overflow-hidden border-b border-slate-400/12 bg-[#080B16] sm:h-60">
        {item.sampleImageUrl ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={item.sampleImageUrl}
            alt={`${item.title} work sample`}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <>
            <div className="studio-grid absolute inset-0 opacity-60" />

            <div className="relative z-10 flex items-center justify-between px-4 pt-3.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/30 bg-[#101528]/90 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-purple-300">
                <ImagePlus className="h-3 w-3" aria-hidden="true" />
                {item.categoryLabel}
              </span>
              <span className="font-mono text-[10px] text-slate-300">
                Format Preview
              </span>
            </div>

            <CreativeWireframe kind={item.previewKind} />
          </>
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#121A30] to-transparent"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-purple-300">
            {item.categoryLabel}
          </span>
          <HeadingTag className="mt-2 font-display text-xl font-bold leading-snug text-[#F8FAFC] sm:text-2xl lg:min-h-[4rem]">
            {item.title}
          </HeadingTag>
          <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
            {item.description}
          </p>

          <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {item.formats.map((format) => (
              <li
                key={format}
                className="flex items-start gap-2 text-xs text-slate-200"
              >
                <Check
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400"
                  aria-hidden="true"
                />
                <span>{format}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-400/12 pt-5">
          {item.sampleLinkUrl ? (
            <a
              href={item.sampleLinkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-400/22 bg-[#080B16]/85 px-4 py-2.5 text-sm font-medium text-[#F8FAFC] hover:border-sky-400/55"
            >
              View Sample
              <ArrowUpRight className="h-4 w-4 text-sky-300" aria-hidden="true" />
            </a>
          ) : (
            <Link
              href={`/services/${item.serviceSlug}`}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-400/22 bg-[#080B16]/85 px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-sky-400/55"
            >
              Service Details
              <ArrowRight className="h-4 w-4 text-sky-300" aria-hidden="true" />
            </Link>
          )}

          <a
            href={fiverrUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(139,92,246,0.28)] transition-transform hover:-translate-y-0.5"
          >
            <Briefcase className="h-4 w-4" aria-hidden="true" />
            Order on Fiverr
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

function CreativeWireframe({
  kind,
}: {
  kind: CreativeSampleItem["previewKind"];
}) {
  if (kind === "social-post") {
    return (
      <svg viewBox="0 0 420 180" className="h-full w-full" aria-hidden="true">
        <rect
          x="52"
          y="22"
          width="130"
          height="130"
          rx="12"
          fill="#101528"
          stroke="#A855F7"
          strokeOpacity="0.7"
        />
        <rect
          x="66"
          y="36"
          width="102"
          height="58"
          rx="8"
          fill="#8B5CF6"
          fillOpacity="0.24"
        />
        <rect
          x="66"
          y="106"
          width="80"
          height="7"
          rx="3.5"
          fill="#F8FAFC"
          fillOpacity="0.6"
        />
        <rect
          x="66"
          y="120"
          width="56"
          height="6"
          rx="3"
          fill="#94A3B8"
          fillOpacity="0.38"
        />

        <rect
          x="212"
          y="30"
          width="156"
          height="114"
          rx="12"
          fill="#121A30"
          stroke="#38BDF8"
          strokeOpacity="0.65"
        />
        <circle
          cx="256"
          cy="76"
          r="22"
          fill="#3B82F6"
          fillOpacity="0.22"
          stroke="#38BDF8"
          strokeOpacity="0.6"
        />
        <rect
          x="292"
          y="62"
          width="60"
          height="8"
          rx="4"
          fill="#F8FAFC"
          fillOpacity="0.55"
        />
        <rect
          x="292"
          y="78"
          width="46"
          height="6"
          rx="3"
          fill="#94A3B8"
          fillOpacity="0.4"
        />
        <rect
          x="232"
          y="114"
          width="116"
          height="12"
          rx="6"
          fill="#8B5CF6"
          fillOpacity="0.26"
        />
      </svg>
    );
  }

  if (kind === "carousel") {
    return (
      <svg viewBox="0 0 420 180" className="h-full w-full" aria-hidden="true">
        <rect
          x="40"
          y="26"
          width="96"
          height="118"
          rx="10"
          fill="#101528"
          stroke="#8B5CF6"
          strokeOpacity="0.55"
        />
        <rect
          x="52"
          y="40"
          width="72"
          height="42"
          rx="6"
          fill="#8B5CF6"
          fillOpacity="0.22"
        />
        <rect
          x="52"
          y="94"
          width="60"
          height="6"
          rx="3"
          fill="#F8FAFC"
          fillOpacity="0.5"
        />

        <rect
          x="162"
          y="20"
          width="96"
          height="130"
          rx="10"
          fill="#121A30"
          stroke="#38BDF8"
          strokeOpacity="0.75"
        />
        <rect
          x="174"
          y="36"
          width="72"
          height="46"
          rx="6"
          fill="#3B82F6"
          fillOpacity="0.22"
        />
        <rect
          x="174"
          y="94"
          width="64"
          height="7"
          rx="3.5"
          fill="#F8FAFC"
          fillOpacity="0.6"
        />
        <rect
          x="174"
          y="108"
          width="48"
          height="6"
          rx="3"
          fill="#94A3B8"
          fillOpacity="0.4"
        />

        <rect
          x="284"
          y="26"
          width="96"
          height="118"
          rx="10"
          fill="#101528"
          stroke="#A855F7"
          strokeOpacity="0.55"
        />
        <rect
          x="296"
          y="40"
          width="72"
          height="42"
          rx="6"
          fill="#38BDF8"
          fillOpacity="0.18"
        />
        <rect
          x="296"
          y="94"
          width="56"
          height="6"
          rx="3"
          fill="#F8FAFC"
          fillOpacity="0.5"
        />

        {/* Swipe pagination dots */}
        <circle cx="196" cy="162" r="3" fill="#94A3B8" fillOpacity="0.4" />
        <circle cx="210" cy="162" r="4" fill="#38BDF8" />
        <circle cx="224" cy="162" r="3" fill="#94A3B8" fillOpacity="0.4" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 420 180" className="h-full w-full" aria-hidden="true">
      <rect
        x="130"
        y="14"
        width="160"
        height="152"
        rx="10"
        fill="#101528"
        stroke="#34D399"
        strokeOpacity="0.65"
      />
      <rect
        x="148"
        y="30"
        width="68"
        height="8"
        rx="4"
        fill="#F8FAFC"
        fillOpacity="0.72"
      />
      <rect
        x="148"
        y="44"
        width="48"
        height="5"
        rx="2.5"
        fill="#34D399"
        fillOpacity="0.7"
      />
      <line
        x1="148"
        y1="60"
        x2="272"
        y2="60"
        stroke="#94A3B8"
        strokeOpacity="0.22"
      />
      <rect
        x="148"
        y="70"
        width="124"
        height="5"
        rx="2.5"
        fill="#94A3B8"
        fillOpacity="0.42"
      />
      <rect
        x="148"
        y="81"
        width="102"
        height="5"
        rx="2.5"
        fill="#94A3B8"
        fillOpacity="0.32"
      />
      <rect
        x="148"
        y="98"
        width="56"
        height="6"
        rx="3"
        fill="#8B5CF6"
        fillOpacity="0.6"
      />
      <rect
        x="148"
        y="112"
        width="118"
        height="5"
        rx="2.5"
        fill="#94A3B8"
        fillOpacity="0.38"
      />
      <rect
        x="148"
        y="123"
        width="92"
        height="5"
        rx="2.5"
        fill="#94A3B8"
        fillOpacity="0.3"
      />
    </svg>
  );
}
