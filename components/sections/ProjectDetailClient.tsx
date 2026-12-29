"use client";

import Link from "next/link";
import { ArrowLeft, Code, ExternalLink, FolderGit2 } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import type { SampleProject } from "@/lib/sample-projects";

interface ProjectDetailClientProps {
  project: SampleProject;
  githubUrl: string | null;
  liveDemoUrl: string | null;
}

export default function ProjectDetailClient({
  project,
  githubUrl,
  liveDemoUrl,
}: ProjectDetailClientProps) {
  const { lang } = useLanguage();

  const title = lang === "en" ? (project.title_en ?? project.title) : project.title;
  const category = lang === "en" ? (project.category_en ?? project.category) : project.category;
  const shortDesc =
    lang === "en"
      ? (project.short_description_en ?? project.short_description)
      : project.short_description;
  const fullDesc =
    lang === "en"
      ? (project.full_description_en ?? project.full_description)
      : project.full_description;

  const isFigma = Boolean(liveDemoUrl && liveDemoUrl.includes("figma.com"));

  return (
    <div className="site-container pt-24 pb-12 sm:pt-28 sm:pb-16">
      <Link
        href="/#proyek"
        className="inline-flex items-center gap-2 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--accent-hover)] transition-colors mb-8"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        <span>{lang === "id" ? "Kembali ke portofolio" : "Back to portfolio"}</span>
      </Link>

      <article
        data-no-lift="true"
        className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl overflow-hidden"
      >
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
              aria-label={lang === "id" ? `Pratinjau ${title}` : `Preview of ${title}`}
            />
          ) : (
            <div className="flex flex-col items-center justify-center gap-2 text-[var(--ink-muted)]">
              <FolderGit2 size={48} aria-hidden="true" />
              <span className="font-mono text-xs">
                {lang === "id" ? "Studi Kasus Proyek" : "Project Case Study"}
              </span>
            </div>
          )}
        </div>

        {/* Title & Summary */}
        <header className="p-6 sm:p-10 lg:p-12 border-b border-[var(--border-hairline)]">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="px-2.5 py-1 bg-[var(--accent-soft)] rounded-md text-xs font-semibold text-[var(--accent-hover)]">
              {category}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold text-[var(--ink-primary)] mb-3">
            {title}
          </h1>
          <p className="text-base sm:text-lg text-[var(--ink-secondary)] max-w-[65ch] leading-relaxed">
            {shortDesc}
          </p>
        </header>

        {/* Body Content */}
        <div className="p-6 sm:p-10 lg:p-12 grid lg:grid-cols-[minmax(0,1.6fr)_minmax(260px,0.85fr)] gap-10 lg:gap-14">
          <section aria-labelledby="about-project-heading">
            <h2 id="about-project-heading" className="text-xl font-bold text-[var(--ink-primary)] mb-4">
              {lang === "id" ? "Tentang proyek" : "About the project"}
            </h2>
            <div className="text-[var(--ink-secondary)] leading-relaxed space-y-4 max-w-[65ch]">
              <p>{fullDesc}</p>
            </div>
          </section>

          <aside className="flex flex-col gap-8 lg:border-l lg:border-[var(--border-hairline)] lg:pl-10">
            <section aria-labelledby="tech-used-heading">
              <h2 id="tech-used-heading" className="text-lg font-bold text-[var(--ink-primary)] mb-4">
                {lang === "id" ? "Teknologi yang digunakan" : "Tech Stack"}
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

            <section
              className="flex flex-col gap-3"
              aria-label={lang === "id" ? "Tautan proyek" : "Project links"}
            >
              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-strong)] text-[var(--ink-primary)] text-sm font-semibold hover:bg-[var(--bg-canvas)] transition-colors"
                >
                  <Code size={18} aria-hidden="true" />
                  <span>{lang === "id" ? "Lihat source code" : "View source code"}</span>
                </a>
              )}
              {liveDemoUrl && (
                <a
                  href={liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[var(--accent)] text-[var(--accent-foreground)] text-sm font-semibold hover:bg-[var(--accent-hover)] transition-colors"
                >
                  <span>
                    {isFigma
                      ? lang === "id"
                        ? "Buka desain di Figma"
                        : "Open design in Figma"
                      : lang === "id"
                        ? "Kunjungi live demo"
                        : "Visit live demo"}
                  </span>
                  <ExternalLink size={18} aria-hidden="true" />
                </a>
              )}
              {!githubUrl && !liveDemoUrl && (
                <div className="w-full text-center p-4 bg-[var(--bg-canvas)] border border-[var(--border-hairline)] rounded-lg text-[var(--ink-muted)] text-sm">
                  {lang === "id"
                    ? "Belum ada tautan publik untuk proyek ini."
                    : "No public links available for this project yet."}
                </div>
              )}
            </section>
          </aside>
        </div>
      </article>
    </div>
  );
}
