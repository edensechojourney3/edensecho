import { featuredCharacters } from "@/content/featured-characters";
import { CharacterPortrait } from "@/components/character-portrait";
import { cn } from "@/lib/utils";

export function FeaturedCharacters({
  compact = false,
  priorityCount = 0,
}: {
  compact?: boolean;
  priorityCount?: number;
}) {
  return (
    <ul
      className={cn(
        "grid gap-6",
        compact ? "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5" : "sm:grid-cols-2 lg:grid-cols-3"
      )}
    >
      {featuredCharacters.map((character, index) => (
        <li key={character.slug}>
          <article
            className={cn(
              "flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card/70 transition-colors hover:border-gold/40",
              character.slug === "ellie" && "bg-gradient-to-b from-gold/[0.08] to-transparent"
            )}
          >
            <CharacterPortrait
              src={character.portrait}
              fullBody={character.fullBody}
              name={character.name}
              priority={index < priorityCount}
              className="rounded-none ring-0"
              sizes={
                compact
                  ? "(min-width: 1280px) 220px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                  : "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
              }
            />
            <div className="flex flex-1 flex-col gap-3 p-5">
              <div>
                <h3 className="font-display text-2xl tracking-wide text-gold-bright">{character.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{character.title}</p>
              </div>
              {!compact && (
                <p className="font-serif text-lg leading-relaxed text-parchment/85">{character.introduction}</p>
              )}
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
