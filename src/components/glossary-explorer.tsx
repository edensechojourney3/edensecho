"use client";

import { useMemo, useState } from "react";
import { SearchIcon, XIcon } from "lucide-react";

import { glossary, type GlossaryCategory } from "@/content/world";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

const scopes = [
  { value: "1", label: "Book One" },
  { value: "2", label: "Through Book Two" },
  { value: "3", label: "Complete trilogy" },
] as const;

const categories: ("All" | GlossaryCategory)[] = ["All", "Lineages", "Powers & Minds", "Places", "Things"];
const bookLabel = { 1: "Book One", 2: "Book Two", 3: "Book Three" } as const;

export function GlossaryExplorer() {
  const [scope, setScope] = useState<string>("1");
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const [query, setQuery] = useState("");

  const entries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return glossary
      .filter((e) => e.book <= Number(scope))
      .filter((e) => category === "All" || e.category === category)
      .filter((e) => !q || e.term.toLowerCase().includes(q) || e.definition.toLowerCase().includes(q))
      .sort((a, b) => a.term.replace(/^The /, "").localeCompare(b.term.replace(/^The /, "")));
  }, [scope, category, query]);

  const hiddenLater = glossary.filter((e) => e.book > Number(scope)).length;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-4 md:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-2">
            <p className="eyebrow">I have read</p>
            <Tabs value={scope} onValueChange={(v) => setScope(String(v))}>
              <TabsList className="h-auto flex-wrap bg-abyss/70">
                {scopes.map((s) => (
                  <TabsTrigger
                    key={s.value}
                    value={s.value}
                    className="px-3 py-1.5 font-display text-xs tracking-[0.12em] uppercase data-active:text-gold-bright"
                  >
                    {s.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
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
        {hiddenLater > 0 && ` · ${hiddenLater} later-book entries hidden to avoid spoilers`}
      </p>

      {entries.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border py-16 text-center">
          <p className="font-display tracking-[0.15em] text-gold uppercase">Nothing in the archive</p>
          <p className="max-w-sm font-serif text-lg text-muted-foreground">
            No entry matches &ldquo;{query}&rdquo;
            {Number(scope) < 3 ? " yet. It may appear in a later book." : "."}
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
                <div className="flex gap-1.5">
                  <Badge variant="outline" className="border-border text-muted-foreground">
                    {e.category}
                  </Badge>
                  <Badge variant="outline" className="border-gold/30 text-gold-dim">
                    {bookLabel[e.book]}
                  </Badge>
                </div>
              </div>
              <dd className="font-serif text-lg leading-relaxed text-parchment/85">{e.definition}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}
