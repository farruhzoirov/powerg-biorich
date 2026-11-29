import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Next/Vercel resize every image to the size it is shown at and serve AVIF/WebP.
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85, 92],
    // Long browser/CDN cache for optimized images (files in /public are versioned by deploy).
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};

export default nextConfig;
