import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { AmbientBackground, MotionProvider } from "@/components/MotionPrimitives";
import { Navbar } from "@/components/Navbar";
import { ProjectDetailView } from "@/components/ProjectDetailView";
import { getProjectBySlug, PROJECTS, SITE_CONFIG } from "@/data/portfolio";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: `Project Not Found | ${SITE_CONFIG.name}`,
    };
  }

  return {
    title: project.title,
    description: project.shortDescription,
    alternates: {
      canonical: `/projects/${slug}`,
    },
    openGraph: {
      title: `${project.title} — ${SITE_CONFIG.name}`,
      description: project.shortDescription,
    },
  };
}

async function ProjectDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetailView project={project} />;
}

function ProjectDetailFallback() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="h-64 animate-pulse rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)]" />
    </div>
  );
}

export default function ProjectDetailPage({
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
          <Suspense fallback={<ProjectDetailFallback />}>
            <ProjectDetailContent params={params} />
          </Suspense>
        </main>
        <Footer />
      </div>
    </MotionProvider>
  );
}
