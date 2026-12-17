import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";

import { books, getBook } from "@/content/books";
import { siteConfig } from "@/config/site";
import { BookCover } from "@/components/book-cover";
import { BuyDialog } from "@/components/buy-dialog";
import { BuyOptions } from "@/components/buy-options";
import { CornerFrame, Filigree, SectionHeading } from "@/components/ornaments";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return books.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: PageProps<"/books/[slug]">) {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book) return {};
  return pageMetadata({
    title: `${book.seriesTitle}: ${book.title} (${book.label})`,
    description: book.text
      ? `${book.status} ${book.text.blurb[0]} ${book.text.blurb[1]}`.slice(0, 300)
      : `${book.seriesTitle}, ${book.label}: ${book.title}, by ${siteConfig.author}. ${book.status}`.trim(),
    path: `/books/${book.slug}/`,
    image: book.og,
    imageAlt: `Cover of Eden's Echo, ${book.label}: ${book.title}`,
    type: "book",
  });
}

export default async function BookPage({ params }: PageProps<"/books/[slug]">) {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book) notFound();

  const prev = books.find((b) => b.number === book.number - 1);
  const next = books.find((b) => b.number === book.number + 1);
  const text = book.text;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: `${book.seriesTitle}: ${book.title}`,
    author: { "@type": "Person", name: siteConfig.author },
    ...(text && {
      bookFormat: "https://schema.org/Paperback",
      numberOfPages: Number(text.details.find((d) => d.label === "Print length")?.value.split(" ")[0]),
      description: text.blurb.join(" "),
      datePublished: "2027-01-05",
    }),
    image: `${siteConfig.url}${book.cover}`,
    url: `${siteConfig.url}/books/${book.slug}/`,
    isPartOf: { "@type": "BookSeries", name: "Eden's Echo" },
    position: book.number,
    genre: "Science fiction",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="relative overflow-hidden border-b border-border/50">
        <div className="starfield absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-14 md:px-8 lg:grid-cols-[400px_1fr] lg:gap-20 lg:py-20">
          <div className="mx-auto w-full max-w-[340px] lg:max-w-none">
            <BookCover book={book} priority sizes="(min-width: 1024px) 400px, 80vw" />
          </div>
          <div className="flex flex-col gap-5">
            <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
              <Link href="/books/" className="hover:text-gold">
                The Books
              </Link>{" "}
              / <span className="text-parchment">{book.label}</span>
            </nav>
            <p className="eyebrow">{book.seriesTitle} · {book.label}</p>
            <h1 className="font-display text-gilded text-4xl leading-tight font-semibold tracking-wide text-balance md:text-6xl">
              {book.title}
            </h1>
            <Filigree className="-ml-2" />
            <p className="font-display text-base tracking-[0.18em] text-parchment uppercase">{book.status}</p>
            {text ? (
              <>
              <div className="prose-mythic max-w-2xl">
                <p className="font-display !text-base tracking-[0.18em] !text-parchment uppercase">{text.blurb[0]}</p>
                {text.blurb.slice(1).map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="mt-2 flex flex-wrap gap-3">
                <BuyDialog book={book} />
                <a
                  href="#excerpt"
                  className="inline-flex h-11 items-center px-3 font-display text-sm tracking-[0.15em] text-gold uppercase hover:text-gold-bright"
                >
                  Read the opening
                </a>
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-border pt-6 sm:grid-cols-3">
                {text.details.map((d) => (
                  <div key={d.label}>
                    <dt className="eyebrow !text-[0.65rem]">{d.label}</dt>
                    <dd className="mt-1 font-serif text-lg text-parchment">{d.value}</dd>
                  </div>
                ))}
              </dl>
              </>
            ) : (
              <div className="mt-2">
                <BuyDialog book={book} />
              </div>
            )}
          </div>
        </div>
      </section>

      {text && (
        <>
          <section className="mx-auto max-w-3xl px-6 py-20 text-center md:py-24">
            <p className="eyebrow mb-6">From the Introduction</p>
            <div className="flex flex-col gap-4 font-serif text-2xl leading-snug text-parchment italic md:text-3xl">
              {text.introduction.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>

          <section id="excerpt" className="scroll-mt-20 border-y border-border/50 bg-abyss/60">
            <div className="mx-auto max-w-3xl px-4 py-20 md:py-24">
              <SectionHeading eyebrow="Excerpt" title={text.excerpt.chapter.split(" · ")[1]}>
                {text.excerpt.chapter.split(" · ")[0]}
              </SectionHeading>
              <div className="relative mt-12 rounded-xl border border-gold/15 bg-card px-6 py-10 md:px-12">
                <CornerFrame />
                <div className="prose-mythic">
                  {text.excerpt.paragraphs.map((p, i) =>
                    i === 0 ? (
                      <p key={i}>
                        <span className="float-left mt-1 mr-3 font-display text-6xl leading-[0.8] text-gold">{p[0]}</span>
                        {p.slice(1)}
                      </p>
                    ) : (
                      <p key={i}>{p}</p>
                    )
                  )}
                </div>
                <p className="mt-8 text-center font-display text-xs tracking-[0.3em] text-gold-dim uppercase">
                  The chapter continues in {book.title}
                </p>
              </div>
            </div>
          </section>

          <section id="buy" className="mx-auto grid max-w-7xl scroll-mt-20 gap-12 px-4 py-20 md:px-8 lg:grid-cols-[1fr_1.3fr]">
            <div className="flex flex-col gap-6">
              <SectionHeading align="left" eyebrow="Get the book" title="Formats & retailers" />
              <p className="font-serif text-lg text-muted-foreground">
                Printed on cream paper in a 6 × 9 in trim through IngramSpark, and available to order from any bookstore.
                Signed copies direct from the author are planned.
              </p>
              <Accordion className="border-t border-border">
                <AccordionItem value="contents">
                  <AccordionTrigger className="font-display tracking-[0.15em] text-gold uppercase">
                    Contents · {text.chapters.length} chapters
                  </AccordionTrigger>
                  <AccordionContent>
                    <ol className="grid gap-x-6 gap-y-1.5 font-serif text-base text-parchment/80 sm:grid-cols-2">
                      {text.chapters.map((c, i) => (
                        <li key={c} className="flex gap-3">
                          <span className="w-6 shrink-0 text-right text-gold-dim tabular-nums">{i + 1}</span>
                          {c}
                        </li>
                      ))}
                    </ol>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
            <div className="relative rounded-xl border border-gold/20 bg-card p-6 md:p-8">
              <CornerFrame />
              <BuyOptions slug={book.slug} title={book.title} />
            </div>
          </section>
        </>
      )}

      <nav aria-label="Trilogy" className="mx-auto grid max-w-7xl gap-4 px-4 md:grid-cols-2 md:px-8">
        {prev ? (
          <Link
            href={`/books/${prev.slug}/`}
            className="group flex items-center gap-4 rounded-xl border border-border p-5 transition-colors hover:border-gold/50"
          >
            <ArrowLeftIcon className="size-5 text-gold transition group-hover:-translate-x-1" />
            <span>
              <span className="eyebrow block">Previous · {prev.label}</span>
              <span className="font-display text-lg tracking-wide text-parchment">{prev.seriesTitle}: {prev.title}</span>
            </span>
          </Link>
        ) : (
          <div className="hidden md:block" />
        )}
        {next && (
          <Link
            href={`/books/${next.slug}/`}
            className="group flex items-center justify-end gap-4 rounded-xl border border-border p-5 text-right transition-colors hover:border-gold/50"
          >
            <span>
              <span className="eyebrow block">Next · {next.label}</span>
              <span className="font-display text-lg tracking-wide text-parchment">{next.seriesTitle}: {next.title}</span>
            </span>
            <ArrowRightIcon className="size-5 text-gold transition group-hover:translate-x-1" />
          </Link>
        )}
      </nav>
    </>
  );
}
