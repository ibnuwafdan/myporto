import type { Metadata } from "next";
import { Radar, Wrench } from "lucide-react";

export const metadata: Metadata = {
  title: "Keahlian | Muhammad Ibnu Wafdan",
  description: "Matriks keahlian teknis dan teknologi",
};

const skillCategories = [
  {
    category_name: "Web Development",
    skills: [
      { skill_name: "Next.js & React", proficiency_percentage: 95 },
      { skill_name: "TypeScript", proficiency_percentage: 90 },
      { skill_name: "Tailwind CSS", proficiency_percentage: 95 },
      { skill_name: "Node.js", proficiency_percentage: 85 },
    ]
  },
  {
    category_name: "Cloud & Infrastructure",
    skills: [
      { skill_name: "AWS / Google Cloud", proficiency_percentage: 80 },
      { skill_name: "Docker & Kubernetes", proficiency_percentage: 75 },
      { skill_name: "CI/CD Pipelines", proficiency_percentage: 85 },
      { skill_name: "Linux Administration", proficiency_percentage: 80 },
    ]
  },
  {
    category_name: "Database & Architecture",
    skills: [
      { skill_name: "PostgreSQL & Prisma", proficiency_percentage: 90 },
      { skill_name: "Redis Caching", proficiency_percentage: 85 },
      { skill_name: "Microservices", proficiency_percentage: 80 },
      { skill_name: "System Design", proficiency_percentage: 85 },
    ]
  }
];

const workflowTools = ["Git", "GitHub Actions", "Docker", "Postman", "Agile/Jira"];

const techRadar = [
  {
    name: "Adopt",
    note: "Teknologi yang menjadi pilihan utama",
    technologies: ["Next.js", "Node.js", "PostgreSQL", "Tailwind CSS", "TypeScript"],
    dot: "bg-emerald-600",
    card: "border-emerald-200 bg-emerald-50/70",
    badge: "border-emerald-200 bg-white/80 text-emerald-900",
  },
  {
    name: "Trial",
    note: "Teknologi yang sedang dicoba",
    technologies: ["GraphQL", "Prisma ORM", "Redis", "WebSockets"],
    dot: "bg-violet-600",
    card: "border-violet-200 bg-violet-50/70",
    badge: "border-violet-200 bg-white/80 text-violet-900",
  },
  {
    name: "Assess",
    note: "Teknologi untuk dieksplorasi",
    technologies: ["Golang", "Kubernetes", "WebAssembly"],
    dot: "bg-amber-600",
    card: "border-amber-200 bg-amber-50/80",
    badge: "border-amber-200 bg-white/80 text-amber-950",
  },
];

export default function KeahlianPage() {
  return (
    <div className="site-container py-12 sm:py-16">
      <div className="mb-10 sm:mb-16">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
          Keahlian & <span className="text-[var(--color-primary)] text-glow">Teknologi</span>
        </h1>
        <p className="text-base sm:text-lg text-slate-400 max-w-2xl">
          Matriks teknologi yang saya gunakan secara profesional untuk membangun solusi skalabel dan performa tinggi.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-5 sm:gap-6">
        {skillCategories.map((category, idx) => (
          <div key={idx} className="bg-[var(--color-card-bg)] border border-[var(--color-card-border)] rounded-2xl p-6 sm:p-7 xl:p-8">
            <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-foreground)] mb-6 border-b border-slate-800 pb-4">
              {category.category_name}
            </h2>

            <div className="grid gap-y-6">
              {category.skills.map((skill, sIdx) => (
                <div key={sIdx} className="flex flex-col gap-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-slate-200 text-sm sm:text-base">{skill.skill_name}</span>
                    <span className="text-xs font-mono text-[var(--color-primary)]">{skill.proficiency_percentage}%</span>
                  </div>
                  <div className="w-full h-2 sm:h-2.5 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[var(--color-secondary)] rounded-full glow-cyan"
                      style={{
                        width: `${skill.proficiency_percentage}%`,
                        transition: "width 1.5s ease-in-out"
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Workflow Tools & Tech Radar */}
      <section className="mt-12 sm:mt-20" aria-labelledby="toolkit-heading">
        <div className="mb-6 sm:mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-primary)]">
              Perangkat & eksplorasi
            </p>
            <h2 id="toolkit-heading" className="text-2xl sm:text-3xl font-bold text-[var(--color-foreground)]">
              Cara saya membangun proyek
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-500">
              Alat kerja sehari-hari dan teknologi yang sedang saya gunakan, coba, atau pelajari.
            </p>
          </div>
          <div className="flex gap-2 self-start sm:self-auto">
            <span className="rounded-full border border-[var(--color-card-border)] bg-[var(--color-card-bg)] px-3 py-1.5 text-xs font-semibold text-[var(--color-foreground)]">
              {workflowTools.length} alat kerja
            </span>
            <span className="rounded-full border border-[var(--color-card-border)] bg-[var(--color-card-bg)] px-3 py-1.5 text-xs font-semibold text-[var(--color-foreground)]">
              {techRadar.length} tahap radar
            </span>
          </div>
        </div>

        <div className="grid items-stretch gap-5 sm:gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <section className="relative overflow-hidden rounded-3xl border border-[var(--color-card-border)] bg-[var(--color-card-bg)] p-5 shadow-sm sm:p-7">
            <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-14 h-40 w-40 rounded-full bg-[var(--color-primary-soft)]/75 blur-2xl" />
            <div className="relative">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-[var(--color-foreground)] sm:text-xl">Alat kerja harian</h3>
                  <p className="mt-1 text-sm text-slate-500">Toolkit untuk menjaga proses tetap teratur.</p>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[var(--color-primary)]/20 bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
                  <Wrench size={20} aria-hidden="true" />
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {workflowTools.map((tool, index) => (
                  <div
                    key={tool}
                    className={`flex min-h-14 items-center gap-3 rounded-xl border border-[var(--color-card-border)] bg-white/75 px-3 py-2.5 transition-colors hover:border-[var(--color-primary)]/50 ${index === workflowTools.length - 1 ? "sm:col-span-2" : ""}`}
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--color-accent-soft)] font-mono text-xs font-bold text-[var(--color-accent-foreground)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm font-semibold text-[var(--color-foreground)]">{tool}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-2 border-t border-[var(--color-card-border)] pt-4 text-xs text-slate-500">
                <span className="h-2 w-2 rounded-full bg-[var(--color-primary)]" aria-hidden="true" />
                Alat pendukung proses pengembangan
              </div>
            </div>
          </section>

          <section className="relative overflow-hidden rounded-3xl border border-[var(--color-card-border)] bg-[var(--color-card-bg)] p-5 shadow-sm sm:p-7" aria-labelledby="tech-radar-heading">
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 -right-12 h-44 w-44 rounded-full bg-[var(--color-secondary-soft)]/80 blur-2xl" />
            <div className="relative">
              <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                  <h3 id="tech-radar-heading" className="text-lg font-bold text-[var(--color-foreground)] sm:text-xl">Radar teknologi</h3>
                  <p className="mt-1 text-sm text-slate-500">Peta singkat teknologi berdasarkan tahap eksplorasi.</p>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[var(--color-secondary)]/20 bg-[var(--color-secondary-soft)] text-[var(--color-secondary)]">
                  <Radar size={20} aria-hidden="true" />
                </span>
              </div>

              <div className="space-y-3">
                {techRadar.map((stage) => (
                  <div key={stage.name} className={`rounded-2xl border p-4 ${stage.card}`}>
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className={`h-2.5 w-2.5 rounded-full ring-4 ring-white/70 ${stage.dot}`} aria-hidden="true" />
                        <h4 className="text-sm font-bold text-[var(--color-foreground)]">{stage.name}</h4>
                      </div>
                      <span className="text-xs text-slate-500">{stage.note}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {stage.technologies.map((technology) => (
                        <span key={technology} className={`rounded-full border px-2.5 py-1 text-xs font-medium ${stage.badge}`}>
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </section>

    </div>
  );
}
