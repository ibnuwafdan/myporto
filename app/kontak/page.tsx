"use client";

import { useState } from "react";
import { Code, Briefcase, Send, Mail } from "lucide-react";
import Link from "next/link";

export default function KontakPage() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    
    try {
      // Simulate API call to /api/contact
      await new Promise(resolve => setTimeout(resolve, 1500));
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <div className="container mx-auto px-4 sm:px-8 py-16 max-w-6xl">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Mari <span className="text-[var(--color-primary)] text-glow">Berkolaborasi</span>
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Punya ide proyek, peluang kerja sama, atau sekadar ingin berdiskusi soal arsitektur sistem? Jangan ragu untuk menghubungi saya.
        </p>
      </div>

      <div className="grid lg:grid-cols-5 gap-12 lg:gap-8 items-start">
        
        {/* Left Side - Contact Info */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          <div className="bg-[var(--color-card-bg)] border border-[var(--color-card-border)] rounded-2xl p-8">
            <h3 className="text-xl font-bold text-white mb-6">Informasi Kontak</h3>
            
            <div className="space-y-6">
              <a href="mailto:hello@example.com" className="flex items-center gap-4 text-slate-300 hover:text-[var(--color-primary)] transition-colors group">
                <div className="p-3 rounded-xl bg-slate-800 group-hover:bg-[var(--color-primary-glow)] transition-colors">
                  <Mail size={20} className="text-[var(--color-primary)] group-hover:text-white" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Email</p>
                  <p className="font-medium">ibnuwafdan087@gmail.com</p>
                </div>
              </a>
              
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-slate-300 hover:text-[var(--color-primary)] transition-colors group">
                <div className="p-3 rounded-xl bg-slate-800 group-hover:bg-[var(--color-primary-glow)] transition-colors">
                  <Briefcase size={20} className="text-[var(--color-primary)] group-hover:text-white" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">LinkedIn</p>
                  <p className="font-medium">Koneksi Profesional</p>
                </div>
              </a>

              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-slate-300 hover:text-[var(--color-primary)] transition-colors group">
                <div className="p-3 rounded-xl bg-slate-800 group-hover:bg-[var(--color-primary-glow)] transition-colors">
                  <Code size={20} className="text-[var(--color-primary)] group-hover:text-white" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">GitHub</p>
                  <p className="font-medium">Eksplorasi Kode</p>
                </div>
              </a>
            </div>
          </div>

          {/* Live Status Container */}
          <div className="bg-[var(--color-card-bg)] border border-[var(--color-card-border)] rounded-2xl p-8">
            <h3 className="text-xl font-bold text-white mb-6">Status Ketersediaan</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3 bg-[#020617] p-4 rounded-xl border border-[var(--color-primary)]/30">
                <span className="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.8)] animate-pulse"></span>
                <span className="text-sm font-medium text-slate-200">Terbuka untuk Proyek/Freelance</span>
              </div>
              <div className="flex items-center gap-3 bg-[#020617] p-4 rounded-xl border border-slate-800">
                <span className="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.8)] animate-pulse"></span>
                <span className="text-sm font-medium text-slate-200">Menerima Tawaran Magang</span>
              </div>
              <div className="flex items-center gap-3 bg-[#020617] p-4 rounded-xl border border-slate-800">
                <span className="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.8)] animate-pulse"></span>
                <span className="text-sm font-medium text-slate-200">Terbuka untuk Peran Full-time</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Form & FAQ */}
        <div className="lg:col-span-3 flex flex-col gap-8">
          
          <form onSubmit={handleSubmit} className="bg-[var(--color-card-bg)] border border-[var(--color-card-border)] rounded-2xl p-8 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h3 className="text-2xl font-bold text-white">Kirim Pesan</h3>
              <p className="text-xs text-slate-500 italic">
                * Pesan yang Anda kirimkan melalui formulir ini akan diteruskan secara otomatis ke kotak masuk email pribadi saya.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-medium text-slate-300">
                  Nama Lengkap <span className="text-red-500">*</span>
                </label>
                <input 
                  type="text" 
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="bg-[#020617] border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-all"
                  placeholder="John Doe"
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
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="bg-[#020617] border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-all"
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
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="bg-[#020617] border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-all resize-none"
                placeholder="Ceritakan tentang proyek atau ide Anda..."
              />
            </div>

            <button 
              type="submit" 
              disabled={status === "loading"}
              className="mt-2 w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-lg bg-[var(--color-primary)] text-[#020617] font-bold text-lg transition-all hover:glow-cyan disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {status === "loading" ? "Mengirim..." : (
                <>
                  Kirim Pesan <Send size={20} />
                </>
              )}
            </button>

            {status === "success" && (
              <div className="p-4 bg-green-500/10 border border-green-500/20 text-green-400 rounded-lg text-center text-sm">
                Pesan Anda berhasil dikirim! Saya akan membalas secepat mungkin.
              </div>
            )}
          </form>

          {/* FAQ Accordion */}
          <div className="bg-[var(--color-card-bg)] border border-[var(--color-card-border)] rounded-2xl p-8">
            <h3 className="text-xl font-bold text-white mb-6">Frequently Asked Questions</h3>
            <div className="space-y-4">
              <details className="group bg-[#020617] rounded-lg border border-slate-800 open:border-[var(--color-primary)]/50 transition-colors">
                <summary className="flex cursor-pointer items-center justify-between p-4 font-medium text-slate-200">
                  Berapa lama rata-rata waktu pengerjaan proyek?
                  <span className="transition group-open:rotate-180">
                    <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                  </span>
                </summary>
                <div className="p-4 pt-0 text-sm text-slate-400 leading-relaxed border-t border-slate-800/50 mt-2">
                  Tergantung kompleksitas fitur. Untuk landing page standar (1-2 minggu), sedangkan sistem custom berskala besar seperti ERP/Dashboard bisa memakan waktu 1-3 bulan.
                </div>
              </details>
              
              <details className="group bg-[#020617] rounded-lg border border-slate-800 open:border-[var(--color-primary)]/50 transition-colors">
                <summary className="flex cursor-pointer items-center justify-between p-4 font-medium text-slate-200">
                  Apakah Anda menerima pekerjaan freelance saat ini?
                  <span className="transition group-open:rotate-180">
                    <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                  </span>
                </summary>
                <div className="p-4 pt-0 text-sm text-slate-400 leading-relaxed border-t border-slate-800/50 mt-2">
                  Ya! Sebagaimana tertera pada indikator status ketersediaan di samping, saya sedang menerima klien baru untuk proyek pengembangan web dan konsultasi arsitektur perangkat lunak.
                </div>
              </details>

              <details className="group bg-[#020617] rounded-lg border border-slate-800 open:border-[var(--color-primary)]/50 transition-colors">
                <summary className="flex cursor-pointer items-center justify-between p-4 font-medium text-slate-200">
                  Tech stack apa yang paling Anda rekomendasikan?
                  <span className="transition group-open:rotate-180">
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
