import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Hubungi Muhammad Ibnu Wafdan untuk peluang kolaborasi, proyek freelance, tawaran magang, atau diskusi teknis. Formulir kontak tersedia langsung di halaman ini.",
  openGraph: {
    title: "Kontak | Muhammad Ibnu Wafdan",
    description:
      "Hubungi Muhammad Ibnu Wafdan untuk peluang kolaborasi, proyek freelance, atau diskusi teknis.",
    url: "/kontak",
  },
};

export default function KontakLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
