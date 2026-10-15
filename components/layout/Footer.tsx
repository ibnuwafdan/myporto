import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full border-t border-[var(--color-card-border)] bg-[var(--color-background)] py-6 sm:py-8 mt-auto">
      <div className="site-container flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-center sm:text-left">
        <p className="text-xs sm:text-sm text-slate-400">
          © 2026 Muhammad Ibnu Wafdan. All rights reserved.
        </p>
        <div className="flex gap-4 sm:gap-6 text-xs sm:text-sm text-slate-400">
          <Link href="/proyek" className="hover:text-[var(--color-primary)] transition-colors">
            Proyek
          </Link>
          <Link href="/kontak" className="hover:text-[var(--color-primary)] transition-colors">
            Hubungi Saya
          </Link>
        </div>
      </div>
    </footer>
  );
}
