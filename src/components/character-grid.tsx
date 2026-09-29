"use client";

import { useMemo, useState } from "react";

import { affiliations, characters, type Affiliation } from "@/content/characters";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

const affiliationTone: Record<Affiliation, string> = {
  Median: "text-cyan border-cyan/40",
  Eternal: "text-verdant border-verdant/40",
  Primal: "text-ember border-ember/40",
  Immortal: "text-gold-bright border-gold/50",
  Hybrid: "text-cyan border-cyan/40",
  Mind: "text-cyan border-cyan/40",
  Custodian: "text-parchment border-parchment/40",
  "The First": "text-verdant border-verdant/40",
};

const bookLabel = { 1: "Book One", 2: "Book Two", 3: "Book Three" } as const;

function initials(name: string) {
  const parts = name.replace(/^(Lord|The) /, "").split(/\s+/);
  return (parts[0][0] + (parts[1]?.[0] ?? "")).toUpperCase();
}

export function CharacterGrid() {
  const [scope, setScope] = useState("1");
  const [filter, setFilter] = useState<Affiliation | "All">("All");

  const visible = useMemo(
    () =>
      characters
        .filter((c) => c.book <= Number(scope))
        .filter((c) => filter === "All" || c.affiliation === filter),
    [scope, filter]
  );
  const present = new Set(characters.filter((c) => c.book <= Number(scope)).map((c) => c.affiliation));

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-4 md:flex-row md:items-center md:justify-between md:p-5">
        <div className="flex flex-col gap-2">
          <p className="eyebrow">I have read</p>
          <Tabs value={scope} onValueChange={(v) => { setScope(String(v)); setFilter("All"); }}>
            <TabsList className="h-auto flex-wrap bg-abyss/70">
              <TabsTrigger value="1" className="px-3 py-1.5 font-display text-xs tracking-[0.12em] uppercase">Book One</TabsTrigger>
              <TabsTrigger value="2" className="px-3 py-1.5 font-display text-xs tracking-[0.12em] uppercase">Through Book Two</TabsTrigger>
              <TabsTrigger value="3" className="px-3 py-1.5 font-display text-xs tracking-[0.12em] uppercase">Complete trilogy</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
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
      </div>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((c) => (
          <li
            key={c.name}
            className={cn(
              "flex flex-col gap-4 rounded-xl border border-border bg-card/70 p-6 transition-colors hover:border-gold/40",
              c.featured && "bg-gradient-to-b from-gold/[0.06] to-transparent"
            )}
          >
            <div className="flex items-center gap-4">
              <span
                aria-hidden="true"
                className={cn(
                  "flex size-14 shrink-0 items-center justify-center rounded-full border bg-abyss font-display text-lg",
                  affiliationTone[c.affiliation]
                )}
              >
                {initials(c.name)}
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-xl tracking-wide text-gold-bright">{c.name}</h3>
                <p className="text-sm text-muted-foreground">{c.role}</p>
              </div>
            </div>
            <div className="flex gap-2 text-xs">
              <span className={cn("rounded-full border px-2 py-0.5", affiliationTone[c.affiliation])}>{c.affiliation}</span>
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
          </li>
        ))}
      </ul>
    </div>
  );
}
