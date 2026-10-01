"use client";

import { useMemo, useState } from "react";
import { SearchIcon, XIcon } from "lucide-react";

import { glossary, type GlossaryCategory } from "@/content/world";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const categories: ("All" | GlossaryCategory)[] = ["All", "Lineages", "Powers & Minds", "Places", "Things"];

export function GlossaryExplorer() {
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const [query, setQuery] = useState("");

  const entries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return glossary
      .filter((e) => category === "All" || e.category === category)
      .filter((e) => !q || e.term.toLowerCase().includes(q) || e.definition.toLowerCase().includes(q))
      .sort((a, b) => a.term.replace(/^The /, "").localeCompare(b.term.replace(/^The /, "")));
  }, [category, query]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-4 md:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <p className="eyebrow">Book One glossary</p>
          <div className="relative w-full lg:max-w-xs">
            <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-gold-dim" />
            <Input
              type="search"
              aria-label="Search the glossary"
              placeholder="Search terms…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-10 bg-abyss/60 pl-9 text-base"
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={cn(
                "rounded-full border px-3 py-1 text-sm transition-colors",
                category === c
                  ? "border-gold/70 bg-gold/15 text-gold-bright"
                  : "border-border text-muted-foreground hover:border-gold/40 hover:text-parchment"
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <p className="text-sm text-muted-foreground" aria-live="polite">
        {entries.length} {entries.length === 1 ? "entry" : "entries"}
      </p>

      {entries.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border py-16 text-center">
          <p className="font-display tracking-[0.15em] text-gold uppercase">Nothing in the archive</p>
          <p className="max-w-sm font-serif text-lg text-muted-foreground">
            No entry matches &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
            className="mt-2 inline-flex items-center gap-1 text-sm text-gold hover:text-gold-bright"
          >
            <XIcon className="size-4" /> Clear filters
          </button>
        </div>
      ) : (
        <dl className="grid gap-4 md:grid-cols-2">
          {entries.map((e) => (
            <div
              key={e.term}
              className="flex flex-col gap-2 rounded-xl border border-border bg-card/60 p-5 transition-colors hover:border-gold/40"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <dt className="font-display text-lg tracking-wide text-gold-bright">{e.term}</dt>
                <Badge variant="outline" className="border-border text-muted-foreground">
                  {e.category}
                </Badge>
              </div>
              <dd className="font-serif text-lg leading-relaxed text-parchment/85">{e.definition}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}
