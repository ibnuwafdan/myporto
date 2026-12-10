"use client";

import Image from "next/image";
import { MapPin } from "lucide-react";
import { useRef, useState } from "react";
import profileGlassesImg from "@/public/profile-glasses.jpg";

export default function FloatingProfile() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, scale: 1 });

  const updateTilt = (clientX: number, clientY: number, scale = 1.02) => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const el = containerRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = (clientX - rect.left) / rect.width - 0.5;
    const y = (clientY - rect.top) / rect.height - 0.5;

    setTilt({
      rotateX: Number((-y * 10).toFixed(2)),
      rotateY: Number((x * 10).toFixed(2)),
      scale,
    });
  };

  const resetTilt = () => {
    setTilt({ rotateX: 0, rotateY: 0, scale: 1 });
  };

  return (
    <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
      <div
        ref={containerRef}
        onPointerEnter={(e) => updateTilt(e.clientX, e.clientY, 1.02)}
        onPointerMove={(e) => updateTilt(e.clientX, e.clientY, 1.02)}
        onPointerDown={(e) => updateTilt(e.clientX, e.clientY, 1.03)}
        onPointerUp={(e) => updateTilt(e.clientX, e.clientY, 1.01)}
        onPointerLeave={resetTilt}
        onPointerCancel={resetTilt}
        className="profile-float w-full max-w-[330px] touch-manipulation select-none cursor-pointer"
      >
        <figure
          className="profile-interactive w-full bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl p-3 shadow-[0_20px_38px_rgba(0,0,0,0.45)]"
          style={{
            transform: `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale(${tilt.scale})`,
          }}
        >
          <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-[var(--bg-subtle)]">
            <Image
              src={profileGlassesImg}
              alt="Foto potret Muhammad Ibnu Wafdan"
              className="object-cover object-top"
              sizes="(max-width: 640px) 300px, 330px"
              fill
              priority
            />
          </div>
          <figcaption className="pt-3 px-1 flex items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
            <span className="font-semibold text-[var(--ink-primary)]">Muhammad Ibnu Wafdan</span>
            <span className="inline-flex items-center gap-1 text-[var(--periwinkle)]">
              <MapPin size={12} aria-hidden="true" />
              Indonesia
            </span>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
