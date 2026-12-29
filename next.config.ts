import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // -------------------------------------------------------------------------
  // Image optimisation
  // -------------------------------------------------------------------------
  images: {
    // Allow Next.js to optimise Unsplash images used as project thumbnails.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],

    // Serve AVIF first (smaller), WebP as fallback — both better than JPEG/PNG.
    formats: ["image/avif", "image/webp"],

    // Keep optimised images cached for 31 days on the server.
    minimumCacheTTL: 60 * 60 * 24 * 31,

    // Device breakpoints used to generate responsive srcsets.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],

    // Image sizes used for images with a `sizes` prop (smaller than full-width).
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  // Remove the X-Powered-By: Next.js header for a minor security hardening.
  poweredByHeader: false,
};

export default nextConfig;

