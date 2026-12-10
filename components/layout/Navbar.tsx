"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { X, Menu } from "lucide-react";

const navLinks = [
  { name: "Beranda", href: "/#beranda", sectionId: "beranda" },
  { name: "Tentang Saya", href: "/#tentang-saya", sectionId: "tentang-saya" },
  { name: "Keahlian", href: "/#keahlian", sectionId: "keahlian" },
  { name: "Proyek", href: "/#proyek", sectionId: "proyek" },
  { name: "Kontak", href: "/#kontak", sectionId: "kontak" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("beranda");

  useEffect(() => {
    if (pathname !== "/") return;

    let rafId = 0;

    const updateActiveSection = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;

      if (scrollY > 0 && winHeight + scrollY >= docHeight - 24) {
        setActiveSection("kontak");
        return;
      }

      const threshold = Math.min(260, winHeight * 0.35);
      let current = navLinks[0].sectionId;

      for (const link of navLinks) {
        const el = document.getElementById(link.sectionId);
        if (el && el.getBoundingClientRect().top <= threshold) {
          current = link.sectionId;
        }
      }

      setActiveSection(current);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateActiveSection();
      });
    };

    updateActiveSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("scroll", onScroll, { capture: true, passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("hashchange", updateActiveSection);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("scroll", onScroll, { capture: true });
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", updateActiveSection);
    };
  }, [pathname]);

  const checkIsActive = (sectionId: string) => {
    if (pathname === "/") return activeSection === sectionId;
    if (sectionId === "proyek" && pathname.startsWith("/proyek")) return true;
    return pathname === `/${sectionId}`;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/92 backdrop-blur-md">
      <div className="site-container flex h-16 items-center justify-between gap-3">
        <Link
          href="/#beranda"
          className="text-sm sm:text-base font-bold tracking-tight text-[var(--ink-primary)] hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0"
          onClick={() => {
            setActiveSection("beranda");
            setIsOpen(false);
          }}
        >
          Ibnu Wafdan
        </Link>

        {/* Responsive Tablet & Desktop Navigation */}
        <nav
          aria-label="Utama"
          className="hidden sm:flex items-center gap-0.5 md:gap-1 overflow-x-auto min-w-0 py-1"
        >
          {navLinks.map((link) => {
            const isActive = checkIsActive(link.sectionId);
            return (
              <Link
                key={link.name}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setActiveSection(link.sectionId)}
                className={cn(
                  "inline-flex h-9 items-center px-2.5 md:px-3.5 rounded-lg text-xs md:text-sm font-medium whitespace-nowrap shrink-0 transition-colors",
                  isActive
                    ? "bg-[var(--accent-soft)] text-[var(--accent-hover)] font-semibold"
                    : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-surface)]"
                )}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle (< 640px) */}
        <button
          type="button"
          className="sm:hidden inline-flex items-center justify-center p-2 rounded-lg text-[var(--ink-primary)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:bg-[var(--bg-subtle)] transition-colors shrink-0"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          {isOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile Dropdown Menu (< 640px) */}
      {isOpen && (
        <div
          id="mobile-navigation"
          className="sm:hidden border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]"
        >
          <nav aria-label="Navigasi seluler" className="site-container flex flex-col py-3 gap-1">
            {navLinks.map((link) => {
              const isActive = checkIsActive(link.sectionId);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => {
                    setActiveSection(link.sectionId);
                    setIsOpen(false);
                  }}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors",
                    isActive
                      ? "bg-[var(--accent-soft)] text-[var(--accent-hover)] font-semibold"
                      : "text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)]"
                  )}
                >
                  <span>{link.name}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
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
