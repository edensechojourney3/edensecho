import Image from "next/image";

import { asset } from "@/config/deployment";
import type { Book } from "@/content/books";
import { cn } from "@/lib/utils";

const glow: Record<Book["accent"], string> = {
  verdant: "shadow-[0_30px_90px_-20px_oklch(0.72_0.17_145/45%)]",
  cyan: "shadow-[0_30px_90px_-20px_oklch(0.78_0.12_210/45%)]",
  ember: "shadow-[0_30px_90px_-20px_oklch(0.74_0.15_60/45%)]",
};

export function BookCover({
  book,
  className,
  priority,
  sizes = "(min-width: 1024px) 380px, 70vw",
}: {
  book: Book;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[703/971] overflow-hidden rounded-[3px] ring-1 ring-gold/30",
        glow[book.accent],
        className
      )}
    >
      <Image
        src={asset(book.cover)}
        alt={`Cover of Eden's Echo, ${book.label}: ${book.title}, by Edner Emmanuel`}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover [image-rendering:high-quality] backface-hidden"
      />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/50 to-transparent" />
    </div>
  );
}
