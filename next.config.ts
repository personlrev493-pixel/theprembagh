import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // AVIF first, WebP fallback: roughly a third to half the bytes of the original JPEGs.
    formats: ["image/avif", "image/webp"],
    // The photos never change at the same URL, so cache the resized copies for a year.
    minimumCacheTTL: 60 * 60 * 24 * 365,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
