import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";
import Link from "next/link";
import { ArrowLeft, Code, ExternalLink, Calendar, FolderGit2 } from "lucide-react";

// For App Router Next.js 14+ we need to use async params if necessary, but params is typically available directly.
export default async function ProjectDetailPage({ params }: { params: { id: string } }) {
  const project = await prisma.project.findUnique({
    where: { id: params.id }
  });

  if (!project) {
    notFound();
  }

  const formattedDate = new Date(project.created_at).toLocaleDateString("id-ID", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  return (
    <div className="container mx-auto px-4 sm:px-8 py-16 max-w-4xl">
      <Link 
        href="/proyek" 
        className="inline-flex items-center gap-2 text-slate-400 hover:text-[var(--color-primary)] transition-colors mb-10"
      >
        <ArrowLeft size={20} />
        Kembali ke Semua Proyek
      </Link>

      <div className="bg-[var(--color-card-bg)] border border-[var(--color-card-border)] rounded-3xl overflow-hidden shadow-2xl">
        {/* Header Section */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-[#020617] flex items-center justify-center">
          {project.image_url ? (
            <div 
              className="absolute inset-0 bg-cover bg-center opacity-40"
              style={{ backgroundImage: `url(${project.image_url})` }}
            />
          ) : (
            <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-card-bg)] via-[var(--color-card-bg)]/80 to-transparent" />
          
          <div className="relative z-10 w-full p-8 sm:p-12 text-center mt-auto">
            <span className="inline-block px-3 py-1 mb-4 bg-[#020617]/80 backdrop-blur border border-[var(--color-primary)]/50 rounded-full text-xs font-bold tracking-wider text-[var(--color-primary)] uppercase">
              {project.category}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4">
              {project.title}
            </h1>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              {project.short_description}
            </p>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-8 sm:p-12">
          
          {/* Metadata Bar */}
          <div className="flex flex-wrap items-center gap-6 pb-8 border-b border-slate-800 mb-8">
            <div className="flex items-center gap-2 text-slate-400">
              <Calendar size={18} className="text-[var(--color-primary)]" />
              <span className="text-sm">{formattedDate}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-400">
              <FolderGit2 size={18} className="text-[var(--color-primary)]" />
              <span className="text-sm">Production Ready</span>
            </div>
          </div>

          {/* Main Description */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">Tentang Proyek</h2>
            <div className="prose prose-invert max-w-none text-slate-300 leading-relaxed space-y-4">
              <p>{project.full_description}</p>
            </div>
          </div>

          {/* Tech Stack */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">Teknologi yang Digunakan</h2>
            <div className="flex flex-wrap gap-3">
              {project.tech_stack.map(tech => (
                <span 
                  key={tech} 
                  className="px-4 py-2 bg-[#020617] border border-[var(--color-primary)]/30 rounded-lg text-sm font-medium text-cyan-100 hover:border-[var(--color-primary)] hover:glow-cyan transition-colors cursor-default"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Links */}
          <div className="flex flex-col sm:flex-row gap-4 pt-8 border-t border-slate-800">
            {project.github_url && (
              <a 
                href={project.github_url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-slate-800 text-white font-semibold transition-all hover:bg-slate-700 hover:-translate-y-1"
              >
                <Code size={20} />
                Lihat Source Code
              </a>
            )}
            {project.live_demo_url && (
              <a 
                href={project.live_demo_url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[var(--color-primary)] text-[#020617] font-semibold transition-all hover:glow-cyan hover:-translate-y-1"
              >
                Kunjungi Live Demo
                <ExternalLink size={20} />
              </a>
            )}
            {!project.github_url && !project.live_demo_url && (
              <div className="w-full text-center p-4 bg-slate-800/50 rounded-xl text-slate-500 text-sm">
                Akses source code atau demo bersifat private / internal.
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
