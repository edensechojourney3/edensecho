"use client";

import { useMemo, useState } from "react";

import { affiliations, characters, type Affiliation } from "@/content/characters";
import { CharacterPortrait } from "@/components/character-portrait";
import { CornerFrame, Filigree } from "@/components/ornaments";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

const affiliationTone: Record<Affiliation, string> = {
  Median: "text-cyan border-cyan/40",
  Eternal: "text-verdant border-verdant/40",
  Primal: "text-ember border-ember/40",
  Immortal: "text-gold-bright border-gold/50",
  Hybrid: "text-cyan border-cyan/40",
  Synthetic: "text-cyan border-cyan/40",
  Mind: "text-cyan border-cyan/40",
  Custodian: "text-parchment border-parchment/40",
  "The First": "text-verdant border-verdant/40",
};

const bookLabel = { 1: "Book One", 2: "Book Two", 3: "Book Three" } as const;

function initials(name: string) {
  const parts = name.replace(/^(Lord|Dr\.|The) /, "").split(/\s+/);
  return (parts[0][0] + (parts[1]?.[0] ?? "")).toUpperCase();
}

function ComingSoonState({ scope }: { scope: "2" | "3" }) {
  const label = scope === "2" ? "Through Book Two" : "the Complete Trilogy";
  return (
    <div
      role="status"
      aria-live="polite"
      className="relative overflow-hidden rounded-xl border border-gold/25 bg-gradient-to-b from-gold/[0.07] via-card/80 to-abyss/40 px-6 py-16 text-center md:px-12 md:py-20"
    >
      <div className="starfield absolute inset-0 opacity-40" aria-hidden="true" />
      <CornerFrame />
      <div className="relative mx-auto flex max-w-xl flex-col items-center gap-5">
        <p className="eyebrow">Still sealed</p>
        <h2 className="font-display text-gilded text-3xl tracking-wide md:text-4xl">Coming soon</h2>
        <Filigree />
        <p className="font-display text-sm tracking-[0.2em] text-parchment uppercase">
          Profiles for {label}
        </p>
        <p className="font-serif text-lg leading-relaxed text-muted-foreground md:text-xl">
          Later names stay quiet until those volumes are out. Choose Book One for the people already named.
        </p>
      </div>
    </div>
  );
}

export function CharacterGrid() {
  const [scope, setScope] = useState("1");
  const [filter, setFilter] = useState<Affiliation | "All">("All");
  const sealed = scope === "2" || scope === "3";

  const visible = useMemo(
    () =>
      sealed
        ? []
        : characters
            .filter((c) => !c.showcase)
            .filter((c) => c.book <= Number(scope))
            .filter((c) => filter === "All" || c.affiliation === filter),
    [scope, filter, sealed]
  );
  const present = new Set(
    sealed ? [] : characters.filter((c) => !c.showcase && c.book <= Number(scope)).map((c) => c.affiliation)
  );

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-4 md:flex-row md:items-center md:justify-between md:p-5">
        <div className="flex flex-col gap-2">
          <p className="eyebrow">I have read</p>
          <Tabs
            value={scope}
            onValueChange={(v) => {
              setScope(String(v));
              setFilter("All");
            }}
          >
            <TabsList className="h-auto flex-wrap bg-abyss/70">
              <TabsTrigger value="1" className="px-3 py-1.5 font-display text-xs tracking-[0.12em] uppercase">
                Book One
              </TabsTrigger>
              <TabsTrigger value="2" className="px-3 py-1.5 font-display text-xs tracking-[0.12em] uppercase">
                Through Book Two
              </TabsTrigger>
              <TabsTrigger value="3" className="px-3 py-1.5 font-display text-xs tracking-[0.12em] uppercase">
                Complete trilogy
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
        {!sealed && (
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by lineage">
            {(["All", ...affiliations] as const)
              .filter((a) => a === "All" || present.has(a))
              .map((a) => (
                <button
                  key={a}
                  type="button"
                  aria-pressed={filter === a}
                  onClick={() => setFilter(a)}
                  className={cn(
                    "rounded-full border px-3 py-1 text-sm transition-colors",
                    filter === a
                      ? "border-gold/70 bg-gold/15 text-gold-bright"
                      : "border-border text-muted-foreground hover:border-gold/40 hover:text-parchment"
                  )}
                >
                  {a}
                </button>
              ))}
          </div>
        )}
      </div>

      {sealed ? (
        <ComingSoonState scope={scope as "2" | "3"} />
      ) : (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((c) => (
            <li key={c.name}>
              <article
                className={cn(
                  "flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card/70 transition-colors hover:border-gold/40",
                  c.featured && "bg-gradient-to-b from-gold/[0.06] to-transparent"
                )}
              >
                {c.portrait ? (
                  <CharacterPortrait
                    src={c.portrait}
                    fullBody={c.fullBody}
                    name={c.name}
                    className="rounded-none ring-0"
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                  />
                ) : (
                  <div className="flex items-center gap-4 p-6 pb-0">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "flex size-14 shrink-0 items-center justify-center rounded-full border bg-abyss font-display text-lg",
                        affiliationTone[c.affiliation]
                      )}
                    >
                      {initials(c.name)}
                    </span>
                  </div>
                )}
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <div>
                    <h3 className="font-display text-2xl tracking-wide text-gold-bright">{c.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{c.role}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs">
                    <span className={cn("rounded-full border px-2 py-0.5", affiliationTone[c.affiliation])}>
                      {c.affiliation}
                    </span>
                    <span className="rounded-full border border-border px-2 py-0.5 text-muted-foreground">
                      First appears · {bookLabel[c.book]}
                    </span>
                  </div>
                  <p className="font-serif text-lg leading-relaxed text-parchment/85">{c.description}</p>
                  {c.quote && (
                    <blockquote className="mt-auto border-l-2 border-gold/50 pl-4 font-serif text-lg text-gold italic">
                      &ldquo;{c.quote}&rdquo;
                    </blockquote>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
