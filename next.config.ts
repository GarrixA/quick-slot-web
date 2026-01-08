import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
    // Increase cache TTL for optimized images
    minimumCacheTTL: 60,
  },
};

export default nextConfig;
