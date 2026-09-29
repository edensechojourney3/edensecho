import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond, Inter } from "next/font/google";

import { asset } from "@/config/deployment";
import { siteConfig } from "@/config/site";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

const cinzel = Cinzel({ variable: "--font-cinzel", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — A mythic science fiction trilogy by ${siteConfig.author}`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.author, url: siteConfig.url }],
  creator: siteConfig.author,
  keywords: [
    "Eden's Echo",
    "Edner Emmanuel",
    "science fiction trilogy",
    "mythic science fiction",
    "The Division of Humanity",
    "The Mechanical Apocalypse",
    "The Awakening of the Ancient Enemy",
  ],
  // Declared here rather than as app/ icon files because Next skips favicon.ico under a basePath.
  icons: {
    icon: [
      { url: asset("/favicon.ico"), sizes: "48x48" },
      { url: asset("/icons/favicon-32.png"), sizes: "32x32", type: "image/png" },
      { url: asset("/icons/favicon-192.png"), sizes: "192x192", type: "image/png" },
    ],
    apple: { url: asset("/icons/apple-touch-icon.png"), sizes: "180x180" },
  },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: siteConfig.name,
    title: `${siteConfig.name} — a trilogy by ${siteConfig.author}`,
    description: siteConfig.description,
    locale: siteConfig.locale,
    images: [{ url: "/og/home.png", width: 1200, height: 630, alt: "The three covers of the Eden's Echo trilogy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — a trilogy by ${siteConfig.author}`,
    description: siteConfig.description,
    images: ["/og/home.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#070b17",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cinzel.variable} ${cormorant.variable} ${inter.variable} dark h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only z-50 rounded bg-gold px-4 py-2 text-abyss focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
