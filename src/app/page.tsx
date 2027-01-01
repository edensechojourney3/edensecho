import Link from "next/link";
import { ArrowRightIcon, BookOpenIcon } from "lucide-react";

import { books, premise } from "@/content/books";
import { lineages } from "@/content/world";
import { copyrightNotice, siteConfig } from "@/config/site";
import { BookCover } from "@/components/book-cover";
import { BuyDialog } from "@/components/buy-dialog";
import { FeaturedCharacters } from "@/components/featured-characters";
import { CornerFrame, DnaHelix, Filigree, SectionHeading } from "@/components/ornaments";
import { LineageCard } from "@/components/lineage-card";
import { NewsletterForm } from "@/components/newsletter-form";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const bookJsonLd = {
  "@context": "https://schema.org",
  "@type": "BookSeries",
  name: "Eden's Echo",
  author: { "@type": "Person", name: siteConfig.author },
  url: siteConfig.url,
  hasPart: books.map((b) => ({
    "@type": "Book",
    name: `${b.seriesTitle}: ${b.title}`,
    position: b.number,
    url: `${siteConfig.url}/books/${b.slug}/`,
    image: `${siteConfig.url}${b.cover}`,
  })),
};

export default function HomePage() {
  const [first] = books;
  const opening = first.text?.excerpt;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bookJsonLd) }} />

      <section className="relative overflow-hidden">
        <div className="starfield absolute inset-0 opacity-70" aria-hidden="true" />
        <div className="circuit-lines absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pt-14 pb-20 md:px-8 lg:grid-cols-[1.05fr_1fr] lg:pt-24 lg:pb-28">
          <div className="flex flex-col items-center gap-6 text-center lg:items-start lg:text-left">
            <p className="eyebrow">A trilogy by {siteConfig.author}</p>
            <h1 className="font-display text-gilded text-5xl leading-[1.05] font-semibold tracking-[0.06em] sm:text-6xl xl:text-7xl">
              Eden&rsquo;s Echo
            </h1>
            <Filigree className="lg:-ml-2" />
            <p className="font-display text-lg tracking-[0.2em] text-parchment uppercase md:text-xl">
              {siteConfig.tagline}
            </p>
            <p className="max-w-xl font-serif text-xl leading-relaxed text-muted-foreground md:text-2xl">
              Four kinds of human being came out of one garden. For three thousand years the Immortals have ruled,
              the Eternals have been harvested, the Primals have kept to the wild, and the Medians have built
              everything. Then one technician opens a chamber she was told to leave closed.
            </p>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <Link
                href={`/books/${first.slug}/`}
                className={cn(buttonVariants(), "h-12 px-7 font-display tracking-[0.15em] uppercase")}
              >
                <BookOpenIcon /> Begin with Book One
              </Link>
              <Link
                href="/world/"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "h-12 border-gold/40 bg-transparent px-7 font-display tracking-[0.15em] uppercase"
                )}
              >
                Explore the world
              </Link>
            </div>
            <Link
              href="/saga/"
              className="font-display text-sm tracking-[0.18em] text-gold uppercase hover:text-gold-bright"
            >
              Watch the trailer
            </Link>
          </div>

          <div className="relative mx-auto flex h-[420px] w-full max-w-[560px] items-center justify-center sm:h-[520px]">
            <DnaHelix className="absolute inset-y-0 left-1/2 -translate-x-1/2 opacity-60" />
            <div
              className="absolute inset-0 rounded-full bg-[radial-gradient(circle,oklch(0.8_0.1_80/18%),transparent_65%)]"
              aria-hidden="true"
            />
            {books.map((book, i) => (
              <Link
                key={book.slug}
                href={`/books/${book.slug}/`}
                aria-label={`${book.label}: ${book.title}`}
                className={cn(
                  "absolute w-[42%] transform-gpu transition duration-500 will-change-transform hover:z-30 hover:-translate-y-3",
                  i === 0 && "z-10 -translate-x-[62%] -rotate-6",
                  i === 1 && "z-20 -translate-y-6",
                  i === 2 && "z-10 translate-x-[62%] rotate-6"
                )}
              >
                <BookCover book={book} priority sizes="(min-width: 1024px) 240px, 40vw" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border/50 bg-abyss/60">
        <div className="relative mx-auto max-w-4xl px-6 py-20 text-center md:py-28">
          <CornerFrame className="inset-6 md:inset-10" />
          <p className="eyebrow mb-6">The question</p>
          <blockquote className="font-serif text-3xl leading-snug text-parchment italic md:text-4xl">
            &ldquo;{premise.question}&rdquo;
          </blockquote>
          <div className="mx-auto mt-8 flex max-w-2xl flex-col gap-3 font-serif text-lg text-muted-foreground md:text-xl">
            {premise.followUps.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <p className="mt-8 font-display text-sm tracking-[0.3em] text-gold uppercase">Let us find out.</p>
        </div>
      </section>

      <section id="trilogy" className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28">
        <SectionHeading eyebrow="The trilogy" title="Three books. One door.">
          Read in order. Each volume opens where the last one closed, and each asks what it costs to be good with
          no one watching.
        </SectionHeading>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {books.map((book) => (
            <article key={book.slug} className="group flex flex-col items-center text-center">
              <Link href={`/books/${book.slug}/`} className="w-full max-w-[300px] transition group-hover:-translate-y-1">
                <BookCover book={book} sizes="(min-width: 768px) 300px, 80vw" />
              </Link>
              <p className="eyebrow mt-8">{book.label}</p>
              <p className="mt-2 font-display text-sm tracking-[0.18em] text-parchment uppercase">{book.seriesTitle}</p>
              <h3 className="mt-2 md:min-h-[4rem] font-display text-2xl tracking-wide text-balance text-gold-bright">
                <Link href={`/books/${book.slug}/`}>{book.title}</Link>
              </h3>
              <p className="mt-3 mb-6 max-w-xs font-serif text-lg text-muted-foreground italic">{book.status}</p>
              <div className="mt-auto flex flex-wrap justify-center gap-3">
                <Link
                  href={`/books/${book.slug}/`}
                  className={cn(buttonVariants({ variant: "ghost" }), "h-11 font-display tracking-[0.15em] text-gold uppercase")}
                >
                  Read more <ArrowRightIcon />
                </Link>
                <BuyDialog book={book} variant="outline" className="border-gold/40 bg-transparent" />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="characters" className="relative overflow-hidden border-y border-border/50 bg-abyss/60">
        <div className="starfield absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28">
          <SectionHeading eyebrow="The main characters" title="Five names. One broken world.">
            Maya, Bram, Ellie, Dominic, and Areia. Official portraits of the trilogy&rsquo;s leads, with introductions
            that stay with Book One.
          </SectionHeading>
          <div className="mt-14">
            <FeaturedCharacters />
          </div>
          <p className="mt-8 text-center text-sm text-muted-foreground">{copyrightNotice}</p>
          <div className="mt-8 text-center">
            <Link
              href="/characters/"
              className={cn(buttonVariants({ variant: "ghost" }), "h-11 font-display tracking-[0.15em] text-gold uppercase")}
            >
              Meet the characters <ArrowRightIcon />
            </Link>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-border/50 bg-abyss/60">
        <div className="starfield absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28">
          <SectionHeading eyebrow="The four lineages" title="One family. Four kinds of human being.">
            Some took from the Tree of Knowledge. Some from the Tree of Life. Some took from both. Some refused. What
            they took settled into the blood and did not come out again.
          </SectionHeading>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {lineages.map((l) => (
              <LineageCard key={l.id} lineage={l} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/world/"
              className={cn(buttonVariants({ variant: "ghost" }), "h-11 font-display tracking-[0.15em] text-gold uppercase")}
            >
              Enter the world & glossary <ArrowRightIcon />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 md:px-8 md:py-28 lg:grid-cols-[1fr_1.2fr]">
        {opening && (
          <div className="relative rounded-xl border border-gold/20 bg-card p-8 md:p-12">
            <CornerFrame />
            <p className="eyebrow">From {opening.chapter}</p>
            <p className="mt-6 font-serif text-2xl leading-snug text-parchment md:text-3xl">
              <span className="float-left mr-3 font-display text-6xl leading-[0.8] text-gold">M</span>
              aya Voss-Keda had seventeen minutes to decide whether she was still the woman she had spent twenty-eight
              years pretending to be.
            </p>
            <Link
              href={`/books/${first.slug}/#excerpt`}
              className={cn(buttonVariants({ variant: "ghost" }), "mt-6 -ml-3 h-11 font-display tracking-[0.15em] text-gold uppercase")}
            >
              Read the opening <ArrowRightIcon />
            </Link>
          </div>
        )}
        <div className="flex flex-col gap-5">
          <SectionHeading align="left" eyebrow="The reader list" title="Hear it first.">
            Release dates, new formats, signed editions and the occasional dispatch from the Reclaimed Territories.
            Nothing else.
          </SectionHeading>
          <NewsletterForm className="max-w-lg" />
        </div>
      </section>
    </>
  );
}
