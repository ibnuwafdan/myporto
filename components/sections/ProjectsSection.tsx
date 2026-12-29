"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Code, Code2, Award, Trophy } from "lucide-react";
import Link from "next/link";
import { sampleProjects } from "@/lib/sample-projects";
import type { PortfolioMilestone } from "@/lib/projects-data";
import { useLanguage } from "@/components/providers/LanguageProvider";

interface Project {
  id: string;
  title: string;
  title_en?: string;
  category: string;
  category_en?: string;
  short_description: string;
  short_description_en?: string;
  tech_stack: string[];
  image_url: string | null;
}

function resolveImg(url: string | null | undefined) {
  if (!url) return null;
  if (url.startsWith("http") || url.startsWith("/")) return url;
  return `/${url}`;
}

export default function ProjectsSection({
  initialProjects,
  certificates = [],
  awards = [],
}: {
  initialProjects?: Project[];
  certificates?: PortfolioMilestone[];
  awards?: PortfolioMilestone[];
}) {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<"Projects" | "Certificates" | "Awards">("Projects");
  const [projects, setProjects] = useState<Project[]>(() => initialProjects ?? sampleProjects);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/projects?category=All", {
      signal: controller.signal,
      cache: "no-store",
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.success && Array.isArray(data.data)) {
          setProjects(data.data);
        }
      })
      .catch(() => {});

    return () => controller.abort();
  }, []);

  const handleTabChange = (tab: "Projects" | "Certificates" | "Awards") => {
    setActiveTab(tab);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: "auto" });
    }
  };

  const scrollCarousel = (direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.min(420, el.clientWidth * 0.85);
    el.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="proyek"
      aria-labelledby="proyek-heading"
      className="scroll-mt-24 site-container py-16 sm:py-24"
    >
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h2 id="proyek-heading" className="text-3xl sm:text-5xl font-black text-[var(--ink-primary)] mb-6">
          {lang === "id" ? "Proyek" : "Projects"}
        </h2>

        {/* Centered 3-Tab Switcher */}
        <div
          className="grid grid-cols-3 gap-2 rounded-2xl bg-[var(--bg-surface)] p-2 border border-[var(--border-hairline)] shadow-sm"
          role="tablist"
          aria-label={lang === "id" ? "Kategori Proyek" : "Project Categories"}
        >
          {(
            [
              { id: "Projects", label: lang === "id" ? "Proyek" : "Projects", icon: Code2 },
              { id: "Certificates", label: lang === "id" ? "Sertifikat" : "Certificates", icon: Award },
              { id: "Awards", label: lang === "id" ? "Penghargaan" : "Awards", icon: Trophy },
            ] as const
          ).map(({ id, label, icon: TabIcon }) => {
            const selected = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => handleTabChange(id)}
                className={
                  selected
                    ? "flex flex-col items-center justify-center gap-1 py-3 px-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#2563eb] to-[#3b82f6] text-white shadow-[0_6px_18px_rgba(37,99,235,0.35)] cursor-pointer transition-all"
                    : "flex flex-col items-center justify-center gap-1 py-3 px-3 rounded-xl text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)] cursor-pointer transition-colors"
                }
              >
                <TabIcon size={18} aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Shared Sliding Carousel Container */}
      <div
        id={
          activeTab === "Certificates"
            ? "sertifikat"
            : activeTab === "Awards"
              ? "penghargaan"
              : undefined
        }
        className="relative max-w-6xl mx-auto"
      >
        <button
          type="button"
          onClick={() => scrollCarousel("prev")}
          aria-label={lang === "id" ? "Geser sebelumnya" : "Scroll previous"}
          className="hidden md:flex absolute -left-5 top-1/2 -translate-y-1/2 z-20 h-11 w-11 rounded-full bg-gradient-to-r from-[#2563eb] to-[#3b82f6] text-white items-center justify-center shadow-[0_8px_20px_rgba(37,99,235,0.4)] hover:brightness-110 transition cursor-pointer"
        >
          <ChevronLeft size={20} aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => scrollCarousel("next")}
          aria-label={lang === "id" ? "Geser berikutnya" : "Scroll next"}
          className="hidden md:flex absolute -right-5 top-1/2 -translate-y-1/2 z-20 h-11 w-11 rounded-full bg-gradient-to-r from-[#2563eb] to-[#3b82f6] text-white items-center justify-center shadow-[0_8px_20px_rgba(37,99,235,0.4)] hover:brightness-110 transition cursor-pointer"
        >
          <ChevronRight size={20} aria-hidden="true" />
        </button>

        {/* Tab 1: Projects Carousel */}
        {activeTab === "Projects" && (
          <div
            ref={trackRef}
            className="no-scrollbar flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 justify-start"
          >
            {projects.map((project) => {
              const imgSrc = resolveImg(project.image_url);
              const title = lang === "en" ? (project.title_en ?? project.title) : project.title;
              const shortDesc =
                lang === "en"
                  ? (project.short_description_en ?? project.short_description)
                  : project.short_description;

              return (
                <article
                  key={project.id}
                  className="snap-start shrink-0 w-[85vw] sm:w-[370px] flex flex-col bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl overflow-hidden shadow-sm hover:border-[var(--accent)] transition-colors"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-subtle)] border-b border-[var(--border-hairline)] flex items-center justify-center">
                    {imgSrc ? (
                      <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${imgSrc})` }}
                      />
                    ) : (
                      <div className="flex flex-col items-center gap-1.5 text-[var(--ink-muted)]">
                        <Code size={28} aria-hidden="true" />
                        <span className="font-mono text-xs">
                          {lang === "id" ? "Preview Proyek" : "Project Preview"}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-[var(--ink-primary)] mb-2">
                        {title}
                      </h3>
                      <p className="text-sm sm:text-base text-[var(--ink-secondary)] line-clamp-2 leading-relaxed">
                        {shortDesc}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-3 border-t border-[var(--border-hairline)]">
                      <span className="text-xs font-mono text-[var(--ink-muted)] truncate">
                        {project.tech_stack.slice(0, 3).join(" · ")}
                      </span>
                      <Link
                        href={`/proyek/${project.id}`}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#2563eb] to-[#3b82f6] text-white text-xs sm:text-sm font-semibold hover:brightness-110 transition shrink-0"
                      >
                        <span>{lang === "id" ? "Detail" : "Details"}</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Tab 2: Certificates Carousel */}
        {activeTab === "Certificates" && (
          <div
            ref={trackRef}
            className="no-scrollbar flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 justify-start lg:justify-center"
          >
            {certificates.map((cert) => {
              const imgSrc = resolveImg(cert.image_url);
              const title = lang === "en" ? (cert.title_en ?? cert.title) : cert.title;
              const issuer = lang === "en" ? (cert.issuer_en ?? cert.issuer) : cert.issuer;
              const year = lang === "en" ? (cert.year_en ?? cert.year) : cert.year;
              const description =
                lang === "en" ? (cert.description_en ?? cert.description) : cert.description;

              return (
                <article
                  key={cert.id}
                  className="snap-start shrink-0 w-[85vw] sm:w-[370px] bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between"
                >
                  {imgSrc && (
                    <div
                      className="aspect-[16/10] w-full bg-white bg-contain bg-no-repeat bg-center border-b border-[var(--border-hairline)]"
                      style={{ backgroundImage: `url(${imgSrc})` }}
                    />
                  )}
                  <div className="p-6 flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <div className="p-2.5 rounded-xl bg-[var(--accent-soft)] text-[var(--periwinkle)]">
                        <Award size={20} aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs font-semibold px-3 py-1 rounded-full bg-[var(--bg-subtle)] border border-[var(--border-hairline)] text-[var(--ink-secondary)]">
                        {year}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-[var(--ink-primary)]">{title}</h3>
                    <p className="text-xs sm:text-sm font-medium text-[var(--periwinkle)]">{issuer}</p>
                    <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
                      {description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Tab 3: Awards Carousel */}
        {activeTab === "Awards" && (
          <div
            ref={trackRef}
            className="no-scrollbar flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 justify-start lg:justify-center"
          >
            {awards.map((item) => {
              const imgSrc = resolveImg(item.image_url);
              const title = lang === "en" ? (item.title_en ?? item.title) : item.title;
              const issuer = lang === "en" ? (item.issuer_en ?? item.issuer) : item.issuer;
              const year = lang === "en" ? (item.year_en ?? item.year) : item.year;
              const description =
                lang === "en" ? (item.description_en ?? item.description) : item.description;

              return (
                <article
                  key={item.id}
                  className="snap-start shrink-0 w-[85vw] sm:w-[370px] bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between"
                >
                  {imgSrc && (
                    <div
                      className="aspect-[16/10] w-full bg-cover bg-center border-b border-[var(--border-hairline)]"
                      style={{ backgroundImage: `url(${imgSrc})` }}
                    />
                  )}
                  <div className="p-6 flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <div className="p-2.5 rounded-xl bg-[var(--accent-soft)] text-[var(--periwinkle)]">
                        <Trophy size={20} aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs font-semibold px-3 py-1 rounded-full bg-[var(--bg-subtle)] border border-[var(--border-hairline)] text-[var(--ink-secondary)]">
                        {year}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-[var(--ink-primary)]">{title}</h3>
                    <p className="text-xs sm:text-sm font-medium text-[var(--periwinkle)]">{issuer}</p>
                    <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
                      {description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
