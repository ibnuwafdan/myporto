"use client";

import { useState, useEffect } from "react";
import { Code, Loader2 } from "lucide-react";
import Link from "next/link";

interface Project {
  id: string;
  title: string;
  category: string;
  short_description: string;
  tech_stack: string[];
  image_url: string | null;
}

const CATEGORIES = [
  { label: "Semua", value: "All" },
  { label: "Profil Usaha", value: "Profil Usaha" },
  { label: "Katalog Produk", value: "Katalog Produk" },
  { label: "Landing Page", value: "Landing Page" },
  { label: "Portofolio", value: "Portofolio" },
];

export default function ProyekPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const fetchProjects = async () => {
      setIsLoading(true);
      setHasError(false);
      try {
        const res = await fetch(`/api/projects?category=${activeCategory}`);
        if (!res.ok) throw new Error("Project request failed");
        const data = await res.json();
        if (data.success) {
          setProjects(data.data);
        } else {
          throw new Error("Project response was unsuccessful");
        }
      } catch {
        setHasError(true);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProjects();
  }, [activeCategory]);

  return (
    <div className="site-container py-12 sm:py-16">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end mb-8 sm:mb-12 gap-6">
        <div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">
            Proyek <span className="text-[var(--color-primary)] text-glow">Unggulan</span>
          </h1>
          <p className="text-slate-400 max-w-xl text-sm sm:text-base">
            Contoh proyek latihan website sederhana untuk usaha lokal, katalog produk, dan portofolio pribadi.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              aria-pressed={activeCategory === cat.value}
              className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                activeCategory === cat.value
                  ? "bg-[var(--color-primary)] text-[var(--color-primary-foreground)] shadow-sm"
                  : "bg-[var(--color-card-bg)] text-slate-300 border border-[var(--color-card-border)] hover:border-[var(--color-primary)]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      {isLoading ? (
        <div className="flex justify-center items-center min-h-[300px]">
          <Loader2 className="w-8 h-8 text-[var(--color-primary)] animate-spin" />
        </div>
      ) : hasError ? (
        <div role="alert" className="text-center text-slate-400 min-h-[300px] flex items-center justify-center">
          Proyek belum dapat dimuat. Silakan coba lagi nanti.
        </div>
      ) : projects.length === 0 ? (
        <div className="text-center text-slate-400 min-h-[300px] flex items-center justify-center">
          Belum ada proyek dalam kategori ini.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={`/proyek/${project.id}`}
              aria-label={`Lihat detail proyek ${project.title}`}
              className="group flex flex-col bg-[var(--color-card-bg)] border border-[var(--color-card-border)] rounded-2xl overflow-hidden hover:-translate-y-2 hover:border-[var(--color-primary)] hover:glow-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] transition-all duration-300"
            >
              {/* Thumbnail */}
              <div className="relative h-40 sm:h-48 w-full overflow-hidden bg-[var(--color-surface)] flex items-center justify-center flex-shrink-0">
                {project.image_url ? (
                  <>
                    <div
                      className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                      style={{ backgroundImage: `url(${project.image_url})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-card-bg)] to-transparent" />
                  </>
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#f1cfab] via-[#e7d9be] to-[#c8ddd1] text-[var(--color-secondary)]">
                    <Code size={36} aria-hidden="true" />
                    <span className="font-mono text-xs">Konsep proyek latihan</span>
                  </div>
                )}

                <span className="absolute top-3 left-3 sm:top-4 sm:left-4 px-2.5 py-1 bg-[var(--color-accent-soft)]/95 backdrop-blur border border-[var(--color-accent)]/50 rounded-full text-xs font-medium text-[var(--color-foreground)] z-10">
                  {project.category}
                </span>

              </div>

              {/* Content */}
              <div className="p-5 sm:p-6 flex flex-col flex-1">
                <h3 className="text-base sm:text-xl font-bold text-[var(--color-foreground)] mb-2">{project.title}</h3>
                <p className="text-slate-400 text-sm mb-4 line-clamp-2 flex-1">
                  {project.short_description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {project.tech_stack.slice(0, 4).map(tech => (
                    <span key={tech} className="px-2 py-1 bg-[var(--color-secondary-soft)] border border-[var(--color-secondary)]/15 rounded text-xs font-mono text-[var(--color-secondary)]">
                      {tech}
                    </span>
                  ))}
                  {project.tech_stack.length > 4 && (
                    <span className="px-2 py-1 bg-[var(--color-surface)] border border-slate-800 rounded text-xs font-mono text-slate-500">
                      +{project.tech_stack.length - 4}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
