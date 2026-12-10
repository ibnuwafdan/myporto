import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { Project } from "@prisma/client";
import prisma from "@/lib/prisma";
import Link from "next/link";
import { ArrowLeft, Code, ExternalLink, Calendar, FolderGit2 } from "lucide-react";
import { getSafeHttpsUrl } from "@/lib/external-links";
import { legacySeedProjectTitles } from "@/lib/sample-projects";
import { readProjectsJson } from "@/lib/projects-data";

export const dynamic = "force-dynamic";

async function resolveProject(id: string): Promise<Project | null> {
  const jsonProjects = await readProjectsJson();
  const managedProjectTitles = new Set([
    ...legacySeedProjectTitles,
    ...jsonProjects.map((sampleProject) => sampleProject.title),
  ]);

  let project: Project | null = null;
  try {
    project = await Promise.race([
      prisma.project.findUnique({ where: { id } }),
      new Promise<null>((resolve) => setTimeout(() => resolve(null), 2500)),
    ]);
  } catch {
    // DB offline — fall through to JSON data.
  }
  if (project && managedProjectTitles.has(project.title)) project = null;
  if (!project) {
    const sample = jsonProjects.find((s) => s.id === id);
    project = sample ? { ...sample, created_at: new Date() } : null;
  }
  return project;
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
      images: project.image_url ? [{ url: project.image_url, width: 1200, height: 630, alt: project.title }] : [],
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

  const formattedDate = new Date(project.created_at).toLocaleDateString("id-ID", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const githubUrl = getSafeHttpsUrl(project.github_url);
  const liveDemoUrl = getSafeHttpsUrl(project.live_demo_url);

  return (
    <div className="site-container py-10 sm:py-16">
      <Link
        href="/proyek"
        className="inline-flex items-center gap-2 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--accent-hover)] transition-colors mb-8"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        <span>Kembali ke semua proyek</span>
      </Link>

      <article className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl overflow-hidden">
        {/* Visual Banner */}
        <div className="relative aspect-[21/9] min-h-[200px] w-full overflow-hidden bg-[var(--bg-subtle)] border-b border-[var(--border-hairline)] flex items-center justify-center">
          {project.image_url ? (
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url(${
                  project.image_url.startsWith("http") || project.image_url.startsWith("/")
                    ? project.image_url
                    : `/${project.image_url}`
                })`,
              }}
              role="img"
              aria-label={`Pratinjau ${project.title}`}
            />
          ) : (
            <div className="flex flex-col items-center justify-center gap-2 text-[var(--ink-muted)]">
              <FolderGit2 size={48} aria-hidden="true" />
              <span className="font-mono text-xs">Studi Kasus Proyek</span>
            </div>
          )}
        </div>

        {/* Title & Summary */}
        <header className="p-6 sm:p-10 lg:p-12 border-b border-[var(--border-hairline)]">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="px-2.5 py-1 bg-[var(--accent-soft)] rounded-md text-xs font-semibold text-[var(--accent-hover)]">
              {project.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-[var(--ink-muted)]">
              <Calendar size={14} aria-hidden="true" />
              <span>Ditambahkan pada {formattedDate}</span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold text-[var(--ink-primary)] mb-3">
            {project.title}
          </h1>
          <p className="text-base sm:text-lg text-[var(--ink-secondary)] max-w-[65ch] leading-relaxed">
            {project.short_description}
          </p>
        </header>

        {/* Body Content */}
        <div className="p-6 sm:p-10 lg:p-12 grid lg:grid-cols-[minmax(0,1.6fr)_minmax(260px,0.85fr)] gap-10 lg:gap-14">
          <section aria-labelledby="about-project-heading">
            <h2 id="about-project-heading" className="text-xl font-bold text-[var(--ink-primary)] mb-4">
              Tentang proyek
            </h2>
            <div className="text-[var(--ink-secondary)] leading-relaxed space-y-4 max-w-[65ch]">
              <p>{project.full_description}</p>
            </div>
          </section>

          <aside className="flex flex-col gap-8 lg:border-l lg:border-[var(--border-hairline)] lg:pl-10">
            <section aria-labelledby="tech-used-heading">
              <h2 id="tech-used-heading" className="text-lg font-bold text-[var(--ink-primary)] mb-4">
                Teknologi yang digunakan
              </h2>
              <ul className="flex flex-wrap gap-2">
                {project.tech_stack.map((tech) => (
                  <li
                    key={tech}
                    className="px-3 py-1.5 bg-[var(--periwinkle-soft)] border border-[var(--periwinkle)]/20 rounded-md text-xs font-mono font-medium text-[var(--periwinkle)]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </section>

            <section className="flex flex-col gap-3" aria-label="Tautan proyek">
              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-strong)] text-[var(--ink-primary)] text-sm font-semibold hover:bg-[var(--bg-canvas)] transition-colors"
                >
                  <Code size={18} aria-hidden="true" />
                  <span>Lihat source code</span>
                </a>
              )}
              {liveDemoUrl && (
                <a
                  href={liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[var(--accent)] text-[var(--accent-foreground)] text-sm font-semibold hover:bg-[var(--accent-hover)] transition-colors"
                >
                  <span>Kunjungi live demo</span>
                  <ExternalLink size={18} aria-hidden="true" />
                </a>
              )}
              {!githubUrl && !liveDemoUrl && (
                <div className="w-full text-center p-4 bg-[var(--bg-canvas)] border border-[var(--border-hairline)] rounded-lg text-[var(--ink-muted)] text-sm">
                  Belum ada tautan publik untuk proyek ini.
                </div>
              )}
            </section>
          </aside>
        </div>
      </article>
    </div>
  );
}
