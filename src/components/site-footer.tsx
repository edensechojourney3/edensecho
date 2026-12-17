import Link from "next/link";
import Image from "next/image";

import { asset } from "@/config/deployment";
import { navItems, siteConfig } from "@/config/site";
import { books } from "@/content/books";
import { Filigree } from "@/components/ornaments";

const socialLabels: Record<string, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  x: "X",
  tiktok: "TikTok",
  goodreads: "Goodreads",
};

export function SiteFooter() {
  const socials = Object.entries(siteConfig.social).filter(([, url]) => url);

  return (
    <footer className="mt-24 border-t border-border/60 bg-abyss/90">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <Image src={asset("/brand/emblem-96.webp")} alt="" width={44} height={44} className="rounded-full ring-1 ring-gold/40" />
            <div>
              <p className="font-display text-gilded text-lg tracking-[0.18em]">EDEN&rsquo;S ECHO</p>
              <p className="eyebrow">A trilogy by {siteConfig.author}</p>
            </div>
          </div>
          <p className="max-w-sm font-serif text-lg text-muted-foreground">
            {siteConfig.author} writes mythic science fiction exploring consciousness, technology, and the future of
            humanity.
          </p>
          {socials.length > 0 && (
            <ul className="flex flex-wrap gap-4 text-sm">
              {socials.map(([key, url]) => (
                <li key={key}>
                  <a href={url} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-gold">
                    {socialLabels[key] ?? key}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <p className="eyebrow mb-4">The trilogy</p>
          <ul className="flex flex-col gap-2 font-serif text-lg">
            {books.map((b) => (
              <li key={b.slug}>
                <Link href={`/books/${b.slug}/`} className="text-parchment/80 hover:text-gold">
                  <span className="text-gold-dim">{b.number}.</span> {b.seriesTitle}: {b.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4">Explore</p>
          <ul className="flex flex-col gap-2 font-serif text-lg">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-parchment/80 hover:text-gold">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="flex flex-col items-center gap-3 border-t border-border/40 px-4 py-6 text-center text-xs text-muted-foreground">
        <Filigree className="w-40 opacity-60" />
        <p>
          © {new Date().getFullYear()} {siteConfig.author}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
