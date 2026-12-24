import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: __dirname,
  poweredByHeader: false,
  images: { formats: ["image/webp"] },
};

export default nextConfig;
