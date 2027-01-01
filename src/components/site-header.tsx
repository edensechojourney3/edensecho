"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { MenuIcon } from "lucide-react";

import { asset } from "@/config/deployment";
import { navItems } from "@/config/site";
import { Sheet, SheetContent, SheetTitle, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(href);
}

export function SiteHeader() {
  const pathname = usePathname() ?? "/";

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-abyss/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 md:px-8">
        <Link href="/" className="group flex items-center gap-3" aria-label="Eden's Echo home">
          <Image
            src={asset("/brand/emblem-96.webp")}
            alt=""
            width={36}
            height={36}
            className="rounded-full ring-1 ring-gold/40 transition group-hover:ring-gold"
          />
          <span className="font-display text-gilded text-lg font-semibold tracking-[0.18em]">EDEN&rsquo;S ECHO</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
              className={cn(
                "rounded-md px-3 py-2 font-display text-xs tracking-[0.18em] uppercase transition-colors",
                isActive(pathname, item.href) ? "text-gold-bright" : "text-muted-foreground hover:text-gold"
              )}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/books/#buy"
            className={cn(buttonVariants({ size: "sm" }), "ml-3 h-9 px-4 font-display tracking-[0.15em] uppercase")}
          >
            Buy the books
          </Link>
        </nav>

        <Sheet>
          <SheetTrigger
            className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "lg:hidden")}
            aria-label="Open menu"
          >
            <MenuIcon className="size-5 text-gold" />
          </SheetTrigger>
          <SheetContent side="right" className="w-80 border-gold/20 bg-abyss p-6">
            <SheetTitle className="font-display text-gilded tracking-[0.2em]">EDEN&rsquo;S ECHO</SheetTitle>
            <nav aria-label="Mobile" className="mt-6 flex flex-col gap-1">
              <SheetClose
                render={<Link href="/" />}
                nativeButton={false}
                aria-current={pathname === "/" ? "page" : undefined}
                className={cn(
                  "rounded-md px-3 py-3 font-display text-sm tracking-[0.18em] uppercase",
                  pathname === "/" ? "text-gold-bright" : "text-muted-foreground"
                )}
              >
                Home
              </SheetClose>
              {navItems.map((item) => (
                <SheetClose
                  key={item.href}
                  render={<Link href={item.href} />}
                  nativeButton={false}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  className={cn(
                    "rounded-md px-3 py-3 font-display text-sm tracking-[0.18em] uppercase",
                    isActive(pathname, item.href) ? "text-gold-bright" : "text-muted-foreground"
                  )}
                >
                  {item.label}
                </SheetClose>
              ))}
            </nav>
            <SheetClose
              render={<Link href="/books/#buy" />}
              nativeButton={false}
              className={cn(buttonVariants(), "mt-6 h-11 font-display tracking-[0.15em] uppercase")}
            >
              Buy the books
            </SheetClose>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
