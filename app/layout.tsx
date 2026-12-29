import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import "./globals.css";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ibnuwafdan.vercel.app";
const fullName = "Muhammad Ibnu Wafdan";
const siteDescription =
  "Portofolio Muhammad Ibnu Wafdan, Junior Software Developer yang mengerjakan antarmuka web dengan Next.js, TypeScript, dan Tailwind CSS.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${fullName} | Junior Software Developer`,
    template: `%s | ${fullName}`,
  },
  description: siteDescription,
  keywords: [
    "Muhammad Ibnu Wafdan",
    "portfolio",
    "software developer",
    "web developer",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "fullstack",
    "frontend",
    "backend",
  ],
  authors: [{ name: fullName }],
  creator: fullName,
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteUrl,
    siteName: `Portfolio ${fullName}`,
    title: `${fullName} | Junior Software Developer`,
    description: siteDescription,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `Portfolio ${fullName}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${fullName} | Junior Software Developer`,
    description: siteDescription,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${jakartaSans.variable} ${jetbrainsMono.variable} relative`}>
        <ThemeProvider>
          <LanguageProvider>
            <Navbar />
            <main id="main-content" tabIndex={-1} className="relative z-10 flex-1 flex flex-col focus:outline-none">
              {children}
            </main>
            <Footer />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
