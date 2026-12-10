import { Layout, Code2, Sparkles, BookOpen, Compass, Award, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Tentang Saya",
  description:
    "Latar belakang dan perjalanan belajar Muhammad Ibnu Wafdan dalam membangun aplikasi web dengan Next.js, TypeScript, dan Tailwind CSS.",
  openGraph: {
    title: "Tentang Saya | Muhammad Ibnu Wafdan",
    description:
      "Latar belakang dan perjalanan belajar Muhammad Ibnu Wafdan dalam membangun aplikasi web dengan Next.js, TypeScript, dan Tailwind CSS.",
    url: "/tentang-saya",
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

export default function TentangSayaPage() {
  return (
    <div className="site-container py-12 sm:py-16 lg:py-20">
      {/* Header Intro */}
      <header className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-6 sm:p-8 anim-hero-reveal">
        <p className="text-sm font-mono text-[var(--periwinkle)] mb-3">
          Profil &amp; Perjalanan
        </p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--ink-primary)] mb-5 leading-[1.12]">
          Tentang Saya
        </h1>
        <p className="text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed max-w-[65ch]">
          Saya <strong className="font-semibold text-[var(--ink-primary)]">Muhammad Ibnu Wafdan</strong>, Junior Software Developer yang mulai belajar web dari HTML dan CSS polos pada 2024, lalu berlanjut ke Next.js dan TypeScript.
        </p>
      </header>

      {/* Principles Section */}
      <section className="py-12 sm:py-16 border-b border-[var(--border-hairline)]" aria-labelledby="prinsip-heading">
        <div className="mb-8">
          <h2 id="prinsip-heading" className="text-2xl sm:text-3xl font-bold text-[var(--ink-primary)]">
            Prinsip kerja
          </h2>
          <p className="text-sm text-[var(--ink-muted)] mt-1">
            Hal yang saya jaga saat menyusun tampilan dan menulis kode.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {principles.map((item) => {
            const IconComp = item.icon;
            return (
              <article
                key={item.title}
                className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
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
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-12 sm:py-16 border-b border-[var(--border-hairline)]" aria-labelledby="timeline-heading">
        <div className="mb-10">
          <h2 id="timeline-heading" className="text-2xl sm:text-3xl font-bold text-[var(--ink-primary)]">
            Perjalanan belajar
          </h2>
          <p className="text-sm sm:text-base text-[var(--ink-muted)] mt-1.5 max-w-[60ch]">
            Tahapan belajar dan proyek yang dikerjakan dari tahun ke tahun.
          </p>
        </div>

        <ol className="relative border-l border-[var(--border-strong)] ml-3 pl-7 sm:pl-10 space-y-8">
          {timeline.map((step) => (
            <li key={step.year} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[33px] sm:-left-[45px] top-6 w-2.5 h-2.5 rounded-full bg-[var(--accent)] ring-4 ring-[var(--bg-canvas)]"
              />
              <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-6 sm:p-7">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <span className="text-xl sm:text-2xl font-bold font-mono text-[var(--ink-primary)]">
                    {step.year}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md bg-[var(--accent-soft)] text-[var(--accent-hover)] text-xs font-semibold">
                    {step.badge}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[var(--ink-primary)] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed max-w-[65ch]">
                  {step.desc}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Habits & CTA */}
      <section className="pt-12 sm:pt-16" aria-labelledby="habits-heading">
        <div className="mb-8">
          <h2 id="habits-heading" className="text-2xl sm:text-3xl font-bold text-[var(--ink-primary)]">
            Kebiasaan belajar
          </h2>
        </div>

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
                <h3 className="text-base sm:text-lg font-bold text-[var(--ink-primary)] mb-2">
                  {habit.title}
                </h3>
                <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                  {habit.desc}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-10 p-6 sm:p-8 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-[var(--ink-primary)]">
              Lihat daftar proyek
            </h3>
            <p className="text-sm text-[var(--ink-muted)] mt-1">
              Studi kasus dan eksplorasi tampilan tersedia di halaman Proyek.
            </p>
          </div>
          <Link
            href="/proyek"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[var(--accent)] text-[var(--accent-foreground)] text-sm font-semibold hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap"
          >
            <span>Jelajahi proyek</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
