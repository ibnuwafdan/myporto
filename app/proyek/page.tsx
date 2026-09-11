"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Code, ExternalLink, ArrowRight, Loader2 } from "lucide-react";

// Types
interface Project {
  id: string;
  title: string;
  category: string;
  short_description: string;
  tech_stack: string[];
  github_url: string | null;
  live_demo_url: string | null;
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
    <div className="container mx-auto px-4 sm:px-8 py-16 max-w-7xl">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Proyek <span className="text-[var(--color-primary)] text-glow">Unggulan</span>
          </h1>
          <p className="text-slate-400 max-w-xl">
            Kumpulan karya dan proyek sistem yang pernah saya bangun, mendemonstrasikan keahlian dalam arsitektur perangkat lunak.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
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
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="group flex flex-col bg-[var(--color-card-bg)] border border-[var(--color-card-border)] rounded-2xl overflow-hidden hover:-translate-y-2 hover:border-[var(--color-primary)] hover:glow-cyan transition-all duration-300">
              {/* Thumbnail */}
              <div className="relative h-48 w-full overflow-hidden bg-[#020617] flex items-center justify-center">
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
                
                <span className="absolute top-4 left-4 px-3 py-1 bg-[#020617]/80 backdrop-blur border border-slate-700 rounded-full text-xs font-medium text-[var(--color-primary)] z-10">
                  {project.category}
                </span>
                
                {!project.image_url && (
                  <span className="z-10 font-mono text-slate-500 text-sm">No Preview Available</span>
                )}
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-slate-400 text-sm mb-6 line-clamp-2 flex-1">
                  {project.short_description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech_stack.map(tech => (
                    <span key={tech} className="px-2 py-1 bg-[#020617] border border-slate-800 rounded text-xs font-mono text-cyan-200">
                      {tech}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
