import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { AmbientBackground, MotionProvider } from "@/components/MotionPrimitives";
import { Navbar } from "@/components/Navbar";
import { ServiceDetailView } from "@/components/ServiceDetailView";
import { getServiceBySlug, SERVICES, SITE_CONFIG } from "@/data/portfolio";

export function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: `Service Not Found | ${SITE_CONFIG.name}`,
    };
  }

  return {
    title: service.title,
    description: service.description,
    alternates: {
      canonical: `/services/${slug}`,
    },
    openGraph: {
      title: `${service.title} — ${SITE_CONFIG.name}`,
      description: service.description,
    },
  };
}

async function ServiceDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return <ServiceDetailView service={service} />;
}

function ServiceDetailFallback() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="h-64 animate-pulse rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)]" />
    </div>
  );
}

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <MotionProvider>
      <div className="relative flex min-h-screen flex-col">
        <AmbientBackground />
        <Navbar />
        <main id="main-content" className="flex-1">
          <Suspense fallback={<ServiceDetailFallback />}>
            <ServiceDetailContent params={params} />
          </Suspense>
        </main>
        <Footer />
      </div>
    </MotionProvider>
  );
}
