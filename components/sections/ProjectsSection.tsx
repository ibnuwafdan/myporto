"use client";

import { useState, useEffect } from "react";
import { Code, ArrowRight } from "lucide-react";
import Link from "next/link";
import { sampleProjects } from "@/lib/sample-projects";

interface Project {
  id: string;
  title: string;
  category: string;
  short_description: string;
  tech_stack: string[];
  image_url: string | null;
}

export default function ProjectsSection({
  initialProjects,
}: {
  initialProjects?: Project[];
}) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [projects, setProjects] = useState<Project[]>(() => initialProjects ?? sampleProjects);

  useEffect(() => {
    const controller = new AbortController();

    const fetchProjects = async () => {
      try {
        const res = await fetch("/api/projects?category=All", {
          signal: controller.signal,
          cache: "no-store",
        });
        if (!res.ok) return;
        const data = await res.json();
        if (data.success && Array.isArray(data.data)) {
          setProjects(data.data);
        }
      } catch {
        // Fallback to local sampleProjects already displayed.
      }
    };

    fetchProjects();
    return () => controller.abort();
  }, []);

  const categories = [
    { label: "Semua", value: "All" },
    ...Array.from(new Set(projects.map((project) => project.category))).map((category) => ({
      label: category,
      value: category,
    })),
  ];

  const filteredProjects = projects.filter(
    (project) => activeCategory === "All" || project.category === activeCategory,
  );

  return (
    <section
      id="proyek"
      aria-labelledby="proyek-heading"
      className="scroll-mt-16 border-t border-[var(--border-hairline)] py-16 sm:py-20"
    >
      <div className="site-container">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-6 sm:p-8 mb-10 gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-mono text-[var(--periwinkle)] mb-2">
              Studi Kasus &amp; Eksplorasi
            </p>
            <h2 id="proyek-heading" className="text-3xl sm:text-4xl font-bold text-[var(--ink-primary)] mb-2">
              Koleksi Proyek
            </h2>
            <p className="text-base text-[var(--ink-secondary)] leading-relaxed max-w-[58ch]">
              Kumpulan studi kasus web untuk usaha lokal dan eksplorasi antarmuka.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori proyek">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.value;
              return (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => setActiveCategory(cat.value)}
                  aria-pressed={isActive}
                  className={
                    isActive
                      ? "px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-[var(--accent)] text-[var(--accent-foreground)] cursor-pointer transition-colors"
                      : "px-4 py-2 rounded-lg text-xs sm:text-sm font-medium bg-[var(--bg-surface)] text-[var(--ink-secondary)] border border-[var(--border-hairline)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] cursor-pointer transition-colors"
                  }
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="text-center min-h-[240px] flex flex-col items-center justify-center p-8 bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl">
            <p className="text-[var(--ink-primary)] font-semibold">Belum ada proyek dalam kategori ini.</p>
            <button
              type="button"
              onClick={() => setActiveCategory("All")}
              className="mt-3 text-sm text-[var(--accent-hover)] hover:underline font-semibold cursor-pointer"
            >
              Tampilkan semua kategori
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <Link
                key={project.id}
                href={`/proyek/${project.id}`}
                aria-label={`Lihat detail proyek ${project.title}`}
                className="group flex flex-col bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl overflow-hidden hover:border-[var(--accent)] transition-colors"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-subtle)] border-b border-[var(--border-hairline)] flex items-center justify-center">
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
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center gap-2 text-[var(--ink-muted)]">
                      <Code size={32} aria-hidden="true" />
                      <span className="font-mono text-xs">Konsep Proyek Latihan</span>
                    </div>
                  )}

                  <span className="absolute top-3 left-3 px-2.5 py-1 bg-[var(--bg-canvas)]/90 border border-[var(--border-hairline)] rounded-md text-xs font-medium text-[var(--ink-primary)]">
                    {project.category}
                  </span>
                </div>

                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-[var(--ink-primary)] mb-2 group-hover:text-[var(--accent-hover)] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-[var(--ink-secondary)] text-sm mb-5 line-clamp-2 leading-relaxed">
                      {project.short_description}
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tech_stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 bg-[var(--bg-subtle)] rounded-md text-xs font-mono text-[var(--ink-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.tech_stack.length > 4 && (
                        <span className="px-2 py-0.5 bg-[var(--bg-subtle)] rounded-md text-xs font-mono text-[var(--ink-muted)]">
                          +{project.tech_stack.length - 4}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-hover)] pt-3 border-t border-[var(--border-hairline)]">
                      <span>Lihat detail proyek</span>
                      <ArrowRight size={14} aria-hidden="true" className="group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
