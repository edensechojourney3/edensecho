"use client";

import Image from "next/image";
import { ExpandIcon, XIcon } from "lucide-react";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";

import { asset } from "@/config/deployment";
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export function CharacterPortrait({
  src,
  fullBody,
  name,
  className,
  priority,
  sizes = "(min-width: 1280px) 220px, (min-width: 768px) 30vw, 90vw",
}: {
  src: string;
  fullBody?: string;
  name: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const portrait = (
    <div className={cn("relative aspect-[3/4] overflow-hidden rounded-lg ring-1 ring-gold/30", className)}>
      <Image
        src={asset(src)}
        alt={`Official portrait of ${name} from Eden's Echo`}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover object-top"
      />
    </div>
  );

  if (!fullBody) return portrait;

  return (
    <Dialog>
      <DialogTrigger
        className="group relative block w-full cursor-zoom-in text-left outline-none focus-visible:ring-2 focus-visible:ring-gold/80 focus-visible:ring-inset"
        aria-label={`View full-length portrait of ${name}`}
      >
        {portrait}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-2 bottom-2 flex size-8 items-center justify-center rounded-full bg-abyss/75 text-gold ring-1 ring-gold/40 transition-colors group-hover:bg-abyss/90 group-hover:text-gold-bright"
        >
          <ExpandIcon className="size-3.5" />
        </span>
      </DialogTrigger>
      <DialogPortal>
        <DialogOverlay className="bg-abyss/90 supports-backdrop-filter:backdrop-blur-sm" />
        <DialogPrimitive.Popup
          data-slot="dialog-content"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 pt-[max(0.75rem,env(safe-area-inset-top))] pr-[max(0.75rem,env(safe-area-inset-right))] pb-[max(0.75rem,env(safe-area-inset-bottom))] pl-[max(0.75rem,env(safe-area-inset-left))] outline-none data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 sm:p-6"
        >
          <DialogTitle className="sr-only">{name}</DialogTitle>
          <DialogDescription className="sr-only">
            Full-length official portrait of {name} from Eden&rsquo;s Echo
          </DialogDescription>
          <DialogClose
            className="absolute top-[max(0.75rem,env(safe-area-inset-top))] right-[max(0.75rem,env(safe-area-inset-right))] z-10 flex size-11 items-center justify-center rounded-full bg-abyss/80 text-gold ring-1 ring-gold/40 transition-colors hover:bg-abyss hover:text-gold-bright focus-visible:ring-2 focus-visible:ring-gold"
          >
            <XIcon className="size-5" />
            <span className="sr-only">Close</span>
          </DialogClose>
          <figure className="flex max-h-full w-full max-w-[min(100%,28rem)] flex-col items-center">
            <Image
              src={asset(fullBody)}
              alt={`Full-length portrait of ${name} from Eden's Echo`}
              width={720}
              height={1280}
              sizes="(min-width: 640px) 28rem, 92vw"
              className="h-auto max-h-[min(82dvh,calc(100dvh-6.5rem))] w-auto max-w-full rounded-lg object-contain ring-1 ring-gold/30"
            />
            <figcaption className="mt-3 font-display text-sm tracking-[0.16em] text-gold-bright uppercase">
              {name}
            </figcaption>
          </figure>
        </DialogPrimitive.Popup>
      </DialogPortal>
    </Dialog>
  );
}
