import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getSafeHttpsUrl } from "@/lib/external-links";
import { readProjectsJson } from "@/lib/projects-data";
import ProjectDetailClient from "@/components/sections/ProjectDetailClient";

export const dynamic = "force-dynamic";

async function resolveProject(id: string) {
  const jsonProjects = await readProjectsJson();
  return jsonProjects.find((s) => s.id === id) ?? null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = await resolveProject(id);

  if (!project) {
    return { title: "Proyek Tidak Ditemukan" };
  }

  return {
    title: project.title,
    description: project.short_description,
    openGraph: {
      title: `${project.title} | Muhammad Ibnu Wafdan`,
      description: project.short_description,
      url: `/proyek/${id}`,
      images: project.image_url
        ? [{ url: project.image_url, width: 1200, height: 630, alt: project.title }]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Muhammad Ibnu Wafdan`,
      description: project.short_description,
      images: project.image_url ? [project.image_url] : [],
    },
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = await resolveProject(id);

  if (!project) {
    notFound();
  }

  const githubUrl = getSafeHttpsUrl(project.github_url);
  const liveDemoUrl = getSafeHttpsUrl(project.live_demo_url);

  return (
    <ProjectDetailClient
      project={project}
      githubUrl={githubUrl}
      liveDemoUrl={liveDemoUrl}
    />
  );
}
