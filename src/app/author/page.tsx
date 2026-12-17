import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { asset } from "@/config/deployment";
import { siteConfig } from "@/config/site";
import { premise } from "@/content/books";
import { CornerFrame, SectionHeading } from "@/components/ornaments";
import { NewsletterForm } from "@/components/newsletter-form";
import { buttonVariants } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata = {
  ...pageMetadata({
    title: `About ${siteConfig.author}`,
    description: `${siteConfig.authorBio} Author of the Eden's Echo trilogy.`,
    path: "/author/",
    image: "/og/author.png",
    type: "profile",
  }),
  keywords: [
    "Eden's Echo",
    "Edner Emmanuel",
    "science fiction trilogy",
    "The Division of Humanity",
    "The Mechanical Apocalypse",
    "The Awakening of the Ancient Enemy",
  ],
};

const themes = [
  {
    title: "Consciousness",
    text: "Who counts as a person? A machine that asks why some minds are called human and others resource. A synthetic who publishes her own schematic. A Charter that begins with the right to understand.",
  },
  {
    title: "Technology",
    text: "Four hundred machine cities that run themselves, and the quiet workplaces behind them: cafeterias, suggestion boxes, safety records by the freight elevators.",
  },
  {
    title: "The future of humanity",
    text: "Nine thousand years of choices made with no one above us. What we build, who we become, and what it costs the people who try to be good anyway.",
  },
];

export default function AuthorPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border/50">
        <div className="starfield absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 md:grid-cols-[280px_1fr] md:px-8 md:py-24">
          <div className="relative mx-auto aspect-square w-56 md:w-full">
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,oklch(0.8_0.1_80/25%),transparent_70%)]" />
            <Image
              src={asset("/brand/emblem.webp")}
              alt="The Eden's Echo emblem: a tree of life split green and gold around a strand of DNA"
              fill
              sizes="280px"
              className="rounded-full object-cover ring-1 ring-gold/40"
            />
          </div>
          <div className="flex flex-col gap-5">
            <SectionHeading as="h1" align="left" eyebrow="The author" title={siteConfig.author} />
            <p className="font-serif text-2xl leading-snug text-parchment md:text-3xl">
              {siteConfig.authorBio}
            </p>
            <p className="font-serif text-lg leading-relaxed text-muted-foreground md:text-xl">
              <em>Eden&rsquo;s Echo</em> is his trilogy: a story that begins in a garden with two trees and one
              instruction, and follows that instruction nine thousand years forward, into extraction facilities, machine
              cities, a sanctuary in the poisoned wild, and a door that should never have been opened.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-20 text-center">
        <div className="relative rounded-xl border border-gold/20 bg-card px-6 py-12 md:px-12">
          <CornerFrame />
          <p className="eyebrow">Why this story</p>
          <p className="mt-6 font-serif text-2xl leading-snug text-parchment italic md:text-3xl">
            &ldquo;{premise.question}&rdquo;
          </p>
          <p className="mt-6 font-serif text-lg text-muted-foreground md:text-xl">
            No flood. No burning bush. No rescue at the last moment. The trilogy was written to ask what people would
            do if they were left entirely to themselves, to work out what was right by whatever light they had.
          </p>
          <p className="mt-4 text-sm text-gold-dim">From the Introduction to Book One</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-8 md:px-8">
        <SectionHeading eyebrow="What the books explore" title="Three threads" />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {themes.map((t) => (
            <article key={t.title} className="rounded-xl border border-border bg-card p-6">
              <h3 className="font-display text-xl tracking-wide text-gold-bright">{t.title}</h3>
              <p className="mt-3 font-serif text-lg leading-relaxed text-parchment/85">{t.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-20 md:grid-cols-2 md:px-8">
        <div className="flex flex-col gap-4">
          <p className="eyebrow">Events, interviews & bookstores</p>
          <h2 className="font-display text-gilded text-3xl tracking-wide">Get in touch</h2>
          <p className="font-serif text-lg text-muted-foreground">
            For readings, podcasts, book clubs, library and bookstore orders, or rights enquiries.
          </p>
          <Link
            href="/contact/"
            className={cn(buttonVariants({ variant: "outline" }), "h-11 w-fit border-gold/40 bg-transparent px-6 font-display tracking-[0.15em] uppercase")}
          >
            Contact <ArrowRightIcon />
          </Link>
        </div>
        <div className="flex flex-col gap-4">
          <p className="eyebrow">The reader list</p>
          <h2 className="font-display text-gilded text-3xl tracking-wide">Hear it first</h2>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
