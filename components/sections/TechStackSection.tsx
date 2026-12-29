"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";

interface TechItem {
  name: string;
  badge: string;
  color: string;
  bg: string;
}

interface TechCategory {
  title: { id: string; en: string };
  description: { id: string; en: string };
  items: TechItem[];
}

const techCategories: TechCategory[] = [
  {
    title: { id: "Frontend Ecosystem", en: "Frontend Ecosystem" },
    description: {
      id: "Antarmuka presisi, animasi halus, dan arsitektur komponen yang rapi.",
      en: "Precise interfaces, smooth animations, and clean component architecture.",
    },
    items: [
      { name: "React", badge: "⚛", color: "#0284c7", bg: "rgba(56,189,248,0.18)" },
      { name: "Next.js", badge: "N", color: "var(--ink-primary)", bg: "var(--bg-subtle)" },
      { name: "TypeScript", badge: "TS", color: "#2563eb", bg: "rgba(59,130,246,0.2)" },
      { name: "JavaScript", badge: "JS", color: "#ca8a04", bg: "rgba(250,204,21,0.22)" },
      { name: "Tailwind CSS", badge: "≈", color: "#0891b2", bg: "rgba(34,211,238,0.18)" },
      { name: "Bootstrap", badge: "B", color: "#7c3aed", bg: "rgba(167,139,250,0.2)" },
      { name: "Framer Motion", badge: "FM", color: "#2563eb", bg: "rgba(96,165,250,0.2)" },
      { name: "Redux / Zustand", badge: "◈", color: "#9333ea", bg: "rgba(168,85,247,0.18)" },
      { name: "Vite", badge: "⚡", color: "#d97706", bg: "rgba(245,158,11,0.2)" },
      { name: "HTML5 & CSS3", badge: "</>", color: "#ea580c", bg: "rgba(251,146,60,0.2)" },
    ],
  },
  {
    title: { id: "Backend & Runtimes", en: "Backend & Runtimes" },
    description: {
      id: "API cepat, logika server yang dapat diandalkan, dan arsitektur terukur.",
      en: "Fast APIs, reliable server logic, and scalable backend architecture.",
    },
    items: [
      { name: "Node.js", badge: "JS", color: "#16a34a", bg: "rgba(74,222,128,0.2)" },
      { name: "Express.js", badge: "ex", color: "var(--ink-primary)", bg: "var(--bg-subtle)" },
      { name: "Golang", badge: "Go", color: "#0891b2", bg: "rgba(34,211,238,0.2)" },
      { name: "PHP", badge: "PHP", color: "#4f46e5", bg: "rgba(129,140,248,0.2)" },
      { name: "Laravel", badge: "L", color: "#dc2626", bg: "rgba(248,113,113,0.2)" },
      { name: "Python", badge: "Py", color: "#2563eb", bg: "rgba(59,130,246,0.2)" },
      { name: "NestJS", badge: "N", color: "#e11d48", bg: "rgba(244,63,94,0.18)" },
      { name: "REST & GraphQL", badge: "API", color: "#059669", bg: "rgba(52,211,153,0.2)" },
    ],
  },
  {
    title: { id: "Basis Data & ORM", en: "Databases & ORM" },
    description: {
      id: "Pemodelan data relasional dan NoSQL dengan query yang dioptimalkan.",
      en: "Relational and NoSQL data modeling with optimized queries.",
    },
    items: [
      { name: "PostgreSQL", badge: "PG", color: "#2563eb", bg: "rgba(96,165,250,0.2)" },
      { name: "MySQL", badge: "SQL", color: "#0284c7", bg: "rgba(56,189,248,0.18)" },
      { name: "MongoDB", badge: "M", color: "#16a34a", bg: "rgba(74,222,128,0.2)" },
      { name: "Supabase", badge: "⚡", color: "#059669", bg: "rgba(52,211,153,0.2)" },
      { name: "Prisma ORM", badge: "▲", color: "var(--ink-primary)", bg: "var(--bg-subtle)" },
      { name: "Redis", badge: "◈", color: "#dc2626", bg: "rgba(248,113,113,0.2)" },
      { name: "Firebase", badge: "FB", color: "#d97706", bg: "rgba(245,158,11,0.2)" },
      { name: "SQLite", badge: "DB", color: "#0369a1", bg: "rgba(14,165,233,0.18)" },
    ],
  },
  {
    title: { id: "DevOps & Infrastruktur", en: "DevOps & Infrastructure" },
    description: {
      id: "Git workflow, API testing, container, dan orkestrasi deployment.",
      en: "Git workflows, API testing, containers, and deployment orchestration.",
    },
    items: [
      { name: "Git", badge: "⎇", color: "#e11d48", bg: "rgba(251,113,133,0.2)" },
      { name: "GitHub", badge: "GH", color: "var(--ink-primary)", bg: "var(--bg-subtle)" },
      { name: "Postman API", badge: "PM", color: "#ea580c", bg: "rgba(251,146,60,0.2)" },
      { name: "Docker", badge: "🐳", color: "#0284c7", bg: "rgba(56,189,248,0.2)" },
      { name: "Vercel", badge: "▲", color: "var(--ink-primary)", bg: "var(--bg-subtle)" },
      { name: "Linux / CLI", badge: ">_", color: "#65a30d", bg: "rgba(163,230,53,0.2)" },
      { name: "Nginx", badge: "NG", color: "#15803d", bg: "rgba(34,197,94,0.18)" },
      { name: "GitHub Actions", badge: "CI", color: "#2563eb", bg: "rgba(59,130,246,0.2)" },
    ],
  },
];

export default function TechStackSection() {
  const { lang } = useLanguage();

  return (
    <section
      id="keahlian"
      aria-labelledby="techstack-heading"
      className="scroll-mt-24 site-container py-16 sm:py-24 space-y-14"
    >
      <div className="space-y-2">
        <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.22em] text-[var(--ink-muted)]">
          {lang === "id" ? "KEAHLIAN & PERANGKAT" : "SKILLS & TOOLS"}
        </p>
        <h2 id="techstack-heading" className="text-3xl sm:text-5xl font-bold text-[var(--ink-primary)]">
          {lang === "id" ? "Tech Stack Saya" : "My Tech Stack"}
        </h2>
      </div>

      <div className="space-y-14">
        {techCategories.map((cat) => (
          <div
            key={cat.title.en}
            className="grid md:grid-cols-[260px_1fr] gap-6 lg:gap-10 items-start"
          >
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-[var(--ink-primary)]">
                {cat.title[lang]}
              </h3>
              <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
                {cat.description[lang]}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {cat.items.map((tech) => (
                <div
                  key={tech.name}
                  className="group rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 flex flex-col items-center justify-center gap-2.5 text-center transition-all duration-200 hover:-translate-y-1 hover:scale-[1.03] hover:border-[var(--border-strong)] shadow-sm"
                >
                  <span
                    aria-hidden="true"
                    className="h-10 w-10 rounded-xl flex items-center justify-center font-mono text-sm font-extrabold transition-transform duration-200 group-hover:scale-110"
                    style={{ color: tech.color, backgroundColor: tech.bg }}
                  >
                    {tech.badge}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-[var(--ink-primary)] leading-tight">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
