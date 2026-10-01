import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { lineages, timeline } from "@/content/world";
import { CornerFrame, SectionHeading } from "@/components/ornaments";
import { GlossaryExplorer } from "@/components/glossary-explorer";
import { LineageCard } from "@/components/lineage-card";
import { buttonVariants } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "World & Glossary",
  description:
    "The world of Eden's Echo: the four lineages (Immortals, Eternals, Primals, Medians), the Royal line, EDEN, the Cherubim, and the places and things of the trilogy. Spoiler-aware glossary.",
  path: "/world/",
  image: "/og/world.png",
});

export default function WorldPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border/50">
        <div className="starfield absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative mx-auto max-w-4xl px-4 py-16 text-center md:py-24">
          <SectionHeading as="h1" eyebrow="The world of Eden's Echo" title="World & Glossary">
            Year 4195. Four hundred machine cities, one valley left blank on every map, and a door that was closed
            nine thousand years ago by the only man who knew why it mattered.
          </SectionHeading>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <SectionHeading eyebrow="Two trees" title="The Four Lineages">
          Some took from the Tree of Knowledge. Some from the Tree of Life. Some took from both. Some refused. The
          first two took nothing, and what they remained is called Royal. Not superior, not enhanced, merely
          unfragmented.
        </SectionHeading>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {lineages.map((l) => (
            <LineageCard key={l.id} lineage={l} detailed />
          ))}
        </div>
        <div className="relative mt-8 rounded-xl border border-gold/25 bg-gradient-to-r from-verdant/10 via-transparent to-gold/10 p-6 text-center md:p-8">
          <CornerFrame />
          <p className="eyebrow">Not a fifth type</p>
          <h3 className="mt-2 font-display text-2xl tracking-wide text-gold-bright">Royal</h3>
          <p className="mx-auto mt-3 max-w-2xl font-serif text-lg text-parchment/85">
            The lines that retained every regulatory region intact. Nine thousand years after the division, being
            unfragmented is the rarest condition on the planet. It is worth more, by weight, than anything else in the
            world. Believed extinct.
          </p>
        </div>
      </section>

      <section className="border-y border-border/50 bg-abyss/60">
        <div className="mx-auto max-w-5xl px-4 py-16 md:px-8 md:py-24">
          <SectionHeading eyebrow="Nine thousand years" title="How the world came to this" />
          <ol className="relative mt-12 flex flex-col gap-8 border-l border-gold/30 pl-8 md:mx-auto md:max-w-3xl">
            {timeline.map((t) => (
              <li key={t.era} className="relative">
                <span
                  className="absolute top-2 -left-[37px] size-3 rotate-45 border border-gold bg-abyss"
                  aria-hidden="true"
                />
                <p className="font-display text-sm tracking-[0.2em] text-gold uppercase">{t.era}</p>
                <p className="mt-1 font-serif text-lg leading-relaxed text-parchment/85 md:text-xl">{t.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="glossary" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 md:px-8 md:py-24">
        <SectionHeading eyebrow="Glossary" title="Terms of the world">
          Like the glossaries printed in each volume, this one only shows what you have reached. Choose how far
          you&rsquo;ve read.
        </SectionHeading>
        <div className="mt-12">
          <GlossaryExplorer />
        </div>
        <div className="mt-12 text-center">
          <Link
            href="/characters/"
            className={cn(buttonVariants({ variant: "ghost" }), "h-11 font-display tracking-[0.15em] text-gold uppercase")}
          >
            Meet the characters <ArrowRightIcon />
          </Link>
        </div>
      </section>
    </>
  );
}
