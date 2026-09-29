import type { NextConfig } from "next";

// Static export for GitHub Pages: no server, no API routes, no middleware.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
