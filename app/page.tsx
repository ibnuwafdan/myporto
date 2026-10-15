import { ArrowRight, Mail } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex-1 w-full relative overflow-hidden flex flex-col justify-center min-h-[calc(100vh-4rem)] py-12 sm:py-16">
      {/* Background abstract gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[var(--color-primary-glow)] rounded-full blur-[120px] opacity-30 pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-[var(--color-secondary-glow)] rounded-full blur-[100px] opacity-30 pointer-events-none" />

      <div className="site-container grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-12 2xl:gap-20 items-center z-10">

        {/* Left Content */}
        <div className="flex flex-col gap-5 sm:gap-6 text-center lg:text-left order-2 lg:order-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-accent-soft)] border border-[var(--color-accent)]/40 w-fit mx-auto lg:mx-0">
            <span className="w-2 h-2 rounded-full bg-[var(--color-primary)]" />
            <span className="text-xs font-medium text-slate-300">Terbuka untuk peluang baru</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            Halo, saya <br />
            <span className="text-[var(--color-primary)] text-glow">Muhammad Ibnu Wafdan</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            <span className="text-slate-200 font-medium">Junior Software Developer</span> yang berfokus pada pengembangan website. Senang membuat tampilan yang responsif, rapi, dan mudah digunakan.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-2 sm:mt-4 justify-center lg:justify-start">
            <Link
              href="/proyek"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[var(--color-primary)] text-[var(--color-primary-foreground)] font-semibold transition-all hover:glow-cyan hover:-translate-y-1 text-sm sm:text-base"
            >
              <ArrowRight size={18} />
              Lihat Proyek
            </Link>

            <Link
              href="/kontak"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-transparent border-2 border-[var(--color-secondary)] text-[var(--color-secondary)] font-semibold transition-all hover:bg-[var(--color-secondary-soft)] hover:text-[var(--color-secondary)] text-sm sm:text-base"
            >
              Hubungi Saya
              <Mail size={18} />
            </Link>
          </div>

          {/* Profile metrics */}
          <div className="grid grid-cols-1 gap-3 border-t border-[var(--color-card-border)] pt-6 sm:mt-4 sm:grid-cols-3 sm:gap-4 sm:pt-8">
            {[
              { number: "5+", title: "Tahun Pengalaman" },
              { number: "20+", title: "Klien Global" },
              { number: "100+", title: "Jejaring Profesional" },
            ].map((metric) => (
              <div
                key={metric.title}
                className="rounded-2xl border border-[var(--color-card-border)] bg-[var(--color-card-bg)] p-4 shadow-sm transition-colors hover:border-[var(--color-primary)]/50 sm:p-4"
              >
                <span className="block text-2xl font-bold text-[var(--color-foreground)] sm:text-3xl">{metric.number}</span>
                <span className="mt-1 block text-xs leading-relaxed text-slate-500 sm:text-sm">{metric.title}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Content - Profile Image */}
        <div className="flex justify-center lg:justify-end relative order-1 lg:order-2">
          <div className="relative w-[220px] h-[280px] sm:w-[280px] sm:h-[360px] md:w-[340px] md:h-[430px] lg:w-[380px] lg:h-[480px] 2xl:w-[440px] 2xl:h-[540px] rounded-2xl border border-[var(--color-primary)]/50 bg-[var(--color-card-bg)] backdrop-blur-sm p-3 sm:p-4 overflow-hidden glow-cyan group hover:-translate-y-2 transition-transform duration-500 ease-out">
            <div className="absolute inset-0 bg-gradient-to-t from-[#28352e] via-transparent to-transparent z-10 opacity-50" />

            <div className="w-full h-full rounded-xl bg-slate-800 flex items-center justify-center overflow-hidden relative">
              <Image
                src="/profile-portrait-final.png"
                alt="Muhammad Ibnu Wafdan"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 640px) 220px, (max-width: 768px) 280px, (max-width: 1024px) 340px, (max-width: 1536px) 380px, 440px"
                fill
                unoptimized
                priority
              />
            </div>

          </div>
        </div>

      </div>

      {/* Major Highlight & Current Focus */}
      <div className="site-container mt-16 sm:mt-24 mb-8 sm:mb-12 z-10 relative">
        <div className="grid md:grid-cols-3 gap-6 sm:gap-8">

          {/* Learning Highlight */}
          <div className="md:col-span-2 relative group rounded-2xl border border-[var(--color-card-border)] bg-[var(--color-card-bg)] p-6 sm:p-8 overflow-hidden shadow-sm hover:border-[var(--color-primary)]/50 transition-colors">
            <div aria-hidden="true" className="absolute top-0 right-0 w-48 h-48 bg-[var(--color-primary-soft)] rounded-full blur-[70px] opacity-70 group-hover:opacity-90 transition-opacity" />
            <div className="relative z-10">
              <div className="inline-block px-3 py-1 mb-4 rounded-full bg-[var(--color-primary-soft)] border border-[var(--color-primary)]/20 text-[var(--color-primary)] text-xs font-bold tracking-wider uppercase">
                Fokus Belajar
              </div>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[var(--color-foreground)] mb-3 sm:mb-4">
                Mengenal AI untuk Pengembangan Web
              </h2>
              <p className="text-slate-500 leading-relaxed text-sm sm:text-base max-w-2xl">
                Saat ini saya sedang mempelajari dasar kecerdasan buatan dan mencoba memahami bagaimana teknologi AI bisa menjadi fitur yang bermanfaat di website, dimulai dari eksperimen kecil dan proyek latihan.
              </p>
            </div>
          </div>

          {/* Learning Plan */}
          <div className="md:col-span-1 relative overflow-hidden rounded-2xl border border-[var(--color-card-border)] bg-[var(--color-card-bg)] p-6 shadow-sm sm:p-8 flex flex-col justify-center">
            <div aria-hidden="true" className="absolute right-0 top-0 h-24 w-24 rounded-full bg-[var(--color-primary-soft)]/80 blur-2xl" />
            <div className="relative">
              <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--color-primary)]/20 bg-[var(--color-primary-soft)] px-3 py-1 text-xs font-semibold text-[var(--color-primary)]">
                Langkah berikutnya
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-[var(--color-foreground)] mb-3 sm:mb-4">
                Rencana Belajar
            </h3>
              <ul className="space-y-3 text-sm text-slate-500">
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--color-primary)]" aria-hidden="true" />
                  Memahami dasar AI dan penggunaan prompt
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--color-primary)]" aria-hidden="true" />
                  Mencoba integrasi API AI secara sederhana
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--color-primary)]" aria-hidden="true" />
                  Membuat fitur kecil dan mengevaluasi hasilnya
                </li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
