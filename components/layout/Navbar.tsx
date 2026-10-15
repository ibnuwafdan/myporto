"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { X, Menu } from "lucide-react";

const navLinks = [
  { name: "Beranda", href: "/" },
  { name: "Tentang Saya", href: "/tentang-saya" },
  { name: "Keahlian", href: "/keahlian" },
  { name: "Proyek", href: "/proyek" },
  { name: "Kontak", href: "/kontak" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--color-card-border)] bg-[var(--color-background)]/80 backdrop-blur-md">
      <div className="site-container flex h-16 items-center justify-between">
        <Link
          href="/"
          className="text-xl font-bold tracking-tighter hover:text-glow transition-all"
          onClick={() => setIsOpen(false)}
        >
          MIW<span className="text-[var(--color-primary)]">.</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-6">
          {navLinks.map((link) => {
            const isActive = pathname === link.href || (pathname.startsWith(link.href) && link.href !== "/");
            return (
              <Link
                key={link.name}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className={cn(
                  "relative inline-flex h-16 items-center px-1 text-sm font-medium transition-colors after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[3px] after:rounded-t-full after:transition-transform",
                  isActive
                    ? "text-[var(--color-primary)] after:scale-x-100 after:bg-[var(--color-primary)]"
                    : "text-[var(--color-foreground)] after:scale-x-0 after:bg-[var(--color-card-border)] hover:text-[var(--color-primary)] hover:after:scale-x-100"
                )}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 rounded-lg text-[var(--color-foreground)] hover:bg-slate-800 transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div id="mobile-navigation" className="md:hidden border-t border-[var(--color-card-border)] bg-[var(--color-background)]/95 backdrop-blur-md">
          <nav className="flex flex-col px-4 py-4 gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (pathname.startsWith(link.href) && link.href !== "/");
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className={cn(
                    "flex items-center justify-between border-l-[3px] px-4 py-3 rounded-r-lg text-sm font-medium transition-colors",
                    isActive
                      ? "border-[var(--color-primary)] bg-[var(--color-primary-soft)] text-[var(--color-foreground)]"
                      : "border-transparent text-[var(--color-foreground)] hover:border-[var(--color-card-border)] hover:bg-[var(--color-card-bg)]"
                  )}
                >
                  {link.name}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-[var(--color-primary)] ring-4 ring-[var(--color-primary-soft)]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
