import { Download, ExternalLink } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex-1 w-full relative overflow-hidden flex items-center justify-center min-h-[calc(100vh-4rem)] py-12">
      {/* Background abstract gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[var(--color-primary-glow)] rounded-full blur-[120px] opacity-30 pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-[var(--color-primary-glow)] rounded-full blur-[100px] opacity-20 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-8 grid lg:grid-cols-2 gap-10 lg:gap-8 items-center z-10">

        {/* Left Content */}
        <div className="flex flex-col gap-5 sm:gap-6 text-center lg:text-left order-2 lg:order-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-card-bg)] border border-[var(--color-card-border)] w-fit mx-auto lg:mx-0">
            <span className="w-2 h-2 rounded-full bg-[var(--color-primary)] animate-pulse" />
            <span className="text-xs font-medium text-slate-300">Available for new opportunities</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            Hi, I&apos;m <br />
            <span className="text-[var(--color-primary)] text-glow">Muhammad Ibnu Wafdan</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            Professional software engineer specializing in{" "}
            <span className="text-slate-200 font-medium">Backend & Frontend Architecture</span>. Building robust, scalable, and beautifully designed digital experiences.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-2 sm:mt-4 justify-center lg:justify-start">
            <Link
              href="/cv.pdf"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[var(--color-primary)] text-[#020617] font-semibold transition-all hover:glow-cyan hover:-translate-y-1 text-sm sm:text-base"
            >
              <Download size={18} />
              Download CV
            </Link>

            <Link
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-transparent border-2 border-[var(--color-primary)] text-[var(--color-primary)] font-semibold transition-all hover:bg-[var(--color-primary-glow)] hover:text-white text-sm sm:text-base"
            >
              View LinkedIn Profile
              <ExternalLink size={18} />
            </Link>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-6 sm:pt-8 mt-4 sm:mt-8 border-t border-[var(--color-card-border)]">
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-bold text-white">5+</span>
              <span className="text-xs sm:text-sm text-slate-400">Years of Experience</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-bold text-white">20+</span>
              <span className="text-xs sm:text-sm text-slate-400">Global Clients</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-bold text-white">100+</span>
              <span className="text-xs sm:text-sm text-slate-400">Professional Network</span>
            </div>
          </div>
        </div>

        {/* Right Content - Profile Image */}
        <div className="flex justify-center lg:justify-end relative order-1 lg:order-2">
          <div className="relative w-[220px] h-[280px] sm:w-[280px] sm:h-[360px] md:w-[340px] md:h-[430px] lg:w-[380px] lg:h-[480px] rounded-2xl border border-[var(--color-primary)]/50 bg-[var(--color-card-bg)] backdrop-blur-sm p-3 sm:p-4 overflow-hidden glow-cyan group hover:-translate-y-2 transition-transform duration-500 ease-out">
            <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent z-10 opacity-60" />

            <div className="w-full h-full rounded-xl bg-slate-800 flex items-center justify-center overflow-hidden relative">
              <Image
                src="/profile.jpg"
                alt="Muhammad Ibnu Wafdan"
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                priority
              />
            </div>

            <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 z-20">
              <div className="px-3 py-1.5 sm:px-4 sm:py-2 bg-[#020617]/80 backdrop-blur-md rounded-lg border border-slate-700">
                <p className="text-xs sm:text-sm font-medium text-[var(--color-primary)]">System Architect</p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Major Highlight & Current Focus */}
      <div className="container mx-auto px-4 sm:px-8 mt-16 sm:mt-24 mb-8 sm:mb-12 z-10 relative absolute bottom-0 left-0 right-0">
        <div className="grid md:grid-cols-3 gap-6 sm:gap-8">

          {/* Major Highlight */}
          <div className="md:col-span-2 relative group rounded-2xl border border-[var(--color-primary)]/30 bg-[#020617]/80 backdrop-blur-md p-6 sm:p-8 overflow-hidden hover:border-[var(--color-primary)] transition-colors">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-primary-glow)] blur-[80px] opacity-40 group-hover:opacity-60 transition-opacity" />
            <div className="relative z-10">
              <div className="inline-block px-3 py-1 mb-4 rounded-full bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 text-[var(--color-primary)] text-xs font-bold tracking-wider uppercase">
                Major Highlight
              </div>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-3 sm:mb-4">
                Hybrid AI: Fuzzy-Perceptron Inference Engine
              </h2>
              <p className="text-slate-400 leading-relaxed text-sm sm:text-base max-w-2xl">
                Developing an advanced predictive engine that elegantly combines the precise learning capabilities of Neural Networks with the rule-based interpretability of Fuzzy Logic. This hybrid system is designed for robust decision-making in environments with high uncertainty and imprecise data inputs.
              </p>
            </div>
          </div>

          {/* Current Focus */}
          <div className="md:col-span-1 rounded-2xl border border-slate-800 bg-[#020617]/50 p-6 sm:p-8 flex flex-col justify-center">
            <h3 className="text-lg sm:text-xl font-bold text-white mb-3 sm:mb-4 border-b border-slate-800 pb-3">
              Current Focus
            </h3>
            <p className="text-slate-400 leading-relaxed text-sm">
              Currently exploring the intersections of <strong>Modern Web Systems</strong> and <strong>AI Architectures</strong>. Deep diving into edge computing, serverless databases, and how predictive models can enhance real-time user experiences without compromising performance.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
