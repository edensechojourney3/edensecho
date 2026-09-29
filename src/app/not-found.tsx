import Link from "next/link";

import { SectionHeading } from "@/components/ornaments";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-8 px-4 py-28 text-center">
      <SectionHeading as="h1" eyebrow="Zone unsurveyed" title="This page is blank on every map">
        Like one valley in the Reclaimed Territories, there is nothing recorded here. The rest of the world is still
        open.
      </SectionHeading>
      <Link href="/" className={cn(buttonVariants(), "h-11 px-6 font-display tracking-[0.15em] uppercase")}>
        Return home
      </Link>
    </div>
  );
}
