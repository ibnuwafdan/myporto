import type { Metadata } from "next";
import { readAwardsJson, readCertificatesJson, readProjectsJson } from "@/lib/projects-data";
import HeroParallax from "@/components/sections/HeroParallax";
import AboutAndCareer from "@/components/sections/AboutAndCareer";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ContactSection from "@/components/sections/ContactSection";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Beranda",
  description:
    "Portofolio resmi Muhammad Ibnu Wafdan — Full Stack Developer & mahasiswa Fakultas Teknik Universitas Negeri Surabaya.",
  openGraph: {
    title: "Muhammad Ibnu Wafdan | Portofolio",
    description:
      "Portofolio resmi Muhammad Ibnu Wafdan — Full Stack Developer & mahasiswa Fakultas Teknik Universitas Negeri Surabaya.",
    url: "/",
  },
};

export default async function Home() {
  const [initialProjects, certificates, awards] = await Promise.all([
    readProjectsJson(),
    readCertificatesJson(),
    readAwardsJson(),
  ]);

  return (
    <div className="flex-1 w-full text-[var(--ink-primary)]">
      <HeroParallax />

      <AboutAndCareer
        projects={initialProjects}
        certificates={certificates}
        awards={awards}
      />

      <ProjectsSection
        initialProjects={initialProjects}
        certificates={certificates}
        awards={awards}
      />

      <ContactSection />
    </div>
  );
}
