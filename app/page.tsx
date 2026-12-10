import {
  ArrowRight,
  Award,
  BookOpen,
  Code2,
  Compass,
  Database,
  Layout,
  Mail,
  Radar,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";
import prisma from "@/lib/prisma";
import { readProjectsJson } from "@/lib/projects-data";
import FloatingProfile from "@/components/sections/FloatingProfile";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ContactSection from "@/components/sections/ContactSection";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Beranda",
  description:
    "Portofolio Muhammad Ibnu Wafdan, Junior Software Developer yang mengerjakan website responsif dengan Next.js, TypeScript, dan Tailwind CSS.",
  openGraph: {
    title: "Beranda | Muhammad Ibnu Wafdan",
    description:
      "Portofolio Muhammad Ibnu Wafdan, Junior Software Developer yang mengerjakan website responsif dengan Next.js, TypeScript, dan Tailwind CSS.",
    url: "/",
  },
};

const principles = [
  {
    title: "Antarmuka Responsif",
    description:
      "Menjaga tampilan tetap rapi di layar ponsel maupun desktop, mulai dari ukuran huruf, jarak antar elemen, sampai kontras warna.",
    icon: Layout,
    tag: "Frontend",
  },
  {
    title: "Struktur Kode Teratur",
    description:
      "Memecah halaman menjadi komponen kecil dengan tipe TypeScript yang jelas supaya mudah dirawat ketika ada perubahan fitur.",
    icon: Code2,
    tag: "TypeScript",
  },
  {
    title: "Belajar Lewat Praktik",
    description:
      "Setiap teknologi baru langsung dicoba ke studi kasus kecil, dari rancangan tampilan sampai koneksi database PostgreSQL.",
    icon: Sparkles,
    tag: "Eksplorasi",
  },
];

const timeline = [
  {
    year: "2026",
    badge: "Saat Ini",
    title: "Next.js, Prisma, & PostgreSQL",
    desc: "Membangun portofolio dengan App Router, Prisma ORM, dan PostgreSQL, termasuk validasi form kontak dan optimasi aset.",
  },
  {
    year: "2025",
    badge: "Pendalaman",
    title: "TypeScript & Proyek UMKM",
    desc: "Mendalami TypeScript dan Tailwind CSS sambil membuat berbagai studi kasus katalog produk, profil usaha, dan landing page.",
  },
  {
    year: "2024",
    badge: "Awal Mula",
    title: "Fondasi Web Development",
    desc: "Memulai dari dasar HTML5, CSS Grid dan Flexbox, logika JavaScript, hingga pengenalan komponen interaktif dengan React.",
  },
];

const interests = [
  {
    icon: Compass,
    title: "Baca Dokumentasi & Uji Coba",
    desc: "Mempelajari dokumentasi resmi framework baru lalu langsung membuat prototipe kecil di waktu luang.",
  },
  {
    icon: BookOpen,
    title: "Diskusi & Referensi",
    desc: "Mengikuti forum developer web dan melihat bagaimana tim lain memecahkan masalah tata letak maupun performa.",
  },
  {
    icon: Award,
    title: "Uji di Studi Kasus Nyata",
    desc: "Mengubah teori menjadi halaman yang benar-benar bisa dibuka dan dicek responsivitasnya di berbagai ukuran layar.",
  },
];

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

export default async function Home() {
  const [skillCategories, initialProjects] = await Promise.all([
    getSkillCategories(),
    readProjectsJson(),
  ]);

  return (
    <div className="flex-1 w-full">
      {/* ═══════════════════════════════════════
          1. Beranda / Hero
      ═══════════════════════════════════════ */}
      <section id="beranda" className="scroll-mt-16 site-container py-12 sm:py-16 lg:py-20">
        <div className="grid lg:grid-cols-[1.25fr_0.75fr] gap-10 lg:gap-14 items-center">
          <div className="anim-hero-reveal flex flex-col gap-6 order-2 lg:order-1 bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-6 sm:p-8">
            <div className="inline-flex items-center gap-2.5 text-sm font-medium text-[var(--accent-hover)] w-fit">
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" aria-hidden="true" />
              <span>Terbuka untuk peluang baru</span>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-mono text-[var(--periwinkle)]">
                Junior Software Developer
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold text-[var(--ink-primary)] leading-[1.08]">
                Membangun website yang rapi, responsif, dan nyaman dipakai.
              </h1>
            </div>

            <p className="text-base sm:text-lg text-[var(--ink-secondary)] max-w-[58ch] leading-relaxed">
              Saya <strong className="font-semibold text-[var(--ink-primary)]">Muhammad Ibnu Wafdan</strong>, Junior Software Developer di Indonesia yang sehari-hari mengerjakan antarmuka web dengan Next.js, TypeScript, dan Tailwind CSS.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/#proyek"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[var(--accent)] text-[var(--accent-foreground)] font-semibold text-sm sm:text-base hover:bg-[var(--accent-hover)] transition-colors"
              >
                <span>Jelajahi proyek</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>

              <Link
                href="/#kontak"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] font-semibold text-sm sm:text-base hover:bg-[var(--bg-subtle)] transition-colors"
              >
                <Mail size={17} aria-hidden="true" />
                <span>Hubungi saya</span>
              </Link>
            </div>
          </div>

          <FloatingProfile />
        </div>
      </section>

      {/* ═══════════════════════════════════════
          2. Tentang Saya
      ═══════════════════════════════════════ */}
      <section
        id="tentang-saya"
        aria-labelledby="tentang-heading"
        className="scroll-mt-16 border-t border-[var(--border-hairline)] py-16 sm:py-20"
      >
        <div className="site-container space-y-12">
          <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-6 sm:p-8">
            <p className="text-sm font-mono text-[var(--periwinkle)] mb-2">
              Profil &amp; Perjalanan
            </p>
            <h2 id="tentang-heading" className="text-3xl sm:text-4xl font-bold text-[var(--ink-primary)] mb-4">
              Tentang Saya
            </h2>
            <p className="text-base text-[var(--ink-secondary)] leading-relaxed max-w-[65ch]">
              Saya mulai belajar web dari HTML dan CSS polos pada 2024, lalu berlanjut ke ekosistem Next.js dan TypeScript untuk membangun tampilan yang terstruktur serta mudah dirawat.
            </p>
          </div>

          {/* Prinsip Kerja */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {principles.map((item) => {
              const IconComp = item.icon;
              return (
                <article
                  key={item.title}
                  className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-6 sm:p-7"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="p-2.5 rounded-lg bg-[var(--accent-soft)] text-[var(--accent-hover)]">
                      <IconComp size={20} aria-hidden="true" />
                    </div>
                    <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-[var(--periwinkle-soft)] text-[var(--periwinkle)]">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[var(--ink-primary)] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Linimasa Belajar */}
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-[var(--ink-primary)] mb-6">
              Perjalanan belajar
            </h3>
            <ol className="relative border-l border-[var(--border-strong)] ml-3 pl-7 sm:pl-10 space-y-6">
              {timeline.map((step) => (
                <li key={step.year} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[33px] sm:-left-[45px] top-6 w-2.5 h-2.5 rounded-full bg-[var(--accent)] ring-4 ring-[var(--bg-canvas)]"
                  />
                  <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-6">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <span className="text-xl font-bold font-mono text-[var(--ink-primary)]">
                        {step.year}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-md bg-[var(--accent-soft)] text-[var(--accent-hover)] text-xs font-semibold">
                        {step.badge}
                      </span>
                    </div>
                    <h4 className="text-base sm:text-lg font-bold text-[var(--ink-primary)] mb-1.5">
                      {step.title}
                    </h4>
                    <p className="text-sm text-[var(--ink-secondary)] leading-relaxed max-w-[65ch]">
                      {step.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Aktivitas */}
          <div className="grid sm:grid-cols-3 gap-6">
            {interests.map((habit) => {
              const IconC = habit.icon;
              return (
                <article
                  key={habit.title}
                  className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-6"
                >
                  <div className="w-10 h-10 rounded-lg bg-[var(--periwinkle-soft)] text-[var(--periwinkle)] flex items-center justify-center mb-4">
                    <IconC size={20} aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-[var(--ink-primary)] mb-2">
                    {habit.title}
                  </h3>
                  <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {habit.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          3. Keahlian & Teknologi
      ═══════════════════════════════════════ */}
      <section
        id="keahlian"
        aria-labelledby="keahlian-heading"
        className="scroll-mt-16 border-t border-[var(--border-hairline)] py-16 sm:py-20"
      >
        <div className="site-container space-y-12">
          <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-6 sm:p-8">
            <p className="text-sm font-mono text-[var(--periwinkle)] mb-2">
              Keahlian Teknis
            </p>
            <h2 id="keahlian-heading" className="text-3xl sm:text-4xl font-bold text-[var(--ink-primary)] mb-3">
              Teknologi &amp; Perangkat
            </h2>
            <p className="text-base text-[var(--ink-secondary)] leading-relaxed max-w-[65ch]">
              Daftar teknologi dan perangkat yang saya gunakan saat membangun serta menguji antarmuka web.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {skillCategories.map((category, idx) => (
              <article
                key={idx}
                className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6 pb-4 border-b border-[var(--border-hairline)]">
                    <h3 className="text-lg font-bold text-[var(--ink-primary)]">
                      {category.category_name}
                    </h3>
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

          <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-6 items-stretch">
            {/* Alat Kerja */}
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

            {/* Radar Teknologi */}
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
        </div>
      </section>

      {/* ═══════════════════════════════════════
          4. Proyek
      ═══════════════════════════════════════ */}
      <ProjectsSection initialProjects={initialProjects} />

      {/* ═══════════════════════════════════════
          5. Kontak
      ═══════════════════════════════════════ */}
      <ContactSection />
    </div>
  );
}
