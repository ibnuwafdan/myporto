import { notFound } from "next/navigation";
import type { Project } from "@prisma/client";
import prisma from "@/lib/prisma";
import Link from "next/link";
import { ArrowLeft, Code, ExternalLink, Calendar, FolderGit2 } from "lucide-react";
import { getSafeHttpsUrl } from "@/lib/external-links";
import { legacySeedProjectTitles, sampleProjects } from "@/lib/sample-projects";

const managedProjectTitles = new Set([
  ...legacySeedProjectTitles,
  ...sampleProjects.map((sampleProject) => sampleProject.title),
]);

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let project: Project | null = null;

  try {
    project = await prisma.project.findUnique({ where: { id } });
  } catch {
    // Demo projects remain available while the local database is offline.
  }

  if (project && managedProjectTitles.has(project.title)) {
    project = null;
  }

  if (!project) {
    const sampleProject = sampleProjects.find((sample) => sample.id === id);
    project = sampleProject ? { ...sampleProject, created_at: new Date() } : null;
  }

  if (!project) {
    notFound();
  }

  const formattedDate = new Date(project.created_at).toLocaleDateString("id-ID", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
  const githubUrl = getSafeHttpsUrl(project.github_url);
  const liveDemoUrl = getSafeHttpsUrl(project.live_demo_url);

  return (
    <div className="site-container py-12 sm:py-16">
      <Link 
        href="/proyek" 
        className="inline-flex items-center gap-2 text-slate-400 hover:text-[var(--color-primary)] transition-colors mb-10"
      >
        <ArrowLeft size={20} />
        Kembali ke Semua Proyek
      </Link>

      <div className="bg-[var(--color-card-bg)] border border-[var(--color-card-border)] rounded-3xl overflow-hidden shadow-xl">
        {/* Header Section */}
        <div className="relative h-72 sm:h-[26rem] lg:h-[30rem] w-full overflow-hidden bg-[var(--color-surface)] flex items-center justify-center">
          {project.image_url ? (
            <div 
              className="absolute inset-0 bg-cover bg-center opacity-40"
              style={{ backgroundImage: `url(${project.image_url})` }}
            />
          ) : (
            <div className="absolute inset-0 flex items-start justify-center bg-gradient-to-br from-[#f1cfab] via-[#e7d9be] to-[#c8ddd1] pt-8 text-[var(--color-secondary)]/35">
              <FolderGit2 size={72} aria-hidden="true" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-card-bg)] via-[var(--color-card-bg)]/80 to-transparent" />
          
          <div className="relative z-10 w-full p-8 sm:p-12 text-center mt-auto">
            <span className="inline-block px-3 py-1 mb-4 bg-[var(--color-accent-soft)]/95 backdrop-blur border border-[var(--color-accent)]/50 rounded-full text-xs font-bold tracking-wider text-[var(--color-foreground)] uppercase">
              {project.category}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[var(--color-foreground)] mb-4">
              {project.title}
            </h1>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              {project.short_description}
            </p>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-6 sm:p-10 lg:p-14">
          
          {/* Metadata Bar */}
          <div className="flex flex-wrap items-center gap-6 pb-8 border-b border-slate-800 mb-8">
            <div className="flex items-center gap-2 text-slate-400">
              <Calendar size={18} className="text-[var(--color-primary)]" />
              <span className="text-sm">Ditambahkan ke portofolio pada {formattedDate}</span>
            </div>
          </div>

          <div className="grid lg:grid-cols-[minmax(0,1.6fr)_minmax(280px,0.8fr)] gap-10 xl:gap-16">
            {/* Main Description */}
            <section>
              <h2 className="text-2xl font-bold text-[var(--color-foreground)] mb-4">Tentang Proyek</h2>
              <div className="prose max-w-4xl text-slate-300 leading-relaxed space-y-4">
                <p>{project.full_description}</p>
              </div>
            </section>

            <aside className="flex flex-col gap-8 lg:border-l lg:border-slate-800 lg:pl-8 xl:pl-12">
              {/* Tech Stack */}
              <section>
                <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-foreground)] mb-4">Teknologi yang Digunakan</h2>
                <div className="flex flex-wrap gap-3">
                  {project.tech_stack.map(tech => (
                    <span
                      key={tech}
                      className="px-4 py-2 bg-[var(--color-secondary-soft)] border border-[var(--color-secondary)]/20 rounded-lg text-sm font-medium text-[var(--color-secondary)] hover:border-[var(--color-secondary)] transition-colors cursor-default"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </section>

              {/* Action Links */}
              <section className="flex flex-col gap-4">
                {githubUrl && (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-slate-800 text-[var(--color-foreground)] font-semibold transition-all hover:bg-slate-700 hover:-translate-y-1"
                  >
                    <Code size={20} />
                    Lihat Source Code
                  </a>
                )}
                {liveDemoUrl && (
                  <a
                    href={liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[var(--color-primary)] text-[var(--color-primary-foreground)] font-semibold transition-all hover:glow-cyan hover:-translate-y-1"
                  >
                    Kunjungi Live Demo
                    <ExternalLink size={20} />
                  </a>
                )}
                {!githubUrl && !liveDemoUrl && (
                  <div className="w-full text-center p-4 bg-slate-800/50 rounded-xl text-slate-500 text-sm">
                    Belum ada tautan publik untuk proyek ini.
                  </div>
                )}
              </section>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}
