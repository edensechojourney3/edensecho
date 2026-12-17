import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { books } from "@/content/books";
import { BookCover } from "@/components/book-cover";
import { BuyDialog } from "@/components/buy-dialog";
import { SectionHeading } from "@/components/ornaments";
import { NewsletterForm } from "@/components/newsletter-form";
import { buttonVariants } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "The Books",
  description:
    "The Eden's Echo trilogy by Edner Emmanuel: The Division of Humanity, The Mechanical Apocalypse, and The Awakening of the Ancient Enemy. Formats and where to buy.",
  path: "/books/",
});

export default function BooksPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
      <SectionHeading as="h1" eyebrow="The Eden's Echo trilogy" title="The Books">
        A single story told in three volumes. Start with Book One.
      </SectionHeading>

      <div className="mt-16 flex flex-col gap-20">
        {books.map((book) => (
          <article
            key={book.slug}
            className="grid items-center gap-10 md:grid-cols-[280px_1fr] lg:grid-cols-[340px_1fr] lg:gap-16"
          >
            <Link href={`/books/${book.slug}/`} className="mx-auto w-full max-w-[300px] md:max-w-none">
              <BookCover book={book} sizes="(min-width: 1024px) 340px, (min-width: 768px) 280px, 80vw" />
            </Link>
            <div className="flex flex-col gap-4">
              <p className="eyebrow">{book.label}</p>
              <p className="font-display text-sm tracking-[0.18em] text-parchment uppercase">{book.seriesTitle}</p>
              <h2 className="font-display text-gilded text-3xl tracking-wide md:text-4xl">
                <Link href={`/books/${book.slug}/`}>{book.title}</Link>
              </h2>
              <p className="font-display text-sm tracking-[0.2em] text-parchment uppercase">{book.status}</p>
              {book.text ? (
                <>
                  <p className="font-display text-sm tracking-[0.2em] text-parchment uppercase">{book.text.blurb[0]}</p>
                  <p className="font-serif text-lg leading-relaxed text-muted-foreground md:text-xl">
                    {book.text.blurb[1]}
                  </p>
                </>
              ) : null}
              <div className="mt-2 flex flex-wrap gap-3">
                <BuyDialog book={book} />
                <Link
                  href={`/books/${book.slug}/`}
                  className={cn(
                    buttonVariants({ variant: "ghost" }),
                    "h-11 font-display tracking-[0.15em] text-gold uppercase"
                  )}
                >
                  {book.text ? "Details & excerpt" : "View the book"} <ArrowRightIcon />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      <section
        id="buy"
        className="mt-24 scroll-mt-24 rounded-2xl border border-gold/20 bg-card p-8 text-center md:p-12"
      >
        <SectionHeading eyebrow="Where to buy" title="Paperback, hardcover and eBook">
          Eden&rsquo;s Echo is published through IngramSpark and will be available from Amazon, Barnes &amp; Noble and
          bookstores everywhere, with signed copies direct from the author to follow. Choose a book to see live formats.
        </SectionHeading>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {books.map((book) => (
            <BuyDialog
              key={book.slug}
              book={book}
              variant="outline"
              className="border-gold/40 bg-transparent"
            />
          ))}
        </div>
        <div className="mx-auto mt-6 grid max-w-3xl gap-2 text-sm text-muted-foreground sm:grid-cols-3">
          {books.map((b) => (
            <p key={b.slug}>
              {b.label}: {b.title}
            </p>
          ))}
        </div>
        <div className="mx-auto mt-10 max-w-lg text-left">
          <p className="eyebrow mb-3 text-center">Get release-day news</p>
          <NewsletterForm interest="release" submitLabel="Notify me" />
        </div>
      </section>
    </div>
  );
}
