"use client";

import Image from "next/image";
import { ShoppingBagIcon } from "lucide-react";

import { asset } from "@/config/deployment";
import type { Book } from "@/content/books";
import { isOnSale } from "@/lib/checkout";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { buttonVariants } from "@/components/ui/button";
import { BuyOptions } from "@/components/buy-options";
import { cn } from "@/lib/utils";

type BookRef = Pick<Book, "slug" | "title" | "label" | "cover">;

export function BuyDialog({
  book,
  className,
  variant = "default",
}: {
  book: BookRef;
  className?: string;
  variant?: "default" | "outline";
}) {
  const onSale = isOnSale(book.slug);
  return (
    <Dialog>
      <DialogTrigger
        className={cn(
          buttonVariants({ variant }),
          "h-11 px-6 font-display tracking-[0.15em] uppercase",
          className
        )}
      >
        <ShoppingBagIcon />
        {onSale ? "Buy the book" : "Formats & pre-release"}
      </DialogTrigger>
      <DialogContent className="max-h-[90dvh] overflow-y-auto border-gold/25 bg-abyss sm:max-w-2xl">
        <DialogHeader className="flex-row items-center gap-4 text-left">
          <Image
            src={asset(book.cover)}
            alt=""
            width={56}
            height={78}
            className="h-auto w-14 rounded-[2px] ring-1 ring-gold/30"
          />
          <div className="flex flex-col gap-1">
            <p className="eyebrow">Eden&rsquo;s Echo · {book.label}</p>
            <DialogTitle className="font-display text-gilded text-xl tracking-wide">{book.title}</DialogTitle>
            <DialogDescription className="font-serif text-base">
              {onSale ? "Pick a format, then a retailer." : "Retail listings are on the way. Choose a format to be notified."}
            </DialogDescription>
          </div>
        </DialogHeader>
        <BuyOptions slug={book.slug} title={book.title} />
      </DialogContent>
    </Dialog>
  );
}
