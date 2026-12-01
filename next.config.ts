
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/Fitme",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
