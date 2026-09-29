import type { Metadata } from "next";

import { siteConfig } from "@/config/site";

export function pageMetadata({
  title,
  description,
  path,
  image = "/og/home.png",
  imageAlt,
  type = "website",
}: {
  title: string;
  description: string;
  /** Path with trailing slash, e.g. "/world/". */
  path: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "book" | "profile";
}): Metadata {
  const images = [{ url: image, width: 1200, height: 630, alt: imageAlt ?? title }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: type === "website" ? "website" : type,
      url: path,
      siteName: siteConfig.name,
      title,
      description,
      images,
      locale: siteConfig.locale,
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
