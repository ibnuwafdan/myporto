"use client";

import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";

interface Project {
  id: string;
  title: string;
  category: string;
  short_description: string;
  tech_stack: string[];
  image_url: string | null;
}

const CATEGORIES = ["All", "Frontend", "Backend", "Fullstack", "Cloud"];

export default function ProyekPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      setIsLoading(true);
      try {
        const res = await fetch(`/api/projects?category=${activeCategory}`);
        const data = await res.json();
        if (data.success) {
          setProjects(data.data);
        }
      } catch (error) {
        console.error("Failed to fetch projects", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProjects();
  }, [activeCategory]);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 max-w-7xl">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end mb-8 sm:mb-12 gap-6">
        <div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">
            Proyek <span className="text-[var(--color-primary)] text-glow">Unggulan</span>
          </h1>
          <p className="text-slate-400 max-w-xl text-sm sm:text-base">
            Kumpulan karya dan proyek sistem yang pernah saya bangun, mendemonstrasikan keahlian dalam arsitektur perangkat lunak.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                activeCategory === cat
                  ? "bg-[var(--color-primary)] text-[#020617] shadow-[0_0_10px_rgba(6,182,212,0.5)]"
                  : "bg-[var(--color-card-bg)] text-slate-300 border border-[var(--color-card-border)] hover:border-[var(--color-primary)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      {isLoading ? (
        <div className="flex justify-center items-center min-h-[300px]">
          <Loader2 className="w-8 h-8 text-[var(--color-primary)] animate-spin" />
        </div>
      ) : projects.length === 0 ? (
        <div className="text-center text-slate-400 min-h-[300px] flex items-center justify-center">
          Belum ada proyek dalam kategori ini.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group flex flex-col bg-[var(--color-card-bg)] border border-[var(--color-card-border)] rounded-2xl overflow-hidden hover:-translate-y-2 hover:border-[var(--color-primary)] hover:glow-cyan transition-all duration-300"
            >
              {/* Thumbnail */}
              <div className="relative h-40 sm:h-48 w-full overflow-hidden bg-[#020617] flex items-center justify-center flex-shrink-0">
                {project.image_url ? (
                  <>
                    <div
                      className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                      style={{ backgroundImage: `url(${project.image_url})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-card-bg)] to-transparent" />
                  </>
                ) : (
                  <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center" />
                )}

                <span className="absolute top-3 left-3 sm:top-4 sm:left-4 px-2.5 py-1 bg-[#020617]/80 backdrop-blur border border-slate-700 rounded-full text-xs font-medium text-[var(--color-primary)] z-10">
                  {project.category}
                </span>

                {!project.image_url && (
                  <span className="z-10 font-mono text-slate-500 text-sm">No Preview Available</span>
                )}
              </div>

              {/* Content */}
              <div className="p-5 sm:p-6 flex flex-col flex-1">
                <h3 className="text-base sm:text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-slate-400 text-sm mb-4 line-clamp-2 flex-1">
                  {project.short_description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {project.tech_stack.slice(0, 4).map(tech => (
                    <span key={tech} className="px-2 py-1 bg-[#020617] border border-slate-800 rounded text-xs font-mono text-cyan-200">
                      {tech}
                    </span>
                  ))}
                  {project.tech_stack.length > 4 && (
                    <span className="px-2 py-1 bg-[#020617] border border-slate-800 rounded text-xs font-mono text-slate-500">
                      +{project.tech_stack.length - 4}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
