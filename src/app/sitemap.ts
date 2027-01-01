import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { books } from "@/content/books";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/books/", ...books.map((b) => `/books/${b.slug}/`), "/saga/", "/world/", "/characters/", "/author/", "/contact/"];
  return paths.map((path) => ({
    url: `${siteConfig.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : path.startsWith("/books/") ? 0.9 : 0.7,
  }));
}
