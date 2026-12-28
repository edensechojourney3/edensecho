import { SectionHeading } from "@/components/ornaments";
import { CharacterGrid } from "@/components/character-grid";
import { FeaturedCharacters } from "@/components/featured-characters";
import { copyrightNotice } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Characters",
  description:
    "Meet the five main characters of Eden's Echo: Ellie, Maya, Bram, Dominic, and Areia. Official portraits and spoiler-safe Book One introductions.",
  path: "/characters/",
  image: "/og/characters.png",
});

export default function CharactersPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
      <SectionHeading as="h1" eyebrow="The people of Eden's Echo" title="Characters">
        The five main characters of the trilogy: Ellie, Maya, Bram, Dominic, and Areia. Official portraits and
        introductions stay with Book One, with no spoilers past a first appearance.
      </SectionHeading>

      <div className="mt-14">
        <FeaturedCharacters priorityCount={5} />
      </div>

      <p className="mt-10 text-center text-sm text-muted-foreground">{copyrightNotice}</p>

      <div className="mt-20">
        <SectionHeading eyebrow="Book One" title="More of the cast">
          Other names from the first volume, written from each character&rsquo;s first appearance. Later books stay
          sealed until those volumes are out.
        </SectionHeading>
        <div className="mt-14">
          <CharacterGrid />
        </div>
      </div>
    </div>
  );
}
