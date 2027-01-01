import Link from "next/link";

import { asset } from "@/config/deployment";
import { books } from "@/content/books";
import { CornerFrame, SectionHeading } from "@/components/ornaments";
import { buttonVariants } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Saga",
  description:
    "Eden's Echo is coming to the screen. Watch the trailer, and stay tuned for Season 1.",
  path: "/saga/",
  image: "/video/trailer-poster.jpg",
  imageAlt: "Title card from the Eden's Echo trailer",
});

const seasons: { season: string; book: (typeof books)[number]; line?: string }[] = [
  {
    season: "Season 1",
    book: books[0],
    line: books[0].text?.hook,
  },
  {
    season: "Season 2",
    book: books[1],
  },
  {
    season: "Season 3",
    book: books[2],
  },
];

export default function SagaPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border/50">
        <div className="starfield absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative mx-auto max-w-5xl px-4 py-12 md:px-8 md:py-16">
          <SectionHeading as="h1" eyebrow="The Eden's Echo saga" title="Saga">
            Eden&rsquo;s Echo is coming to the screen. Watch the trailer, and stay tuned for Season 1.
          </SectionHeading>

          <div className="relative mt-10">
            <CornerFrame className="-inset-2 md:-inset-3" />
            <div className="gilded-frame overflow-hidden bg-abyss">
              <video
                className="aspect-video h-auto w-full bg-abyss"
                controls
                playsInline
                preload="metadata"
                poster={asset("/video/trailer-poster.jpg")}
                width={1920}
                height={1080}
              >
                <source src={asset("/video/trailer-web.mp4")} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
          <p className="mt-4 text-center font-serif text-base text-muted-foreground md:text-lg">
            Music: &ldquo;Song Of The Forge&rdquo; by{" "}
            <a
              href="https://www.scottbuckley.com.au/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-parchment/90 underline decoration-gold/40 underline-offset-4 hover:text-gold"
            >
              Scott Buckley
            </a>
            ,{" "}
            <a
              href="https://creativecommons.org/licenses/by/4.0/"
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap text-parchment/90 underline decoration-gold/40 underline-offset-4 hover:text-gold"
            >
              CC BY 4.0
            </a>
            .
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <SectionHeading eyebrow="Three seasons" title="Coming soon">
          Each season follows one book of the trilogy.
        </SectionHeading>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {seasons.map(({ season, book, line }) => (
            <article
              key={season}
              className="flex flex-col gap-3 rounded-xl border border-border bg-card p-6"
            >
              <p className="eyebrow">{season}</p>
              <h2 className="font-display text-2xl tracking-wide text-gold-bright">{book.title}</h2>
              <p className="font-display text-sm tracking-[0.2em] text-parchment uppercase">Coming soon</p>
              <p className="font-serif text-lg leading-relaxed text-muted-foreground">
                Based on {book.label}, {book.title}.
              </p>
              {line ? (
                <p className="font-serif text-lg leading-relaxed text-parchment/85 italic">{line}</p>
              ) : null}
              <Link
                href={`/books/${book.slug}/`}
                className={cn(
                  buttonVariants({ variant: "ghost" }),
                  "mt-auto h-11 w-fit px-0 font-display tracking-[0.15em] text-gold uppercase hover:bg-transparent"
                )}
              >
                View {book.label}
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
