import { Server, Shield, Zap } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tentang Saya | Muhammad Ibnu Wafdan",
  description: "Latar belakang profesional dan fokus keahlian",
};

const features = [
  {
    title: "System Architecture",
    description: "Merancang arsitektur backend yang scalable, tangguh, dan efisien menggunakan microservices atau modular monolith sesuai kebutuhan bisnis.",
    icon: <Server className="w-7 h-7 sm:w-8 sm:h-8 text-[var(--color-primary)]" />,
  },
  {
    title: "Security First",
    description: "Menerapkan praktik keamanan terbaik untuk melindungi integritas data dan mencegah kerentanan aplikasi dari tingkat server hingga frontend.",
    icon: <Shield className="w-7 h-7 sm:w-8 sm:h-8 text-[var(--color-primary)]" />,
  },
  {
    title: "Performance Tuning",
    description: "Optimalisasi query database, caching strategi, dan pengurangan bundle size untuk memberikan waktu respons aplikasi yang secepat kilat.",
    icon: <Zap className="w-7 h-7 sm:w-8 sm:h-8 text-[var(--color-primary)]" />,
  },
];

export default function TentangSayaPage() {
  return (
    <div className="site-container py-12 sm:py-16">
      <div className="flex flex-col items-start mb-12 sm:mb-16 text-left">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
          Tentang <span className="text-[var(--color-primary)] text-glow">Saya</span>
        </h1>
        <div className="w-20 sm:w-24 h-1 bg-[var(--color-primary)] rounded-full mb-6 sm:mb-8" />

        <p className="text-base sm:text-lg text-slate-400 max-w-3xl leading-relaxed">
          Sebagai seorang <strong className="text-[var(--color-foreground)]">Principal Full-Stack Software Engineer</strong> dan{" "}
          <strong className="text-[var(--color-foreground)]">Database Architect</strong>, saya berdedikasi untuk menjembatani antara desain UI/UX yang elegan dengan infrastruktur backend yang solid. Berpengalaman luas dalam memimpin inisiatif transformasi digital, saya fokus pada pengiriman produk perangkat lunak bernilai tinggi, aman, dan berkinerja maksimal.
        </p>
      </div>

      {/* Feature Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-8 sm:mt-12 mb-16 sm:mb-20">
        {features.map((feature, idx) => (
          <div
            key={idx}
            className="group flex flex-col p-6 sm:p-8 bg-[var(--color-card-bg)] border border-[var(--color-card-border)] rounded-2xl transition-all duration-300 hover:-translate-y-2 hover:border-[var(--color-primary)] hover:glow-cyan"
          >
            <div className="mb-5 sm:mb-6 p-3 sm:p-4 rounded-xl bg-[var(--color-secondary-soft)] border border-[var(--color-secondary)]/20 w-fit group-hover:scale-110 transition-transform">
              {feature.icon}
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-[var(--color-foreground)] mb-2 sm:mb-3">{feature.title}</h3>
            <p className="text-slate-400 leading-relaxed text-sm">{feature.description}</p>
          </div>
        ))}
      </div>

      {/* Collaboration Timeline */}
      <div className="mb-16 sm:mb-20">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-[var(--color-foreground)]">
          <span className="text-[var(--color-primary)]">Collaboration</span> Timeline
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <div className="rounded-2xl border border-[var(--color-card-border)] bg-[var(--color-card-bg)] p-6 sm:p-7">
            <span className="block w-10 h-1 rounded-full bg-[var(--color-primary)] mb-5" />
            <h3 className="text-2xl sm:text-3xl font-bold text-[var(--color-foreground)]">2026</h3>
            <p className="text-slate-400 mt-3 text-sm sm:text-base leading-relaxed">Optimalisasi Frontend & peningkatan metrik Core Web Vitals melalui Next.js.</p>
          </div>

          <div className="rounded-2xl border border-[var(--color-card-border)] bg-[var(--color-card-bg)] p-6 sm:p-7">
            <span className="block w-10 h-1 rounded-full bg-[var(--color-secondary)] mb-5" />
            <h3 className="text-2xl sm:text-3xl font-bold text-[var(--color-foreground)]">2025</h3>
            <p className="text-slate-400 mt-3 text-sm sm:text-base leading-relaxed">Integrasi API Pihak Ketiga & Payment Gateway.</p>
          </div>

          <div className="rounded-2xl border border-[var(--color-card-border)] bg-[var(--color-card-bg)] p-6 sm:p-7">
            <span className="block w-10 h-1 rounded-full bg-[var(--color-accent)] mb-5" />
            <h3 className="text-2xl sm:text-3xl font-bold text-[var(--color-foreground)]">2024</h3>
            <p className="text-slate-400 mt-3 text-sm sm:text-base leading-relaxed">Inisiasi Arsitektur Microservices.</p>
          </div>

        </div>
      </div>

      {/* Di Luar Layar */}
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-[var(--color-foreground)]">
          Di Luar <span className="text-[var(--color-primary)]">Layar</span>
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <div className="p-5 sm:p-6 bg-[var(--color-card-bg)] border border-[var(--color-card-border)] rounded-2xl">
            <h3 className="text-lg sm:text-xl font-bold text-[var(--color-foreground)] mb-2 sm:mb-3 flex items-center gap-2">
              <span className="text-[var(--color-primary)]">#</span> Open Source
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Berkontribusi aktif pada repositori Open Source, membantu memperbaiki bug, dan mengembangkan fitur untuk alat-alat yang digunakan oleh jutaan developer di seluruh dunia.
            </p>
          </div>

          <div className="p-5 sm:p-6 bg-[var(--color-card-bg)] border border-[var(--color-card-border)] rounded-2xl">
            <h3 className="text-lg sm:text-xl font-bold text-[var(--color-foreground)] mb-2 sm:mb-3 flex items-center gap-2">
              <span className="text-[var(--color-primary)]">#</span> Tech Blog
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Penulis aktif di platform seperti Medium dan Dev.to, membagikan wawasan mendalam tentang arsitektur sistem, best practices, dan tren terbaru di industri software engineering.
            </p>
          </div>

          <div className="p-5 sm:p-6 bg-[var(--color-card-bg)] border border-[var(--color-card-border)] rounded-2xl">
            <h3 className="text-lg sm:text-xl font-bold text-[var(--color-foreground)] mb-2 sm:mb-3 flex items-center gap-2">
              <span className="text-[var(--color-primary)]">#</span> Cloud Native
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Secara konstan mengeksplorasi infrastruktur Cloud Native, bereksperimen dengan metodologi orkestrasi, edge deployment, dan arsitektur serverless generasi terbaru.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
