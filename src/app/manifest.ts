import type { MetadataRoute } from "next";

import { asset } from "@/config/deployment";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.name,
    description: siteConfig.description,
    start_url: asset("/"),
    scope: asset("/"),
    display: "standalone",
    background_color: "#070b17",
    theme_color: "#070b17",
    icons: [
      { src: asset("/icons/icon-192.png"), sizes: "192x192", type: "image/png" },
      { src: asset("/icons/icon-512.webp"), sizes: "512x512", type: "image/webp" },
    ],
  };
}
