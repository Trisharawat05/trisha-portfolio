"use client";

import { SERVICES } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";
import { ServiceCard } from "./ServiceCard";

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative border-b border-[var(--border-subtle)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Services"
          title="Engineering Services Built for Real Outcomes"
          description="Focused, practical capabilities across frontend web engineering, Python automation, applied machine learning, and data analytics."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.id} delay={idx * 0.04}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
