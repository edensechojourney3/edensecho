import { SectionHeading } from "@/components/ornaments";
import { CharacterGrid } from "@/components/character-grid";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Characters",
  description:
    "Meet the people of Eden's Echo: Maya Voss-Keda, Ellie, Bram of the Verdant Line, Dominic and Aurelius Vex, Sora Keda, EDEN and more. Spoiler-safe profiles.",
  path: "/characters/",
  image: "/og/characters.png",
});

export default function CharactersPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
      <SectionHeading as="h1" eyebrow="The people of Eden's Echo" title="Characters">
        Four lineages, one machine that woke, and the people who learned each other&rsquo;s names. Profiles are
        written from each character&rsquo;s first appearance, with no spoilers past the book you choose.
      </SectionHeading>
      <div className="mt-14">
        <CharacterGrid />
      </div>
    </div>
  );
}
