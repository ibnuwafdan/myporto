"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Beranda", href: "/" },
  { name: "Tentang Saya", href: "/tentang-saya" },
  { name: "Keahlian", href: "/keahlian" },
  { name: "Proyek", href: "/proyek" },
  { name: "Kontak", href: "/kontak" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--color-card-border)] bg-[var(--color-background)]/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-8">
        <Link 
          href="/" 
          className="text-xl font-bold tracking-tighter hover:text-glow transition-all"
        >
          MIW<span className="text-[var(--color-primary)]">.</span>
        </Link>
        
        <nav className="hidden md:flex gap-6">
          {navLinks.map((link) => {
            const isActive = pathname === link.href || (pathname.startsWith(link.href) && link.href !== "/");
            return (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-[var(--color-primary)] hover:text-glow",
                  isActive 
                    ? "text-[var(--color-primary)] text-glow" 
                    : "text-[var(--color-foreground)]"
                )}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Button - Stubbed for simplicity, can be expanded later */}
        <button className="md:hidden p-2 text-[var(--color-foreground)]">
          <span className="sr-only">Open menu</span>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
        </button>
      </div>
    </header>
  );
}
