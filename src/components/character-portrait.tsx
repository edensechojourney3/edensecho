import Image from "next/image";

import { asset } from "@/config/deployment";
import { cn } from "@/lib/utils";

export function CharacterPortrait({
  src,
  name,
  className,
  priority,
  sizes = "(min-width: 1280px) 220px, (min-width: 768px) 30vw, 90vw",
}: {
  src: string;
  name: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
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
}
