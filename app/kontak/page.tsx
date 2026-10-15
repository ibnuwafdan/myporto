"use client";

import { useState } from "react";
import { ArrowRight, Code, Briefcase, Send, Mail, Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { getSocialProfileUrl } from "@/lib/external-links";

const socialLinks = [
  {
    name: "LinkedIn",
    href: getSocialProfileUrl(process.env.NEXT_PUBLIC_LINKEDIN_URL, "linkedin.com"),
    description: "Koneksi Profesional",
    icon: Briefcase,
  },
  {
    name: "GitHub",
    href: getSocialProfileUrl(process.env.NEXT_PUBLIC_GITHUB_URL, "github.com"),
    description: "Eksplorasi Kode",
    icon: Code,
  },
];

export default function KontakPage() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
        setErrorMsg(data.error || "Gagal mengirim pesan.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Gagal mengirim pesan. Periksa koneksi internet Anda.");
    }
  };

  return (
    <div className="site-container py-12 sm:py-16">
      <div className="text-center mb-10 sm:mb-16">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
          Mari <span className="text-[var(--color-primary)] text-glow">Berkolaborasi</span>
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
          Punya ide proyek, peluang kerja sama, atau sekadar ingin berdiskusi soal arsitektur sistem? Jangan ragu untuk menghubungi saya.
        </p>
      </div>

      <div className="grid lg:grid-cols-5 gap-8 lg:gap-8 items-start">

        {/* Left Side - Contact Info */}
        <div className="lg:col-span-2 flex flex-col gap-6 sm:gap-8">
          <div className="bg-[var(--color-card-bg)] border border-[var(--color-card-border)] rounded-2xl p-6 sm:p-8">
            <h3 className="text-xl font-bold text-[var(--color-foreground)] mb-6">Informasi Kontak</h3>

            <div className="space-y-5">
              <a href="mailto:ibnuwafdan087@gmail.com" className="flex items-center gap-4 text-slate-300 hover:text-[var(--color-primary)] transition-colors group">
                <div className="p-3 rounded-xl bg-[var(--color-secondary-soft)] group-hover:bg-[var(--color-accent-soft)] transition-colors flex-shrink-0">
                  <Mail size={20} className="text-[var(--color-secondary)] group-hover:text-[var(--color-primary)]" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-500 font-medium">Email</p>
                  <p className="font-medium text-sm sm:text-base break-all">ibnuwafdan087@gmail.com</p>
                </div>
              </a>

              {socialLinks.map(({ name, href, description, icon: Icon }) =>
                href ? (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 text-slate-300 hover:text-[var(--color-primary)] transition-colors group"
                  >
                    <div className="p-3 rounded-xl bg-[var(--color-secondary-soft)] group-hover:bg-[var(--color-accent-soft)] transition-colors flex-shrink-0">
                      <Icon size={20} className="text-[var(--color-secondary)] group-hover:text-[var(--color-primary)]" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 font-medium">{name}</p>
                      <p className="font-medium text-sm sm:text-base">{description}</p>
                    </div>
                  </a>
                ) : null,
              )}
            </div>
          </div>

          {/* Status Ketersediaan */}
          <div className="bg-[var(--color-card-bg)] border border-[var(--color-card-border)] rounded-2xl p-6 sm:p-8">
            <h3 className="text-xl font-bold text-[var(--color-foreground)] mb-6">Status Ketersediaan</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 bg-[var(--color-secondary-soft)] p-4 rounded-xl border border-[var(--color-secondary)]/25">
                <span className="w-3 h-3 rounded-full bg-[var(--color-secondary)] flex-shrink-0"></span>
                <span className="text-sm font-medium text-slate-200">Terbuka untuk Proyek/Freelance</span>
              </div>
              <div className="flex items-center gap-3 bg-[var(--color-accent-soft)] p-4 rounded-xl border border-[var(--color-accent)]/30">
                <span className="w-3 h-3 rounded-full bg-[var(--color-secondary)] flex-shrink-0"></span>
                <span className="text-sm font-medium text-slate-200">Menerima Tawaran Magang</span>
              </div>
              <div className="flex items-center gap-3 bg-[var(--color-primary-soft)] p-4 rounded-xl border border-[var(--color-primary)]/20">
                <span className="w-3 h-3 rounded-full bg-[var(--color-secondary)] flex-shrink-0"></span>
                <span className="text-sm font-medium text-slate-200">Terbuka untuk Peran Full-time</span>
              </div>
            </div>
          </div>

          <div className="bg-[var(--color-card-bg)] border border-[var(--color-card-border)] rounded-2xl p-6 sm:p-8">
            <h3 className="text-xl font-bold text-[var(--color-foreground)]">Alur Kolaborasi</h3>
            <p className="text-sm text-slate-400 mt-2 leading-relaxed">
              Langkah awal yang jelas membantu kita menyamakan ekspektasi sejak awal.
            </p>

            <ol className="mt-6 space-y-5">
              <li className="flex items-start gap-4">
                <span className="w-9 h-9 rounded-full bg-[var(--color-secondary-soft)] text-[var(--color-secondary)] border border-[var(--color-secondary)]/20 flex flex-shrink-0 items-center justify-center text-xs font-bold">01</span>
                <div>
                  <h4 className="font-semibold text-[var(--color-foreground)]">Diskusi kebutuhan</h4>
                  <p className="mt-1 text-sm text-slate-400 leading-relaxed">Kita bahas tujuan, tantangan, dan prioritas proyek.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="w-9 h-9 rounded-full bg-[var(--color-accent-soft)] text-[var(--color-accent-foreground)] border border-[var(--color-accent)]/30 flex flex-shrink-0 items-center justify-center text-xs font-bold">02</span>
                <div>
                  <h4 className="font-semibold text-[var(--color-foreground)]">Susun rencana</h4>
                  <p className="mt-1 text-sm text-slate-400 leading-relaxed">Ruang lingkup dan tahapan kerja disepakati bersama.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="w-9 h-9 rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)] border border-[var(--color-primary)]/20 flex flex-shrink-0 items-center justify-center text-xs font-bold">03</span>
                <div>
                  <h4 className="font-semibold text-[var(--color-foreground)]">Eksekusi bertahap</h4>
                  <p className="mt-1 text-sm text-slate-400 leading-relaxed">Progres ditinjau berkala agar tetap sesuai arah.</p>
                </div>
              </li>
            </ol>

            <a href="#contact-form" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-primary)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] rounded-sm">
              Mulai diskusi <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right Side - Form & FAQ */}
        <div className="lg:col-span-3 flex flex-col gap-6 sm:gap-8">

          <form id="contact-form" onSubmit={handleSubmit} className="bg-[var(--color-card-bg)] border border-[var(--color-card-border)] rounded-2xl p-6 sm:p-8 flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <h3 className="text-2xl font-bold text-[var(--color-foreground)]">Kirim Pesan</h3>
              <p className="text-xs text-slate-500 italic">
                * Pesan yang Anda kirimkan melalui formulir ini akan diteruskan secara otomatis ke kotak masuk email pribadi saya.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-medium text-slate-300">
                  Nama Lengkap <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[var(--color-surface)] border border-slate-700 rounded-lg px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-all text-sm"
                  placeholder="Muhammad Ibnu Wafdan"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-medium text-slate-300">
                  Alamat Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[var(--color-surface)] border border-slate-700 rounded-lg px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-all text-sm"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-sm font-medium text-slate-300">
                Pesan Anda <span className="text-red-500">*</span>
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-[var(--color-surface)] border border-slate-700 rounded-lg px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-all resize-none text-sm"
                placeholder="Ceritakan tentang proyek atau ide Anda..."
              />
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-lg bg-[var(--color-primary)] text-[var(--color-primary-foreground)] font-bold text-base transition-all hover:glow-cyan disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {status === "loading" ? (
                <>
                  <Loader2 size={20} className="animate-spin" /> Mengirim...
                </>
              ) : (
                <>
                  Kirim Pesan <Send size={20} />
                </>
              )}
            </button>

            {status === "success" && (
              <div className="flex items-center gap-3 p-4 bg-green-500/10 border border-green-500/20 text-green-400 rounded-lg text-sm">
                <CheckCircle size={18} className="flex-shrink-0" />
                Pesan Anda berhasil dikirim! Saya akan membalas secepat mungkin.
              </div>
            )}
            {status === "error" && (
              <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg text-sm">
                <AlertCircle size={18} className="flex-shrink-0" />
                {errorMsg}
              </div>
            )}
          </form>

          {/* FAQ Accordion */}
          <div className="bg-[var(--color-card-bg)] border border-[var(--color-card-border)] rounded-2xl p-6 sm:p-8">
            <h3 className="text-xl font-bold text-[var(--color-foreground)] mb-6">Frequently Asked Questions</h3>
            <div className="space-y-3">
              <details className="group bg-[var(--color-surface)] rounded-lg border border-slate-800 open:border-[var(--color-primary)]/50 transition-colors">
                <summary className="flex cursor-pointer items-center justify-between p-4 font-medium text-slate-200 text-sm sm:text-base">
                  Berapa lama rata-rata waktu pengerjaan proyek?
                  <span className="transition group-open:rotate-180 flex-shrink-0 ml-2">
                    <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                  </span>
                </summary>
                <div className="p-4 pt-0 text-sm text-slate-400 leading-relaxed border-t border-slate-800/50 mt-2">
                  Tergantung kompleksitas fitur. Untuk landing page standar (1-2 minggu), sedangkan sistem custom berskala besar seperti ERP/Dashboard bisa memakan waktu 1-3 bulan.
                </div>
              </details>

              <details className="group bg-[var(--color-surface)] rounded-lg border border-slate-800 open:border-[var(--color-primary)]/50 transition-colors">
                <summary className="flex cursor-pointer items-center justify-between p-4 font-medium text-slate-200 text-sm sm:text-base">
                  Apakah Anda menerima pekerjaan freelance saat ini?
                  <span className="transition group-open:rotate-180 flex-shrink-0 ml-2">
                    <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                  </span>
                </summary>
                <div className="p-4 pt-0 text-sm text-slate-400 leading-relaxed border-t border-slate-800/50 mt-2">
                  Ya! Sebagaimana tertera pada indikator status ketersediaan di samping, saya sedang menerima klien baru untuk proyek pengembangan web dan konsultasi arsitektur perangkat lunak.
                </div>
              </details>

              <details className="group bg-[var(--color-surface)] rounded-lg border border-slate-800 open:border-[var(--color-primary)]/50 transition-colors">
                <summary className="flex cursor-pointer items-center justify-between p-4 font-medium text-slate-200 text-sm sm:text-base">
                  Tech stack apa yang paling Anda rekomendasikan?
                  <span className="transition group-open:rotate-180 flex-shrink-0 ml-2">
                    <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                  </span>
                </summary>
                <div className="p-4 pt-0 text-sm text-slate-400 leading-relaxed border-t border-slate-800/50 mt-2">
                  Untuk mayoritas sistem modern, saya merekomendasikan ekosistem Next.js (Frontend & API Routes) dipadukan dengan PostgreSQL (Database), Prisma (ORM), dan Tailwind CSS untuk styling yang cepat dan konsisten.
                </div>
              </details>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
