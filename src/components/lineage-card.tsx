import type { Lineage } from "@/content/world";
import { cn } from "@/lib/utils";

const tones: Record<Lineage["tone"], { ring: string; text: string; dot: string }> = {
  gold: { ring: "hover:border-gold/60", text: "text-gold-bright", dot: "bg-gold" },
  verdant: { ring: "hover:border-verdant/60", text: "text-verdant", dot: "bg-verdant" },
  earth: { ring: "hover:border-ember/60", text: "text-ember", dot: "bg-ember" },
  steel: { ring: "hover:border-cyan/60", text: "text-cyan", dot: "bg-cyan" },
};

export function LineageCard({ lineage, detailed = false }: { lineage: Lineage; detailed?: boolean }) {
  const tone = tones[lineage.tone];
  return (
    <article
      id={lineage.id}
      className={cn(
        "flex scroll-mt-24 flex-col gap-3 rounded-xl border border-border bg-card p-6 transition-colors",
        tone.ring
      )}
    >
      <div className="flex items-center gap-2">
        <span className={cn("size-2 rotate-45", tone.dot)} aria-hidden="true" />
        <p className="eyebrow">{lineage.tree}</p>
      </div>
      <h3 className={cn("font-display text-2xl tracking-wide", tone.text)}>{lineage.plural}</h3>
      <p className="font-serif text-lg leading-relaxed text-parchment/85">{lineage.summary}</p>
      {detailed && (
        <ul className="mt-2 flex flex-col gap-1.5 border-t border-border pt-4 text-sm text-muted-foreground">
          {lineage.traits.map((t) => (
            <li key={t} className="flex gap-2">
              <span className={cn("mt-2 size-1 shrink-0 rounded-full", tone.dot)} aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
