import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full border-t border-[var(--color-card-border)] bg-[var(--color-background)] py-6 sm:py-8 mt-auto">
      <div className="container mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-center sm:text-left">
        <p className="text-xs sm:text-sm text-slate-400">
          © 2026 Muhammad Ibnu Wafdan. All rights reserved.
        </p>
        <div className="flex gap-4 sm:gap-6 text-xs sm:text-sm text-slate-400">
          <Link href="#" className="hover:text-[var(--color-primary)] transition-colors">
            Privacy Policy
          </Link>
          <Link href="#" className="hover:text-[var(--color-primary)] transition-colors">
            Terms of Use
          </Link>
        </div>
      </div>
    </footer>
  );
}
