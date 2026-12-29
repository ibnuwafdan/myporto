"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import heroMountainImg from "@/public/hero-mountain.jpg";
import heroTreesImg from "@/public/hero-trees.png";

export default function HeroParallax() {
  const wrapperRef = useRef<HTMLElement>(null);
  const [scrollRatio, setScrollRatio] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let rafId = 0;

    const updateScroll = () => {
      const el = wrapperRef.current;
      if (!el) return;
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / scrollable));
      setScrollRatio(ratio);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateScroll();
      });
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const treesOpacity = Math.max(0, 1 - scrollRatio * 1.45);
  const treesScale = 1 + scrollRatio * 0.22;
  const titleOpacity = Math.min(1, Math.max(0, (scrollRatio - 0.14) * 2.2));
  const titleTranslateY = (1 - Math.min(1, scrollRatio * 1.35)) * 34;

  return (
    <section
      ref={wrapperRef}
      id="beranda"
      aria-label="Hero"
      className="relative h-[185dvh] w-full bg-[#020617]"
    >
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden flex items-end justify-center">
        {/* Realistic Mountain Background */}
        <div
          className="absolute inset-0 will-change-transform"
          style={{
            transform: `scale(${1 + scrollRatio * 0.08})`,
          }}
        >
          <Image
            src={heroMountainImg}
            alt="Pemandangan gunung bersalju saat senja"
            fill
            sizes="100vw"
            className="object-cover object-center brightness-90 contrast-105"
            priority
          />
          {/* Twilight vignette + deep bottom valley fade */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,transparent_35%,rgba(2,6,23,0.58)_100%)]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[42vh] bg-gradient-to-b from-transparent via-[#020617]/75 to-[#020617]"
          />
        </div>

        {/* WELCOME TO MY PORTOFOLIO — fades in as foreground trees fade away */}
        <div
          className="pointer-events-none relative z-20 self-center text-center px-4 will-change-transform"
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleTranslateY}px)`,
          }}
        >
          <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.35em] text-blue-200 mb-3 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
            Muhammad Ibnu Wafdan
          </p>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white drop-shadow-[0_8px_32px_rgba(2,6,23,0.92)]">
            WELCOME TO MY PORTOFOLIO
          </h1>
        </div>

        {/* Forest Canopy Framing from Gambar 1 with dark twilight vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 will-change-transform"
          style={{
            opacity: treesOpacity,
            transform: `scale(${treesScale})`,
          }}
        >
          <Image
            src={heroTreesImg}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center brightness-[0.78] contrast-[1.08]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#020617]/85 via-transparent to-[#020617]/35" />
        </div>

        {/* Scroll Down Cue */}
        <a
          href="#tentang-saya"
          aria-label="Gulir ke bagian Tentang Saya"
          className="absolute bottom-7 left-1/2 -translate-x-1/2 z-40 inline-flex flex-col items-center gap-1 text-xs font-medium text-slate-300/90 hover:text-white transition-colors"
          style={{ opacity: Math.max(0.2, 1 - scrollRatio * 0.85) }}
        >
          <ChevronDown size={20} className="animate-bounce" aria-hidden="true" />
        </a>
      </div>

      {/* Smooth Transition Band into About Me (adapts to dark or light mode) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-52"
        style={{
          background: "linear-gradient(to bottom, transparent, var(--bg-canvas))",
        }}
      />
    </section>
  );
}
