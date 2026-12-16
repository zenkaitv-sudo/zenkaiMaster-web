import type { NextConfig } from "next";

// next.js configuration keeping image optimization enabled for local store and studio assets
const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
