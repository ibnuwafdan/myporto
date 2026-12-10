"use client";

import { useState } from "react";
import { Code, Briefcase, Send, Mail, MessageCircle, Loader2, CheckCircle, AlertCircle, ChevronDown } from "lucide-react";
import { getSocialProfileUrl } from "@/lib/external-links";

const socialLinks = [
  {
    name: "LinkedIn",
    href: getSocialProfileUrl(process.env.NEXT_PUBLIC_LINKEDIN_URL, "linkedin.com") ?? "https://www.linkedin.com",
    description: "Koneksi & Profil Profesional",
    icon: Briefcase,
  },
  {
    name: "WhatsApp",
    href:
      getSocialProfileUrl(process.env.NEXT_PUBLIC_WHATSAPP_URL, "wa.me") ??
      getSocialProfileUrl(process.env.NEXT_PUBLIC_WHATSAPP_URL, "api.whatsapp.com") ??
      "https://wa.me/",
    description: "Chat Langsung via WhatsApp",
    icon: MessageCircle,
  },
  {
    name: "GitHub",
    href: getSocialProfileUrl(process.env.NEXT_PUBLIC_GITHUB_URL, "github.com") ?? "https://github.com",
    description: "Repositori & Kode Sumber",
    icon: Code,
  },
];

export default function ContactSection() {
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
      setErrorMsg("Gagal mengirim pesan. Periksa koneksi internet Anda lalu coba kembali.");
    }
  };

  return (
    <section
      id="kontak"
      aria-labelledby="kontak-heading"
      className="scroll-mt-16 border-t border-[var(--border-hairline)] py-16 sm:py-20"
    >
      <div className="site-container">
        <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-6 sm:p-8 mb-10">
          <p className="text-sm font-mono text-[var(--periwinkle)] mb-2">
            Kontak &amp; Kolaborasi
          </p>
          <h2 id="kontak-heading" className="text-3xl sm:text-4xl font-bold text-[var(--ink-primary)] mb-2">
            Mari Terhubung
          </h2>
          <p className="text-base text-[var(--ink-secondary)] leading-relaxed max-w-[58ch]">
            Jika Anda membutuhkan website untuk usaha, mencari kandidat magang, atau ingin berdiskusi soal pengembangan web, silakan kirim pesan lewat formulir di bawah.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-6">
              <h3 className="text-lg font-bold text-[var(--ink-primary)] mb-4">
                Saluran kontak
              </h3>

              <div className="space-y-3">
                <a
                  href="mailto:ibnuwafdan087@gmail.com"
                  className="flex items-center gap-3.5 p-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--accent)] transition-colors"
                >
                  <div className="p-2.5 rounded-lg bg-[var(--accent-soft)] text-[var(--accent-hover)]">
                    <Mail size={18} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[var(--ink-muted)]">Email utama</p>
                    <p className="font-semibold text-sm text-[var(--ink-primary)] truncate">
                      ibnuwafdan087@gmail.com
                    </p>
                  </div>
                </a>

                {socialLinks.map(({ name, href, description, icon: Icon }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 p-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--accent)] transition-colors"
                  >
                    <div className="p-2.5 rounded-lg bg-[var(--periwinkle-soft)] text-[var(--periwinkle)]">
                      <Icon size={18} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs text-[var(--ink-muted)]">{name}</p>
                      <p className="font-semibold text-sm text-[var(--ink-primary)]">
                        {description}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-6 space-y-2">
              <h3 className="text-base font-bold text-[var(--ink-primary)]">
                Ketersediaan saat ini
              </h3>
              <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                Saya terbuka untuk proyek pembuatan website UMKM, kesempatan magang, maupun peran Junior Web Developer (remote atau on-site).
              </p>
            </div>
          </div>

          {/* Right Column: Contact Form & FAQ */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <form
              id="contact-form"
              onSubmit={handleSubmit}
              className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-6 sm:p-8 flex flex-col gap-5"
            >
              <div>
                <h3 className="text-xl font-bold text-[var(--ink-primary)]">
                  Kirim pesan langsung
                </h3>
                <p className="text-sm text-[var(--ink-muted)] mt-1">
                  Pesan Anda akan langsung terkirim ke kotak masuk email saya.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="home-name" className="text-sm font-semibold text-[var(--ink-primary)]">
                    Nama lengkap <span className="text-[var(--signal-error)]" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="text"
                    id="home-name"
                    name="name"
                    autoComplete="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="field-input w-full bg-[var(--bg-canvas)] border border-[var(--border-hairline)] rounded-lg px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder-[var(--ink-muted)] focus:border-[var(--accent)] transition-colors"
                    placeholder="Nama Anda"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="home-email" className="text-sm font-semibold text-[var(--ink-primary)]">
                    Alamat email <span className="text-[var(--signal-error)]" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="email"
                    id="home-email"
                    name="email"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="field-input w-full bg-[var(--bg-canvas)] border border-[var(--border-hairline)] rounded-lg px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder-[var(--ink-muted)] focus:border-[var(--accent)] transition-colors"
                    placeholder="nama@email.com"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="home-message" className="text-sm font-semibold text-[var(--ink-primary)]">
                  Pesan Anda <span className="text-[var(--signal-error)]" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="home-message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="field-input w-full bg-[var(--bg-canvas)] border border-[var(--border-hairline)] rounded-lg px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder-[var(--ink-muted)] focus:border-[var(--accent)] transition-colors resize-y"
                  placeholder="Ceritakan tentang proyek, ide, atau pertanyaan yang ingin Anda sampaikan..."
                />
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[var(--accent)] text-[var(--accent-foreground)] font-semibold text-sm sm:text-base hover:bg-[var(--accent-hover)] transition-colors disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 size={18} className="animate-spin" aria-hidden="true" />
                    <span>Mengirim pesan...</span>
                  </>
                ) : (
                  <>
                    <span>Kirim pesan</span>
                    <Send size={17} aria-hidden="true" />
                  </>
                )}
              </button>

              <div aria-live="polite" aria-atomic="true">
                {status === "success" && (
                  <div className="flex items-center gap-3 p-4 bg-[var(--signal-success-soft)] border border-[var(--signal-success)]/25 text-[var(--signal-success)] rounded-xl text-sm font-medium">
                    <CheckCircle size={18} className="shrink-0" aria-hidden="true" />
                    <span>Pesan Anda berhasil dikirim. Saya akan segera merespons melalui email.</span>
                  </div>
                )}
                {status === "error" && (
                  <div
                    role="alert"
                    className="flex items-center gap-3 p-4 bg-[var(--signal-error-soft)] border border-[var(--signal-error)]/25 text-[var(--signal-error)] rounded-xl text-sm font-medium"
                  >
                    <AlertCircle size={18} className="shrink-0" aria-hidden="true" />
                    <span>{errorMsg}</span>
                  </div>
                )}
              </div>
            </form>

            {/* FAQ */}
            <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-6 sm:p-8">
              <h3 className="text-lg font-bold text-[var(--ink-primary)] mb-4">
                Pertanyaan umum
              </h3>
              <div className="space-y-3">
                <details className="group bg-[var(--bg-canvas)] rounded-xl border border-[var(--border-hairline)] open:border-[var(--accent)]/50 transition-colors">
                  <summary className="flex cursor-pointer items-center justify-between p-4 font-semibold text-[var(--ink-primary)] text-sm list-none">
                    <span>Berapa lama pengerjaan website profil usaha atau katalog sederhana?</span>
                    <ChevronDown size={18} aria-hidden="true" className="transition-transform group-open:rotate-180 shrink-0 ml-2 text-[var(--ink-muted)]" />
                  </summary>
                  <div className="px-4 pb-4 text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                    Sekitar 1 sampai 2 minggu jika teks dan foto produk sudah siap. Kalau kontennya masih disusun bersama, waktunya menyesuaikan.
                  </div>
                </details>

                <details className="group bg-[var(--bg-canvas)] rounded-xl border border-[var(--border-hairline)] open:border-[var(--accent)]/50 transition-colors">
                  <summary className="flex cursor-pointer items-center justify-between p-4 font-semibold text-[var(--ink-primary)] text-sm list-none">
                    <span>Apakah menerima posisi magang atau Junior Developer?</span>
                    <ChevronDown size={18} aria-hidden="true" className="transition-transform group-open:rotate-180 shrink-0 ml-2 text-[var(--ink-muted)]" />
                  </summary>
                  <div className="px-4 pb-4 text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                    Ya, saya terbuka untuk kesempatan magang maupun posisi Junior Web Developer, baik kerja jarak jauh maupun langsung di kantor.
                  </div>
                </details>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
