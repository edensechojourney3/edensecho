"use client";

import { useState } from "react";
import { ArrowUpRightIcon, BellIcon, ClockIcon, ShieldCheckIcon } from "lucide-react";

import type { BookSlug } from "@/config/purchase";
import { getFormats } from "@/lib/checkout";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { NewsletterForm } from "@/components/newsletter-form";
import { cn } from "@/lib/utils";

export function BuyOptions({ slug, title }: { slug: BookSlug; title: string }) {
  const formats = getFormats(slug);
  const [selected, setSelected] = useState(formats[0]?.id);
  const current = formats.find((f) => f.id === selected) ?? formats[0];

  if (!current) {
    return (
      <div className="flex flex-col gap-3">
        <p className="font-serif text-lg text-muted-foreground">
          Formats for {title} are being finalized. Leave your email and you&rsquo;ll hear first.
        </p>
        <NewsletterForm interest={slug} interestLabel={title} submitLabel="Notify me" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <fieldset>
        <legend className="eyebrow mb-3">1 · Choose a format</legend>
        <RadioGroup
          value={current.id}
          onValueChange={(v) => setSelected(v as typeof current.id)}
          className="grid gap-2 sm:grid-cols-3"
        >
          {formats.map((f) => {
            const live = f.options.length > 0;
            return (
              <label
                key={f.id}
                className={cn(
                  "flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition-colors",
                  current.id === f.id ? "border-gold/70 bg-gold/10" : "border-border hover:border-gold/40"
                )}
              >
                <RadioGroupItem value={f.id} className="mt-1" aria-label={f.label} />
                <span className="flex flex-1 flex-col gap-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm tracking-[0.12em] text-parchment uppercase">{f.label}</span>
                    {f.price && <span className="text-sm text-gold">{f.price}</span>}
                  </span>
                  <span className="text-xs text-muted-foreground">{f.detail}</span>
                  <Badge
                    variant="outline"
                    className={cn("mt-1", live ? "border-verdant/50 text-verdant" : "border-gold/30 text-gold-dim")}
                  >
                    {live ? "Available" : "Coming soon"}
                  </Badge>
                </span>
              </label>
            );
          })}
        </RadioGroup>
      </fieldset>

      <div>
        <p className="eyebrow mb-3">2 · Choose where to buy</p>
        {current.options.length > 0 ? (
          <ul className="flex flex-col gap-2">
            {current.options.map((o) => (
              <li key={o.label}>
                <a
                  href={o.url}
                  target="_blank"
                  rel="noopener"
                  className={cn(
                    buttonVariants({ variant: o.kind === "direct" ? "default" : "outline" }),
                    "h-12 w-full justify-between px-4 font-display tracking-[0.12em] uppercase"
                  )}
                >
                  <span className="flex items-center gap-2">
                    {o.kind === "direct" && <ShieldCheckIcon />}
                    {o.label}
                  </span>
                  <ArrowUpRightIcon />
                </a>
              </li>
            ))}
            {current.pending.map((name) => (
              <li
                key={name}
                className="flex h-12 items-center justify-between rounded-lg border border-dashed border-border px-4 text-sm text-muted-foreground"
              >
                <span className="font-display tracking-[0.12em] uppercase">{name}</span>
                <span className="flex items-center gap-1.5 text-xs">
                  <ClockIcon className="size-3.5" /> Coming soon
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex flex-col gap-4 rounded-lg border border-gold/25 bg-abyss/50 p-4">
            <div className="flex items-start gap-3">
              <BellIcon className="mt-0.5 size-5 shrink-0 text-gold" />
              <div>
                <p className="font-display text-sm tracking-[0.15em] text-gold uppercase">
                  {current.label} coming soon
                </p>
                <p className="mt-1 font-serif text-base text-muted-foreground">
                  {current.pending.length > 0
                    ? `Launching through ${current.pending.join(", ").replace(/, ([^,]*)$/, " and $1")}.`
                    : "Retail listings are on their way."}{" "}
                  Leave your email and you&rsquo;ll hear the day it goes live.
                </p>
              </div>
            </div>
            <NewsletterForm
              interest={`${slug}:${current.id}`}
              interestLabel={`the ${current.label.toLowerCase()} of ${title}`}
              submitLabel="Notify me"
            />
          </div>
        )}
        {current.isbn && <p className="mt-3 text-xs text-muted-foreground">ISBN {current.isbn}</p>}
      </div>
    </div>
  );
}
