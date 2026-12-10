import type { Metadata } from "next";
import { Radar, Wrench, Code2, Database, Terminal } from "lucide-react";
import prisma from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Keahlian & Teknologi",
  description:
    "Perangkat dan teknologi yang digunakan Muhammad Ibnu Wafdan saat membangun aplikasi web: Next.js, TypeScript, Tailwind CSS, dan PostgreSQL.",
  openGraph: {
    title: "Keahlian & Teknologi | Muhammad Ibnu Wafdan",
    description:
      "Perangkat dan teknologi yang digunakan Muhammad Ibnu Wafdan saat membangun aplikasi web.",
    url: "/keahlian",
  },
};

const fallbackSkillCategories = [
  {
    category_name: "Frontend & UI",
    icon: Code2,
    skills: [
      { skill_name: "Tailwind CSS & Responsive Design", proficiency_percentage: 88 },
      { skill_name: "React & Next.js (App Router)", proficiency_percentage: 80 },
      { skill_name: "JavaScript (ES6+) & TypeScript", proficiency_percentage: 78 },
      { skill_name: "HTML5 & Semantic Structure", proficiency_percentage: 85 },
    ],
  },
  {
    category_name: "Backend & Database",
    icon: Database,
    skills: [
      { skill_name: "Node.js & Next.js API Routes", proficiency_percentage: 75 },
      { skill_name: "PostgreSQL & Relational Data", proficiency_percentage: 72 },
      { skill_name: "Prisma ORM", proficiency_percentage: 74 },
      { skill_name: "REST API & JSON Handling", proficiency_percentage: 80 },
    ],
  },
  {
    category_name: "Tools & Workflow",
    icon: Terminal,
    skills: [
      { skill_name: "Git & Version Control (GitHub)", proficiency_percentage: 82 },
      { skill_name: "VS Code & Debugging Tools", proficiency_percentage: 85 },
      { skill_name: "Postman (API Testing)", proficiency_percentage: 78 },
      { skill_name: "Deployment di Vercel", proficiency_percentage: 80 },
    ],
  },
];

async function getSkillCategories() {
  try {
    const categories = await Promise.race([
      prisma.skillCategory.findMany({
        include: {
          skills: {
            orderBy: { proficiency_percentage: "desc" },
          },
        },
      }),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error("Database query timeout")), 2500)
      ),
    ]);
    return categories.length > 0 ? categories : fallbackSkillCategories;
  } catch {
    return fallbackSkillCategories;
  }
}

const workflowTools = [
  { name: "Git & GitHub", desc: "Pelacakan versi & kolaborasi" },
  { name: "VS Code", desc: "Editor utama & debugging" },
  { name: "Postman", desc: "Pengujian endpoint API" },
  { name: "Vercel", desc: "Deployment & preview branch" },
  { name: "Figma", desc: "Inspeksi ukuran & ekspor aset" },
];

const techRadar = [
  {
    name: "Utama (Adopt)",
    note: "Dipakai sehari-hari",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "React", "PostgreSQL", "Prisma ORM"],
    dot: "bg-[var(--signal-success)]",
    badge: "bg-[var(--signal-success-soft)] text-[var(--signal-success)] border-[var(--signal-success)]/25",
  },
  {
    name: "Mendalam (Trial)",
    note: "Sedang intensif dipelajari",
    technologies: ["Next-Auth", "Zod Validation", "Server Actions", "Docker Dasar"],
    dot: "bg-[var(--periwinkle)]",
    badge: "bg-[var(--periwinkle-soft)] text-[var(--periwinkle)] border-[var(--periwinkle)]/25",
  },
  {
    name: "Eksplorasi (Assess)",
    note: "Daftar belajar berikutnya",
    technologies: ["AI SDK / Prompt Engineering", "Redis Caching", "Supabase", "Hono.js"],
    dot: "bg-[var(--accent)]",
    badge: "bg-[var(--accent-soft)] text-[var(--accent-hover)] border-[var(--accent)]/25",
  },
];

export default async function KeahlianPage() {
  const skillCategories = await getSkillCategories();

  return (
    <div className="site-container py-12 sm:py-16 lg:py-20">
      {/* Header */}
      <header className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-6 sm:p-8 anim-hero-reveal">
        <p className="text-sm font-mono text-[var(--periwinkle)] mb-3">
          Keahlian Teknis
        </p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--ink-primary)] mb-4">
          Teknologi &amp; Perangkat
        </h1>
        <p className="text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed max-w-[65ch]">
          Daftar teknologi dan perangkat yang saya gunakan saat membangun serta menguji antarmuka web.
        </p>
      </header>

      {/* Skill Categories Grid */}
      <section className="py-12 sm:py-16 border-b border-[var(--border-hairline)]" aria-label="Daftar kategori keahlian">
        <div className="grid lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => (
            <article
              key={idx}
              className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-[var(--border-hairline)]">
                  <h2 className="text-lg sm:text-xl font-bold text-[var(--ink-primary)]">
                    {category.category_name}
                  </h2>
                  <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-[var(--periwinkle-soft)] text-[var(--periwinkle)]">
                    {category.skills.length} topik
                  </span>
                </div>

                <div className="space-y-5">
                  {category.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="space-y-2">
                      <div className="flex justify-between items-baseline gap-2 text-sm">
                        <span className="font-medium text-[var(--ink-primary)]">
                          {skill.skill_name}
                        </span>
                        <span className="font-mono text-xs font-semibold text-[var(--accent-hover)] shrink-0">
                          {skill.proficiency_percentage}%
                        </span>
                      </div>

                      <div
                        role="progressbar"
                        aria-label={`Tingkat kemahiran ${skill.skill_name}`}
                        aria-valuenow={skill.proficiency_percentage}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        className="w-full h-2 rounded-full bg-[var(--bg-subtle)] overflow-hidden"
                      >
                        <div
                          className="h-full rounded-full bg-[var(--accent)]"
                          style={{ width: `${skill.proficiency_percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-7 pt-4 border-t border-[var(--border-hairline)] text-xs text-[var(--ink-muted)]">
                Dipakai di studi kasus proyek
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Workflow Tools & Tech Radar */}
      <section className="pt-12 sm:pt-16" aria-labelledby="toolkit-heading">
        <div className="mb-8">
          <h2 id="toolkit-heading" className="text-2xl sm:text-3xl font-bold text-[var(--ink-primary)]">
            Alat kerja &amp; radar teknologi
          </h2>
          <p className="text-sm sm:text-base text-[var(--ink-muted)] mt-1.5">
            Perangkat kerja harian dan teknologi yang sedang dipelajari.
          </p>
        </div>

        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-6 items-stretch">
          {/* Workflow Tools */}
          <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-lg font-bold text-[var(--ink-primary)]">
                    Alat kerja harian
                  </h3>
                  <p className="text-sm text-[var(--ink-muted)] mt-1">
                    Perangkat lunak penunjang penulisan dan pengujian kode.
                  </p>
                </div>
                <div className="p-2.5 rounded-lg bg-[var(--accent-soft)] text-[var(--accent-hover)]">
                  <Wrench size={18} aria-hidden="true" />
                </div>
              </div>

              <ul className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                {workflowTools.map((tool) => (
                  <li key={tool.name} className="py-3.5 flex items-center justify-between gap-4">
                    <span className="text-sm font-semibold text-[var(--ink-primary)]">
                      {tool.name}
                    </span>
                    <span className="text-xs text-[var(--ink-muted)] text-right">
                      {tool.desc}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-6 text-xs text-[var(--ink-muted)]">
              Alat kerja harian yang rutin dipakai
            </p>
          </div>

          {/* Tech Radar */}
          <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-lg font-bold text-[var(--ink-primary)]">
                    Radar teknologi
                  </h3>
                  <p className="text-sm text-[var(--ink-muted)] mt-1">
                    Pengelompokan berdasarkan intensitas penggunaan dan eksplorasi.
                  </p>
                </div>
                <div className="p-2.5 rounded-lg bg-[var(--periwinkle-soft)] text-[var(--periwinkle)]">
                  <Radar size={18} aria-hidden="true" />
                </div>
              </div>

              <div className="space-y-4">
                {techRadar.map((stage) => (
                  <div
                    key={stage.name}
                    className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${stage.dot}`} aria-hidden="true" />
                        <h4 className="text-sm font-bold text-[var(--ink-primary)]">
                          {stage.name}
                        </h4>
                      </div>
                      <span className="text-xs text-[var(--ink-muted)]">
                        {stage.note}
                      </span>
                    </div>

                    <ul className="flex flex-wrap gap-2">
                      {stage.technologies.map((tech) => (
                        <li
                          key={tech}
                          className={`rounded-md border px-2.5 py-1 text-xs font-mono font-medium ${stage.badge}`}
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-6 text-xs text-[var(--ink-muted)]">
              Menyesuaikan kebutuhan proyek yang dikerjakan
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
