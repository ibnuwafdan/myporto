import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Proyek Unggulan",
  description:
    "Kumpulan proyek latihan web Muhammad Ibnu Wafdan: website profil usaha, katalog produk, landing page, dan portofolio pribadi yang dibangun dengan teknologi modern.",
  openGraph: {
    title: "Proyek Unggulan | Muhammad Ibnu Wafdan",
    description:
      "Kumpulan proyek latihan web: website profil usaha, katalog produk, landing page, dan portofolio pribadi.",
    url: "/proyek",
  },
};

export default function ProyekLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
