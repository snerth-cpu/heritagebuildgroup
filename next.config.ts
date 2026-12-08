import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [{ source: "/garage-doors", destination: "/garages", permanent: true }];
  },
};

export default nextConfig;
