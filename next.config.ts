import type { NextConfig } from "next";

// Static export for GitHub Pages: no server, no API routes, no middleware.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  allowedDevOrigins: ["127.0.0.1"],
};

export default nextConfig;
