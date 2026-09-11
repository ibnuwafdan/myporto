import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full border-t border-[var(--color-card-border)] bg-[var(--color-background)] py-8 mt-auto">
      <div className="container mx-auto px-4 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-slate-400">
          © 2026 Muhammad Ibnu Wafdan. All rights reserved.
        </p>
        <div className="flex gap-6 text-sm text-slate-400">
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
