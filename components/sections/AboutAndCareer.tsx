"use client";

import { memo, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Briefcase, GraduationCap, MapPin, User } from "lucide-react";
import profileGlassesImg from "@/public/profile-glasses.jpg";
import { useLanguage } from "@/components/providers/LanguageProvider";
import type { SampleProject } from "@/lib/sample-projects";
import type { PortfolioMilestone } from "@/lib/projects-data";
import FolderShowcase from "@/components/sections/FolderShowcase";
import TechStackSection from "@/components/sections/TechStackSection";


const SPOTIFY_PLAYLIST_ID = "4dWDoT3WBviqWbXK2aX8Rr";
const SPOTIFY_EMBED_SRC = `https://open.spotify.com/embed/playlist/${SPOTIFY_PLAYLIST_ID}?utm_source=generator&theme=0`;

const SpotifyPlayerCard = memo(function SpotifyPlayerCard() {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    let lastStableY = window.scrollY;
    let lastUserIntentAt = 0;

    const markUserIntent = () => {
      lastUserIntentAt = Date.now();
    };

    const handleScroll = () => {
      const now = Date.now();
      const currentY = window.scrollY;
      const iframeEl = iframeRef.current;

      // Prevent Spotify cross-origin iframe from unexpectedly pulling the viewport up on track change
      if (
        iframeEl &&
        document.activeElement === iframeEl &&
        now - lastUserIntentAt > 500 &&
        Math.abs(currentY - lastStableY) > 20
      ) {
        const rect = iframeEl.getBoundingClientRect();
        const iframeNearViewport = rect.bottom >= 0 && rect.top <= window.innerHeight;
        if (iframeNearViewport || currentY < lastStableY) {
          window.scrollTo({ top: lastStableY, behavior: "instant" });
          return;
        }
      }

      lastStableY = currentY;
    };

    const intentEvents: (keyof WindowEventMap)[] = [
      "wheel",
      "touchmove",
      "touchstart",
      "pointerdown",
      "keydown",
      "hashchange",
    ];

    intentEvents.forEach((ev) => window.addEventListener(ev, markUserIntent, { passive: true }));
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      intentEvents.forEach((ev) => window.removeEventListener(ev, markUserIntent));
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <article
      data-no-lift="true"
      style={{ colorScheme: "dark", overflowAnchor: "none" }}
      className="rounded-2xl border border-[var(--border-hairline)] bg-[#121212] overflow-hidden shadow-sm flex flex-col min-h-[420px] lg:min-h-0"
    >
      <iframe
        ref={iframeRef}
        src={SPOTIFY_EMBED_SRC}
        title="Spotify Playlist Player"
        tabIndex={-1}
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="eager"
        style={{ colorScheme: "dark", overflowAnchor: "none" }}
        className="w-full h-full flex-1 min-h-[420px] border-0"
      />
    </article>
  );
});

const careerEntries = [
  {
    title: { id: "Full Stack Developer Intern", en: "Full Stack Developer Intern" },
    subtitle: {
      id: "PT Nusantara Digital Solusi (INTERN) — Januari 2026 – Sekarang",
      en: "PT Nusantara Digital Solusi (INTERN) — January 2026 – Present",
    },
    description: {
      id: "Mengembangkan fitur dashboard monitoring, integrasi REST API, serta pengelolaan basis data menggunakan Next.js, Golang, dan PostgreSQL dari sisi front-end hingga back-end.",
      en: "Developed monitoring dashboard features, REST API integrations, and database management using Next.js, Golang, and PostgreSQL across front-end and back-end.",
    },
    tags: ["Next.js", "Golang", "PostgreSQL", "Tailwind CSS"],
  },
  {
    title: { id: "Web Developer Intern", en: "Web Developer Intern" },
    subtitle: {
      id: "CV Karya Mandiri Teknologi (INTERN) — Mei 2025 – November 2025",
      en: "CV Karya Mandiri Teknologi (INTERN) — May 2025 – November 2025",
    },
    description: {
      id: "Membangun halaman katalog produk, sistem manajemen konten, dan layanan transaksi berbasis Laravel, PHP, serta MySQL untuk kebutuhan klien usaha lokal.",
      en: "Built product catalog pages, content management systems, and transaction flows with Laravel, PHP, and MySQL for local business clients.",
    },
    tags: ["Laravel", "PHP", "MySQL", "Blade"],
  },
  {
    title: { id: "Frontend Developer Intern", en: "Frontend Developer Intern" },
    subtitle: {
      id: "Studio Kreasi Web Surabaya (INTERN) — Juli 2024 – Desember 2024",
      en: "Studio Kreasi Web Surabaya (INTERN) — July 2024 – December 2024",
    },
    description: {
      id: "Menerjemahkan rancangan UI/UX menjadi komponen antarmuka responsif menggunakan React, TypeScript, dan Tailwind CSS serta melakukan optimasi tampilan seluler.",
      en: "Translated UI/UX designs into responsive interface components using React, TypeScript, and Tailwind CSS with mobile-first layout optimization.",
    },
    tags: ["React", "TypeScript", "Tailwind CSS"],
  },
  {
    title: { id: "Universitas Negeri Surabaya", en: "Universitas Negeri Surabaya" },
    subtitle: {
      id: "Fakultas Teknik — 2024 – Sekarang",
      en: "Faculty of Engineering — 2024 – Present",
    },
    description: {
      id: "Menempuh pendidikan di Fakultas Teknik sambil terus memperdalam rekayasa perangkat lunak modern, arsitektur full-stack, dan pengembangan aplikasi web yang berdampak.",
      en: "Pursuing undergraduate studies at the Faculty of Engineering while deepening modern software engineering, full-stack architecture, and impactful web development.",
    },
    tags: ["Full-Stack Developer", "Software Engineering"],
  },
];

export default function AboutAndCareer({
  projects,
  certificates = [],
  awards = [],
}: {
  projects: SampleProject[];
  certificates?: PortfolioMilestone[];
  awards?: PortfolioMilestone[];
}) {
  const { lang } = useLanguage();

  return (
    <>
      {/* About Me Bento Section */}
      <section
        id="tentang-saya"
        aria-labelledby="tentang-heading"
        className="scroll-mt-24 site-container py-20 sm:py-24 space-y-16"
      >
        <div className="space-y-1">
          <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.22em] text-[var(--ink-muted)]">
            {lang === "id" ? "KENALI SAYA" : "DISCOVER"}
          </p>
          <h2 id="tentang-heading" className="text-3xl sm:text-4xl font-bold text-[var(--ink-primary)]">
            {lang === "id" ? "Tentang Saya" : "About Me"}
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-5 items-stretch">
          {/* Left Column: Profile Card */}
          <article className="flex flex-col rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden shadow-sm">
            <div className="relative aspect-[4/5] w-full bg-[var(--bg-subtle)] overflow-hidden">
              <Image
                src={profileGlassesImg}
                alt="Muhammad Ibnu Wafdan"
                fill
                sizes="(max-width: 1024px) 100vw, 380px"
                className="object-cover object-top"
                priority
              />
            </div>
            <div className="p-5 sm:p-6 flex flex-col gap-4 flex-1 justify-between bg-[var(--bg-surface)]">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--ink-muted)] mb-1">
                  {lang === "id" ? "PROFIL PROFESIONAL" : "PROFESSIONAL PROFILE"}
                </p>
                <h3 className="text-lg font-bold text-[var(--ink-primary)]">Muhammad Ibnu Wafdan</h3>
                <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                  {lang === "id" ? "Dikenal sebagai Ibnu" : "Known as Ibnu"}
                </p>
              </div>

              <div className="pt-4 border-t border-[var(--border-hairline)] flex items-center justify-between gap-3 text-xs">
                <span className="font-mono uppercase tracking-wider text-[var(--ink-muted)]">
                  {lang === "id" ? "FOKUS INTI" : "CORE FOCUS"}
                </span>
                <span className="font-semibold text-[var(--ink-primary)]">Full-Stack Web Apps</span>
              </div>
            </div>
          </article>

          {/* Middle Column: Who Am I + Personal Information */}
          <div className="flex flex-col gap-5">
            <article className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 flex flex-col gap-3 shadow-sm">
              <div className="flex items-center gap-2.5 text-[var(--ink-primary)]">
                <User size={19} className="text-[var(--ink-secondary)] shrink-0" aria-hidden="true" />
                <h3 className="text-lg font-bold">
                  {lang === "id" ? "Siapa Saya" : "Who Am I"}
                </h3>
              </div>
              <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                {lang === "id"
                  ? "Saya seorang Full Stack Developer sekaligus mahasiswa Fakultas Teknik Universitas Negeri Surabaya. Saya fokus membangun aplikasi web yang rapi, responsif, dan terstruktur dari sisi antarmuka hingga pengelolaan data di backend."
                  : "I am a Full Stack Developer and an undergraduate student at the Faculty of Engineering, Universitas Negeri Surabaya. I focus on building clean, responsive, and structured web applications from frontend interfaces to backend data systems."}
              </p>
            </article>

            <article className="flex-1 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-sm">
              <div>
                <div className="flex items-center gap-2.5 text-[var(--ink-primary)] mb-3">
                  <Briefcase size={19} className="text-[var(--ink-secondary)] shrink-0" aria-hidden="true" />
                  <h3 className="text-lg font-bold">
                    {lang === "id" ? "Informasi Pribadi" : "Personal Information"}
                  </h3>
                </div>

                <dl className="divide-y divide-[var(--border-hairline)]">
                  <div className="py-2.5">
                    <dt className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[var(--ink-muted)]">
                      <User size={12} aria-hidden="true" />
                      <span>{lang === "id" ? "NAMA LENGKAP" : "FULL NAME"}</span>
                    </dt>
                    <dd className="text-sm font-semibold text-[var(--ink-primary)] mt-0.5">
                      Muhammad Ibnu Wafdan
                    </dd>
                  </div>

                  <div className="py-2.5">
                    <dt className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[var(--ink-muted)]">
                      <MapPin size={12} aria-hidden="true" />
                      <span>{lang === "id" ? "LOKASI SAAT INI" : "CURRENT LOCATION"}</span>
                    </dt>
                    <dd className="text-sm font-semibold text-[var(--ink-primary)] mt-0.5">
                      Surabaya, East Java, Indonesia
                    </dd>
                  </div>

                  <div className="py-2.5">
                    <dt className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[var(--ink-muted)]">
                      <Briefcase size={12} aria-hidden="true" />
                      <span>{lang === "id" ? "KETERSEDIAAN" : "AVAILABILITY"}</span>
                    </dt>
                    <dd className="text-sm font-semibold text-[var(--ink-primary)] mt-0.5">
                      Remote / Hybrid On-Site
                    </dd>
                  </div>

                  <div className="py-2.5">
                    <dt className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[var(--ink-muted)]">
                      <GraduationCap size={12} aria-hidden="true" />
                      <span>{lang === "id" ? "AKADEMIK" : "ACADEMIC"}</span>
                    </dt>
                    <dd className="text-sm font-semibold text-[var(--ink-primary)] mt-0.5">
                      Universitas Negeri Surabaya
                    </dd>
                  </div>
                </dl>
              </div>

              <Link
                href="/#kontak"
                className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-4 py-2.5 text-sm font-semibold text-[var(--ink-primary)] hover:border-[var(--accent)] transition-colors"
              >
                <span>{lang === "id" ? "Mulai Kolaborasi" : "Start a Collaboration"}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </article>
          </div>

          {/* Right Column: Spotify Playlist Embed */}
          <SpotifyPlayerCard />
        </div>
      </section>

      {/* Experience & Education Timeline */}
      <section
        id="pengalaman"
        aria-labelledby="pengalaman-heading"
        className="scroll-mt-24 site-container py-16 sm:py-20 space-y-10"
      >
        <div className="max-w-xl space-y-2">
          <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.22em] text-[var(--ink-muted)]">
            {lang === "id" ? "JEJAK KARIER" : "CAREER PATH"}
          </p>
          <h2 id="pengalaman-heading" className="text-3xl sm:text-4xl font-bold text-[var(--ink-primary)]">
            {lang === "id" ? "Pengalaman Pendidikan & Kerja" : "Education & Work Experience"}
          </h2>
          <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
            {lang === "id"
              ? "Jejak akademik dan profesional yang membentuk pendekatan rekayasa saya hari ini."
              : "Academic and professional milestones shaping my engineering approach today."}
          </p>
        </div>

        <ol className="relative border-l border-[var(--border-strong)] ml-2 pl-7 sm:pl-9 space-y-6">
          {careerEntries.map((entry) => (
            <li key={entry.title.en} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[33px] sm:-left-[41px] top-6 h-2.5 w-2.5 rounded-full bg-[var(--ink-primary)] ring-4 ring-[var(--bg-canvas)]"
              />
              <article className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-7 space-y-3 shadow-sm">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-[var(--ink-primary)]">
                    {entry.title[lang]}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--ink-muted)] mt-0.5">{entry.subtitle[lang]}</p>
                </div>

                <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
                  {entry.description[lang]}
                </p>

                <ul className="flex flex-wrap gap-2 pt-1">
                  {entry.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3.5 py-1 text-xs font-medium text-[var(--ink-secondary)]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>

        {/* 3 Interactive Folder Cards */}
        <FolderShowcase
          projects={projects}
          certificates={certificates}
          awards={awards}
        />
      </section>

      {/* Tech Stack Saya */}
      <TechStackSection />
    </>
  );
}
