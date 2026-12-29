"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import profileCutoutImg from "@/public/profile-cutout.png";
import spidermanFullImg from "@/public/spiderman-full.png";

export default function AboutPortrait() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pointer, setPointer] = useState({ x: 50, y: 45, active: false });

  const handlePointer = (clientX: number, clientY: number, active: boolean) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((clientY - rect.top) / rect.height) * 100));
    setPointer({ x, y, active });
  };

  return (
    <div className="flex justify-center">
      <div
        ref={containerRef}
        onPointerEnter={(e) => handlePointer(e.clientX, e.clientY, true)}
        onPointerMove={(e) => handlePointer(e.clientX, e.clientY, true)}
        onPointerDown={(e) => handlePointer(e.clientX, e.clientY, true)}
        onPointerLeave={() => setPointer((prev) => ({ ...prev, active: false }))}
        onPointerCancel={() => setPointer((prev) => ({ ...prev, active: false }))}
        className="mascot-bob relative w-[285px] sm:w-[345px] lg:w-[375px] aspect-[572/1024] portrait-bottom-fade overflow-hidden cursor-pointer select-none touch-manipulation"
      >
        {/* Base Cutout Photo — masked out inside the Spider-Man circle so ears/collar never poke out */}
        <div
          className="absolute inset-0"
          style={
            pointer.active
              ? {
                  WebkitMaskImage: `radial-gradient(circle 125px at ${pointer.x}% ${pointer.y}%, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 44%, rgba(0,0,0,1) 76%)`,
                  maskImage: `radial-gradient(circle 125px at ${pointer.x}% ${pointer.y}%, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 44%, rgba(0,0,0,1) 76%)`,
                }
              : undefined
          }
        >
          <Image
            src={profileCutoutImg}
            alt="Foto Muhammad Ibnu Wafdan"
            fill
            sizes="(max-width: 640px) 285px, (max-width: 1024px) 345px, 375px"
            className="object-contain object-top"
            priority
          />
        </div>

        {/* Seamless Round-Head Spider-Man Mask + Suit Reveal */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            opacity: pointer.active ? 1 : 0,
            WebkitMaskImage: `radial-gradient(circle 125px at ${pointer.x}% ${pointer.y}%, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 46%, rgba(0,0,0,0) 78%)`,
            maskImage: `radial-gradient(circle 125px at ${pointer.x}% ${pointer.y}%, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 46%, rgba(0,0,0,0) 78%)`,
          }}
        >
          <Image
            src={spidermanFullImg}
            alt=""
            fill
            sizes="(max-width: 640px) 285px, (max-width: 1024px) 345px, 375px"
            className="object-contain object-top"
            priority
          />
        </div>

        {/* Crisp White Pointer Dot */}
        {pointer.active && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-slate-950 bg-white shadow"
            style={{ left: `${pointer.x}%`, top: `${pointer.y}%` }}
          />
        )}
      </div>
    </div>
  );
}
