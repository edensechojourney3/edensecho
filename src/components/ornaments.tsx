import { cn } from "@/lib/utils";

export function Filigree({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 24"
      aria-hidden="true"
      className={cn("h-5 w-64 text-gold-dim", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    >
      <path d="M0 12h120M200 12h120" />
      <path d="M120 12c10 0 14-8 22-8s10 8 18 8-10 8-18 8-12-8-22-8Z" opacity=".6" />
      <path d="M200 12c-10 0-14-8-22-8s-10 8-18 8 10 8 18 8 12-8 22-8Z" opacity=".6" />
      <path d="m160 4 6 8-6 8-6-8 6-8Z" fill="currentColor" stroke="none" className="text-gold" />
      <circle cx="104" cy="12" r="2" fill="currentColor" stroke="none" />
      <circle cx="216" cy="12" r="2" fill="currentColor" stroke="none" />
      <path d="M40 12l-6-4M40 12l-6 4M280 12l6-4M280 12l6 4" opacity=".5" />
    </svg>
  );
}

export function DnaHelix({ className }: { className?: string }) {
  const rungs = Array.from({ length: 14 }, (_, i) => i);
  return (
    <svg viewBox="0 0 60 420" aria-hidden="true" className={cn("h-full w-auto", className)} fill="none">
      <defs>
        <linearGradient id="helix-a" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="var(--cyan)" stopOpacity=".9" />
          <stop offset="1" stopColor="var(--verdant)" stopOpacity=".7" />
        </linearGradient>
        <linearGradient id="helix-b" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="var(--gold-bright)" stopOpacity=".9" />
          <stop offset="1" stopColor="var(--ember)" stopOpacity=".7" />
        </linearGradient>
      </defs>
      {rungs.map((i) => {
        const y = 15 + i * 30;
        const w = Math.abs(Math.cos((i * Math.PI) / 7)) * 22;
        return <line key={i} x1={30 - w} x2={30 + w} y1={y} y2={y} stroke="var(--gold)" strokeOpacity=".35" />;
      })}
      <path
        d="M8 0C8 52 52 53 52 105S8 158 8 210s44 53 44 105-44 53-44 105"
        stroke="url(#helix-a)"
        strokeWidth="2"
        strokeDasharray="6 6"
        className="animate-helix"
      />
      <path
        d="M52 0C52 52 8 53 8 105s44 53 44 105-44 53-44 105 44 53 44 105"
        stroke="url(#helix-b)"
        strokeWidth="2"
      />
    </svg>
  );
}

/** Gold corner brackets echoing the cover frames. */
export function CornerFrame({ className }: { className?: string }) {
  const corner = "absolute size-5 border-gold/60";
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0", className)}>
      <span className={cn(corner, "top-0 left-0 border-t border-l")} />
      <span className={cn(corner, "top-0 right-0 border-t border-r")} />
      <span className={cn(corner, "bottom-0 left-0 border-b border-l")} />
      <span className={cn(corner, "right-0 bottom-0 border-r border-b")} />
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  children,
  align = "center",
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
  align?: "center" | "left";
  as?: "h1" | "h2";
}) {
  return (
    <div className={cn("flex flex-col gap-4", align === "center" ? "items-center text-center" : "items-start")}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Tag className="font-display text-gilded text-3xl leading-tight font-semibold tracking-wide text-balance md:text-5xl">
        {title}
      </Tag>
      <Filigree className={align === "left" ? "-ml-2" : undefined} />
      {children && (
        <div className="max-w-2xl font-serif text-lg text-muted-foreground md:text-xl">{children}</div>
      )}
    </div>
  );
}
