import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative z-10 w-full border-t border-[var(--border-hairline)] bg-[var(--bg-footer)]/40 backdrop-blur-sm py-8 mt-auto">
      <div className="site-container flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[var(--ink-muted)]">
        <p>© {new Date().getFullYear()} Muhammad Ibnu Wafdan</p>
        <nav aria-label="Navigasi footer" className="flex flex-wrap items-center gap-5">
          <Link href="/#beranda" className="hover:text-[var(--ink-primary)] transition-colors">
            Beranda
          </Link>
          <Link href="/#tentang-saya" className="hover:text-[var(--ink-primary)] transition-colors">
            Tentang Saya
          </Link>
          <Link href="/#keahlian" className="hover:text-[var(--ink-primary)] transition-colors">
            Keahlian
          </Link>
          <Link href="/#proyek" className="hover:text-[var(--ink-primary)] transition-colors">
            Proyek
          </Link>
          <Link href="/#kontak" className="hover:text-[var(--ink-primary)] transition-colors">
            Kontak
          </Link>
        </nav>
      </div>
    </footer>
  );
}
