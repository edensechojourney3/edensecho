"use client";

import { useState } from "react";
import {
  ArrowUpRightIcon, BookIcon, BookOpenIcon, HeadphonesIcon, ShieldCheckIcon, TabletIcon,
} from "lucide-react";

import type { BookSlug } from "@/config/purchase";
import { getFormats, type FormatAvailability } from "@/lib/checkout";
import { newsletterMode } from "@/lib/forms";
import { buttonVariants } from "@/components/ui/button";
import {
  Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { NewsletterForm } from "@/components/newsletter-form";
import { cn } from "@/lib/utils";

const formatIcons = {
  paperback: BookOpenIcon,
  hardcover: BookIcon,
  ebook: TabletIcon,
  audiobook: HeadphonesIcon,
};

type BookInfo = { slug: BookSlug; title: string };

function FormatCard({ format }: { format: FormatAvailability }) {
  const Icon = formatIcons[format.id];
  const live = format.options.length > 0;
  return (
    <>
      <Icon aria-hidden="true" className="mb-1 size-6 text-gold" strokeWidth={1.5} />
      <span className="font-display text-sm font-semibold tracking-wide text-parchment">{format.label}</span>
      {format.price && <span className="text-base text-gold-bright tabular-nums">{format.price}</span>}
      <span className={cn("mt-1 text-xs", live ? "font-semibold text-verdant" : "text-muted-foreground")}>
        {live ? "Order Now" : "Coming Soon"}
      </span>
    </>
  );
}

function FormatActions({ slug, title, format }: BookInfo & { format: FormatAvailability }) {
  const hasLinks = format.options.length > 0;
  const canNotify = newsletterMode() !== "unavailable";
  const prompt = format.id === "audiobook" ? "Choose where to listen." : "Choose where to buy.";
  const soon = canNotify
    ? "Coming soon. Get an email when this edition is available."
    : "Coming soon. Check back here for links when this edition is available.";
  return (
    <div className="flex min-w-0 flex-col gap-3">
      <div>
        <p className="font-display text-lg font-semibold tracking-wide text-gold-bright">
          {format.label}{format.price && ` · ${format.price}`}
        </p>
        <p className="mt-1 font-serif text-lg text-parchment/90">
          {hasLinks ? prompt : soon}
        </p>
      </div>
      {hasLinks ? (
        <ul className="flex flex-col gap-2">
          {format.options.map((option) => (
            <li key={option.label}>
              <a
                href={option.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: option.kind === "direct" ? "default" : "outline" }),
                  "h-auto min-h-12 w-full justify-between gap-2 border-gold/40 px-4 py-3 text-left whitespace-normal"
                )}
              >
                <span className="flex items-center gap-2.5">
                  {option.kind === "direct" ? <ShieldCheckIcon aria-hidden="true" /> :
                    option.id === "spotify" && <span className="size-2.5 rounded-full bg-[#1ed760]" />}
                  {option.label}
                </span>
                <ArrowUpRightIcon aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      ) : canNotify && (
        <NewsletterForm
          interest={`${slug}:${format.id}`}
          interestLabel={`the ${format.label.toLowerCase()} of ${title}`}
          submitLabel="Notify me"
        />
      )}
      {format.isbn && <p className="text-xs text-muted-foreground">ISBN {format.isbn}</p>}
    </div>
  );
}

const cardStyle = "flex min-w-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-gold/25 bg-abyss/50 px-1 py-4 text-center transition-colors hover:border-gold/65 hover:bg-gold/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold aria-pressed:border-gold aria-pressed:bg-gold/10";

export function BuyOptions({ slug, title, inDialog = false }: BookInfo & { inDialog?: boolean }) {
  const formats = getFormats(slug);
  const [selected, setSelected] = useState(formats.find((f) => f.options.length)?.id ?? formats[0]?.id);
  const current = formats.find((f) => f.id === selected) ?? formats[0];

  if (!current) return <NewsletterForm interest={slug} interestLabel={title} submitLabel="Notify me" />;

  return (
    <div className="@container">
      <fieldset className="min-w-0">
        <legend className="eyebrow mb-4 text-gold">Choose a format</legend>
        <div className="grid grid-cols-2 gap-2 @min-[33rem]:grid-cols-4">
          {formats.map((format) => inDialog ? (
            <button
              type="button"
              key={format.id}
              className={cardStyle}
              aria-pressed={format.id === current.id}
              onClick={() => setSelected(format.id)}
            >
              <FormatCard format={format} />
            </button>
          ) : (
            <Dialog key={format.id}>
              <DialogTrigger className={cardStyle}>
                <FormatCard format={format} />
              </DialogTrigger>
              <DialogContent className="max-h-[90dvh] overflow-y-auto bg-abyss p-6 ring-gold/30 sm:max-w-md">
                <DialogHeader className="border-b border-gold/20 pr-5 pb-4">
                  <DialogTitle className="font-display text-xl leading-snug text-parchment">{title}</DialogTitle>
                  <DialogDescription>{format.detail}</DialogDescription>
                </DialogHeader>
                <FormatActions slug={slug} title={title} format={format} />
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </fieldset>
      {inDialog && (
        <div aria-live="polite" className="mt-5 border-t border-gold/20 pt-4">
          <FormatActions key={current.id} slug={slug} title={title} format={current} />
        </div>
      )}
    </div>
  );
}
