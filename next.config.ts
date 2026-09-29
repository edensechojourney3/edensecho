import type { NextConfig } from "next";

import { basePath, siteUrl } from "./src/config/deployment";

// Static export for GitHub Pages: no server, no API routes, no middleware.
const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  allowedDevOrigins: ["127.0.0.1"],
  env: { NEXT_PUBLIC_SITE_URL: siteUrl },
};

export default nextConfig;
