import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  transpilePackages: ["@designcodeio/threeui"],
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
