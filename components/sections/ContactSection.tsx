"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ExternalLink,
  Mail,
  MessageSquare,
  Send,
  User,
  Loader2,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { getSocialProfileUrl } from "@/lib/external-links";
import GuestbookCard from "@/components/sections/GuestbookCard";
import { useLanguage } from "@/components/providers/LanguageProvider";

function LinkedInLogo() {
  return (
    <span className="h-10 w-10 rounded-xl bg-[#0A66C2] flex items-center justify-center shrink-0 shadow-sm">
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-white" aria-hidden="true">
        <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M8.34 17.34V10.05H5.92V17.34H8.34M7.13 9.05A1.4 1.4 0 0 0 8.54 7.64A1.4 1.4 0 0 0 7.13 6.23A1.4 1.4 0 0 0 5.72 7.64A1.4 1.4 0 0 0 7.13 9.05M18.08 17.34V13.34C18.08 11.2 16.94 10.2 15.42 10.2C14.19 10.2 13.64 10.88 13.33 11.35V10.05H10.92C10.95 10.74 10.92 17.34 10.92 17.34H13.33V13.27C13.33 13.05 13.35 12.83 13.41 12.68C13.59 12.24 13.99 11.79 14.67 11.79C15.56 11.79 15.91 12.46 15.91 13.46V17.34H18.08Z" />
      </svg>
    </span>
  );
}

function WhatsAppLogo() {
  return (
    <span className="h-10 w-10 rounded-xl bg-[#25D366] flex items-center justify-center shrink-0 shadow-sm">
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-white" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 15 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67M8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7 8.5 7 9.71C7 10.93 7.89 12.1 8 12.27C8.14 12.44 9.76 14.94 12.25 16C12.84 16.27 13.3 16.42 13.66 16.53C14.25 16.72 14.79 16.69 15.22 16.63C15.7 16.56 16.68 16.03 16.89 15.45C17.1 14.87 17.1 14.38 17.04 14.27C16.97 14.17 16.81 14.11 16.56 14C16.31 13.86 15.09 13.26 14.87 13.18C14.64 13.1 14.5 13.06 14.31 13.3C14.15 13.55 13.67 14.11 13.53 14.27C13.38 14.44 13.24 14.46 13 14.34C12.74 14.21 11.94 13.95 11 13.11C10.26 12.45 9.77 11.64 9.62 11.39C9.5 11.15 9.61 11 9.73 10.89C9.84 10.78 10 10.6 10.1 10.45C10.23 10.31 10.27 10.2 10.35 10.04C10.43 9.87 10.39 9.73 10.33 9.61C10.27 9.5 9.77 8.26 9.56 7.77C9.36 7.29 9.16 7.35 9 7.34C8.86 7.34 8.7 7.33 8.53 7.33Z" />
      </svg>
    </span>
  );
}

function GitHubLogo() {
  return (
    <span className="h-10 w-10 rounded-xl bg-[#18181b] border border-white/15 flex items-center justify-center shrink-0 shadow-sm">
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-white" aria-hidden="true">
        <path d="M12 2A10 10 0 0 0 2 12C2 16.42 4.87 20.17 8.84 21.5C9.34 21.58 9.5 21.27 9.5 21C9.5 20.77 9.5 20.14 9.5 19.31C6.73 19.91 6.14 17.97 6.14 17.97C5.68 16.81 5.03 16.5 5.03 16.5C4.12 15.88 5.1 15.9 5.1 15.9C6.1 15.97 6.63 16.93 6.63 16.93C7.5 18.45 8.97 18 9.54 17.76C9.63 17.11 9.89 16.67 10.17 16.42C7.95 16.17 5.62 15.31 5.62 11.5C5.62 10.39 6 9.5 6.65 8.79C6.55 8.54 6.2 7.5 6.75 6.15C6.75 6.15 7.59 5.88 9.5 7.17C10.29 6.95 11.15 6.84 12 6.84C12.85 6.84 13.71 6.95 14.5 7.17C16.41 5.88 17.25 6.15 17.25 6.15C17.8 7.5 17.45 8.54 17.35 8.79C18 9.5 18.38 10.39 18.38 11.5C18.38 15.32 16.04 16.16 13.81 16.41C14.17 16.72 14.5 17.33 14.5 18.26C14.5 19.6 14.5 20.68 14.5 21C14.5 21.27 14.66 21.59 15.17 21.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
      </svg>
    </span>
  );
}

function GmailLogo() {
  return (
    <span className="h-10 w-10 rounded-xl bg-white border border-black/10 flex items-center justify-center shrink-0 shadow-sm">
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path fill="#4285F4" d="M2 6.5V18a2 2 0 0 0 2 2h2V10.7L12 15l6-4.3V20h2a2 2 0 0 0 2-2V6.5a2 2 0 0 0-3.2-1.6L12 10 5.2 4.9A2 2 0 0 0 2 6.5Z" />
        <path fill="#EA4335" d="M2 6.5v2.2l4 3V10.7L12 15l6-4.3v1l4-3V6.5a2 2 0 0 0-3.2-1.6L12 10 5.2 4.9A2 2 0 0 0 2 6.5Z" />
      </svg>
    </span>
  );
}

const findMeLinks = [
  {
    name: "LinkedIn",
    title: "Let's Connect",
    subtitle: "on LinkedIn",
    href:
      getSocialProfileUrl(process.env.NEXT_PUBLIC_LINKEDIN_URL, "linkedin.com") ??
      "https://www.linkedin.com/in/muhammad-ibnu-wafdan-09a56b333/",
    Logo: LinkedInLogo,
    external: true,
  },
  {
    name: "WhatsApp",
    title: "WhatsApp",
    subtitle: "0878-1243-0380",
    href:
      getSocialProfileUrl(process.env.NEXT_PUBLIC_WHATSAPP_URL, "wa.me") ??
      getSocialProfileUrl(process.env.NEXT_PUBLIC_WHATSAPP_URL, "api.whatsapp.com") ??
      "https://wa.me/6287812430380",
    Logo: WhatsAppLogo,
    external: true,
  },
  {
    name: "GitHub",
    title: "GitHub",
    subtitle: "@ibnuwafdan",
    href:
      getSocialProfileUrl(process.env.NEXT_PUBLIC_GITHUB_URL, "github.com") ??
      "https://github.com/ibnuwafdan",
    Logo: GitHubLogo,
    external: true,
  },
  {
    name: "Email",
    title: "Email",
    subtitle: "ibnuwafdan087@gmail.com",
    href: "mailto:ibnuwafdan087@gmail.com",
    Logo: GmailLogo,
    external: false,
  },
];

export default function ContactSection() {
  const { lang } = useLanguage();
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
      className="scroll-mt-24 site-container py-16 sm:py-24"
    >
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h2 id="kontak-heading" className="text-3xl sm:text-5xl font-black text-[var(--ink-primary)] mb-3">
          {lang === "id" ? "Hubungi Saya" : "Contact Me"}
        </h2>
        <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
          {lang === "id"
            ? "Ada proyek website, peluang magang, atau sekadar ingin menyapa? Kirim pesan langsung atau tinggalkan komentar di buku tamu."
            : "Have a web project, internship opportunity, or just want to say hello? Send a direct message or leave a note in the guestbook."}
        </p>
      </div>

      <div className="grid lg:grid-cols-[380px_1fr] gap-6 lg:gap-8 items-stretch">
        {/* Left Column: Sleek Hubungi Form + Find Me */}
        <div className="flex flex-col gap-6">
          <form
            id="contact-form"
            onSubmit={handleSubmit}
            className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col gap-4"
          >
            <div>
              <h3 className="text-2xl font-extrabold text-[var(--periwinkle)]">
                {lang === "id" ? "Hubungi" : "Get in Touch"}
              </h3>
              <p className="text-sm text-[var(--ink-muted)] mt-1">
                {lang === "id"
                  ? "Ada yang mau didiskusikan? Langsung kirim pesan aja ya!"
                  : "Something to discuss? Feel free to send a message!"}
              </p>
            </div>

            <div className="space-y-3.5">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="home-name" className="text-xs sm:text-sm font-semibold text-[var(--ink-primary)]">
                  {lang === "id" ? "Nama Anda" : "Your Name"} <span className="text-[var(--signal-error)]" aria-hidden="true">*</span>
                </label>
                <div className="relative">
                  <User size={16} aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--ink-muted)]" />
                  <input
                    type="text"
                    id="home-name"
                    name="name"
                    autoComplete="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="field-input w-full bg-[var(--bg-canvas)] border border-[var(--border-hairline)] rounded-xl pl-10 pr-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder-[var(--ink-muted)] focus:border-[var(--accent)] transition-colors"
                    placeholder={lang === "id" ? "Nama Anda" : "Your Name"}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="home-email" className="text-xs sm:text-sm font-semibold text-[var(--ink-primary)]">
                  {lang === "id" ? "Email Anda" : "Your Email"} <span className="text-[var(--signal-error)]" aria-hidden="true">*</span>
                </label>
                <div className="relative">
                  <Mail size={16} aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--ink-muted)]" />
                  <input
                    type="email"
                    id="home-email"
                    name="email"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="field-input w-full bg-[var(--bg-canvas)] border border-[var(--border-hairline)] rounded-xl pl-10 pr-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder-[var(--ink-muted)] focus:border-[var(--accent)] transition-colors"
                    placeholder="nama@email.com"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="home-message" className="text-xs sm:text-sm font-semibold text-[var(--ink-primary)]">
                  {lang === "id" ? "Pesan Anda" : "Your Message"} <span className="text-[var(--signal-error)]" aria-hidden="true">*</span>
                </label>
                <div className="relative">
                  <MessageSquare size={16} aria-hidden="true" className="pointer-events-none absolute left-3.5 top-3.5 text-[var(--ink-muted)]" />
                  <textarea
                    id="home-message"
                    name="message"
                    required
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="field-input w-full bg-[var(--bg-canvas)] border border-[var(--border-hairline)] rounded-xl pl-10 pr-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder-[var(--ink-muted)] focus:border-[var(--accent)] transition-colors resize-y"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#3b82f6] text-white font-semibold text-sm shadow-sm hover:brightness-110 transition disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
            >
              {status === "loading" ? (
                <>
                  <Loader2 size={18} className="animate-spin" aria-hidden="true" />
                  <span>{lang === "id" ? "Mengirim pesan..." : "Sending message..."}</span>
                </>
              ) : (
                <>
                  <span>{lang === "id" ? "Kirim Pesan" : "Send Message"}</span>
                  <Send size={17} aria-hidden="true" />
                </>
              )}
            </button>

            <div aria-live="polite" aria-atomic="true">
              {status === "success" && (
                <div className="flex items-center gap-3 p-3.5 bg-[var(--signal-success-soft)] border border-[var(--signal-success)]/25 text-[var(--signal-success)] rounded-xl text-xs sm:text-sm font-medium">
                  <CheckCircle size={18} className="shrink-0" aria-hidden="true" />
                  <span>
                    {lang === "id"
                      ? "Pesan Anda berhasil dikirim. Saya akan segera membalasnya."
                      : "Your message has been sent. I will reply shortly."}
                  </span>
                </div>
              )}
              {status === "error" && (
                <div
                  role="alert"
                  className="flex items-center gap-3 p-3.5 bg-[var(--signal-error-soft)] border border-[var(--signal-error)]/25 text-[var(--signal-error)] rounded-xl text-xs sm:text-sm font-medium"
                >
                  <AlertCircle size={18} className="shrink-0" aria-hidden="true" />
                  <span>{errorMsg}</span>
                </div>
              )}
            </div>
          </form>

          {/* Find Me Card */}
          <div className="flex-1 bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col justify-between gap-4">
            <div>
              <h3 className="text-lg font-extrabold text-[var(--ink-primary)] mb-2">Find Me</h3>

              <ul className="divide-y divide-dashed divide-[var(--border-hairline)]">
                {findMeLinks.map(({ name, title, subtitle, href, Logo, external }) => (
                  <li key={name}>
                    <a
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="group flex items-center justify-between gap-3 py-3 rounded-xl px-2 -mx-2 hover:bg-[var(--bg-subtle)] transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Logo />
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-[var(--ink-primary)] leading-tight truncate">
                            {title}
                          </p>
                          <p className="text-xs text-[var(--ink-muted)] truncate mt-0.5">
                            {subtitle}
                          </p>
                        </div>
                      </div>
                      <ExternalLink
                        size={15}
                        aria-hidden="true"
                        className="text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)] transition-colors shrink-0"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="w-full overflow-hidden rounded-2xl border border-[var(--border-hairline)]">
              <Image
                src="/find-me-photo.webp"
                alt="Muhammad Ibnu Wafdan"
                width={900}
                height={1200}
                sizes="(max-width: 1024px) 100vw, 340px"
                className="w-full h-auto block transition-transform duration-300 ease-out hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>

        {/* Right Column: Two Stacked Cards (Tulis Komentar + Daftar Komentar) */}
        <div className="flex flex-col">
          <GuestbookCard idPrefix="home" />
        </div>
      </div>
    </section>
  );
}
