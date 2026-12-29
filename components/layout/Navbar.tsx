"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useTheme } from "@/components/providers/ThemeProvider";

const navItems = [
  { id: "beranda", href: "/#beranda", label: { id: "Beranda", en: "Home" } },
  { id: "tentang-saya", href: "/#tentang-saya", label: { id: "Tentang", en: "About" } },
  { id: "pengalaman", href: "/#pengalaman", label: { id: "Pengalaman", en: "Experience" } },
  { id: "proyek", href: "/#proyek", label: { id: "Proyek", en: "Projects" } },
  { id: "kontak", href: "/#kontak", label: { id: "Kontak", en: "Contact" } },
] as const;

export default function Navbar() {
  const pathname = usePathname();
  const { lang, setLang } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("beranda");

  useEffect(() => {
    if (pathname !== "/") return;

    let rafId = 0;

    const updateState = () => {
      const scrollY =
        window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;

      if (scrollY > 0 && winHeight + scrollY >= docHeight - 24) {
        setActiveSection("kontak");
      } else {
        const threshold = Math.min(260, winHeight * 0.35);
        let current: string = navItems[0].id;
        for (const item of navItems) {
          const el = document.getElementById(item.id);
          if (el && el.getBoundingClientRect().top <= threshold) {
            current = item.id;
          }
        }
        setActiveSection(current);
      }
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateState();
      });
    };

    updateState();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("hashchange", updateState);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", updateState);
    };
  }, [pathname]);

  const checkIsActive = (sectionId: string) => {
    if (pathname === "/") return activeSection === sectionId;
    if (sectionId === "proyek" && pathname.startsWith("/proyek")) return true;
    return false;
  };

  return (
    <header className="fixed top-4 inset-x-0 z-50 flex flex-col items-center px-4 pointer-events-none">
      {/* Desktop Centered Floating Pill */}
      <nav
        aria-label="Utama"
        className="pointer-events-auto hidden md:flex items-center justify-between gap-7 rounded-full px-6 py-2.5 border border-[var(--border-hairline)] bg-[var(--nav-bg)] shadow-[0_12px_32px_rgba(0,0,0,0.28)] backdrop-blur-md transition-colors duration-300"
      >
        <Link
          href="/#beranda"
          onClick={() => setActiveSection("beranda")}
          className="text-sm font-black tracking-tight text-[var(--ink-primary)] whitespace-nowrap transition-colors"
        >
          PORTFOLIO.
        </Link>

        <div className="flex items-center gap-6">
          {navItems.map((item) => {
            const isActive = checkIsActive(item.id);
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setActiveSection(item.id)}
                className={cn(
                  "relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap",
                  isActive
                    ? "text-[var(--ink-primary)] font-semibold"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                )}
              >
                <span>{item.label[lang]}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[var(--ink-primary)]"
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Right Controls: ID/EN Pill + Theme Toggle */}
        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label="Pilih bahasa"
            className="inline-flex items-center rounded-full p-0.5 border border-[var(--border-hairline)] bg-[var(--bg-subtle)]"
          >
            {(["id", "en"] as const).map((code) => {
              const selected = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  aria-pressed={selected}
                  className={cn(
                    "px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer",
                    selected
                      ? "bg-[var(--ink-primary)] text-[var(--bg-canvas)]"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                  )}
                >
                  {code.toUpperCase()}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
            title={theme === "dark" ? "Mode Terang" : "Mode Gelap"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--ink-primary)] hover:border-[var(--border-strong)] cursor-pointer"
          >
            {theme === "dark" ? (
              <Sun size={15} aria-hidden="true" />
            ) : (
              <Moon size={15} aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Compact Pill */}
      <div className="pointer-events-auto md:hidden w-full max-w-md flex items-center justify-between gap-2 rounded-full px-4 py-2 border border-[var(--border-hairline)] bg-[var(--nav-bg)] text-[var(--ink-primary)] shadow-lg backdrop-blur-md transition-colors duration-300">
        <Link
          href="/#beranda"
          className="text-sm font-black tracking-tight"
          onClick={() => {
            setActiveSection("beranda");
            setIsOpen(false);
          }}
        >
          PORTFOLIO.
        </Link>

        <div className="flex items-center gap-1.5">
          <div
            role="group"
            aria-label="Pilih bahasa"
            className="inline-flex items-center rounded-full p-0.5 border border-[var(--border-hairline)] bg-[var(--bg-subtle)]"
          >
            {(["id", "en"] as const).map((code) => {
              const selected = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  aria-pressed={selected}
                  className={cn(
                    "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase cursor-pointer",
                    selected
                      ? "bg-[var(--ink-primary)] text-[var(--bg-canvas)]"
                      : "text-[var(--ink-muted)]"
                  )}
                >
                  {code.toUpperCase()}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--ink-primary)] cursor-pointer"
          >
            {theme === "dark" ? (
              <Sun size={14} aria-hidden="true" />
            ) : (
              <Moon size={14} aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            className="p-1.5 rounded-full hover:bg-blue-600/15 transition-colors"
          >
            {isOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div
          id="mobile-navigation"
          className="pointer-events-auto md:hidden mt-2 w-full max-w-md rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 backdrop-blur-md p-2.5 shadow-xl"
        >
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = checkIsActive(item.id);
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => {
                    setActiveSection(item.id);
                    setIsOpen(false);
                  }}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "px-4 py-2.5 rounded-xl text-sm font-medium transition-colors",
                    isActive
                      ? "bg-[var(--ink-primary)] text-[var(--bg-canvas)] font-semibold"
                      : "text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]"
                  )}
                >
                  {item.label[lang]}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
