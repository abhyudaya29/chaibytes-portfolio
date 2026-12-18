"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowUpRight, Menu, Search } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { AVAILABILITY, HEADER_NAV, NAV, type NavLink } from "@/lib/nav";
import { DURATION, EASE, navLogoOpacity } from "@/lib/motion";
import Wordmark from "@/components/hero/logo/Wordmark";
import { CupImage, LockupFrame } from "@/components/hero/logo/Lockup";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navItemClass,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

interface HeaderProps {
  onSearchClick: () => void;
}

/** Hash links become `/#x` off the home page. */
function useHref() {
  const home = usePathname() === "/";
  return (href: string) => (href.startsWith("#") && !home ? `/${href}` : href);
}

type LinkProps = Omit<React.ComponentPropsWithoutRef<"a">, "href"> & { link: NavLink };

/** Anchor for a nav link: forwards props and ref so Radix `asChild` slots can wrap it. */
const ItemLink = React.forwardRef<HTMLAnchorElement, LinkProps>(function ItemLink({ link, children, ...rest }, ref) {
  const resolve = useHref();
  const href = resolve(link.href);
  const label = children ?? link.label;
  if (link.external) {
    return (
      <a ref={ref} href={href} target="_blank" rel="noreferrer" {...rest}>
        {label}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  if (href.startsWith("#")) {
    return (
      <a ref={ref} href={href} {...rest}>
        {label}
      </a>
    );
  }
  return (
    <Link ref={ref} href={href} {...rest}>
      {label}
    </Link>
  );
});

export default function Header({ onSearchClick }: HeaderProps) {
  const resolve = useHref();
  const pathname = usePathname();
  const [compact, setCompact] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: highlight the group whose section is under the header.
  useEffect(() => {
    const map = new Map<string, string>();
    HEADER_NAV.forEach((g) => g.sections.forEach((s) => map.set(s, g.key)));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(map.get(e.target.id) ?? null);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    map.forEach((_, id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);

  // On /blog there are no sections to spy on: the route decides.
  const current = pathname.startsWith("/blog") ? "blog" : pathname.startsWith("/products") ? "products" : active;

  const pill = (key: string) =>
    hover === key ? (
      <motion.span
        layoutId="nav-pill"
        className="absolute inset-0 -z-10 rounded-full bg-bg-elevated"
        transition={{ duration: DURATION.base, ease: EASE }}
      />
    ) : null;
  const itemState = (key: string) => (current === key ? "text-text-primary underline decoration-accent-primary decoration-2 underline-offset-8" : "");

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pointer-events-none sm:px-6">
      {/* Fixed centre line: compact changes the bar height around it, so the hero logo hand-off target never moves. */}
      <div
        className={`pointer-events-auto mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-[20px] border border-border-custom bg-bg-base pl-3 pr-2.5 transition-[height,margin,box-shadow] duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)] sm:pl-4 ${
          compact ? "mt-5 h-14 shadow-md" : "mt-4 h-16"
        }`}
      >
        {/* Brand lockup: the hero logo lands here, then this takes over. */}
        <a
          id="nav-logo-slot"
          href={resolve("#hero")}
          aria-label="ChaiBytes home"
          className="block shrink-0 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-accent-primary [--h:1.9rem]"
        >
          <motion.div style={{ opacity: navLogoOpacity }}>
            <LockupFrame cup={<CupImage sizes="40px" />} word={<Wordmark />} />
          </motion.div>
        </a>

        <NavigationMenu onMouseLeave={() => setHover(null)}>
          <NavigationMenuList>
            {HEADER_NAV.map((g, i) => (
              <NavigationMenuItem key={g.key} onPointerEnter={() => setHover(g.key)} onFocus={() => setHover(g.key)} className="flex items-center">
                {i > 0 && <span aria-hidden className="mx-0.5 size-1 rounded-full bg-accent-primary/50" />}
                {g.links ? (
                  <>
                    <NavigationMenuTrigger className={cn("px-2.5 xl:px-3.5", itemState(g.key))}>
                      {pill(g.key)}
                      {g.label}
                    </NavigationMenuTrigger>
                    <NavigationMenuContent className="w-72">
                      <ul className="grid gap-1">
                        {g.links.map((l) => (
                          <li key={l.label}>
                            <NavigationMenuLink asChild>
                              <ItemLink
                                link={l}
                                className="block rounded-xl px-3 py-2.5 outline-none transition-colors duration-[180ms] hover:bg-bg-elevated focus-visible:bg-bg-elevated focus-visible:ring-2 focus-visible:ring-accent-primary"
                              >
                                <span className="block text-sm font-semibold text-text-primary">{l.label}</span>
                                {l.hint && <span className="block text-xs leading-relaxed text-text-secondary">{l.hint}</span>}
                              </ItemLink>
                            </NavigationMenuLink>
                          </li>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </>
                ) : (
                  <NavigationMenuLink asChild>
                    <ItemLink
                      link={{ label: g.label, href: g.href! }}
                      aria-current={g.href === pathname ? "page" : undefined}
                      className={cn(navItemClass, "px-2.5 xl:px-3.5", itemState(g.key))}
                    >
                      {pill(g.key)}
                      {g.label}
                    </ItemLink>
                  </NavigationMenuLink>
                )}
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-2">
          {!compact && (
            <span className="hidden whitespace-nowrap pr-2 text-xs text-text-secondary min-[1360px]:inline">
              {AVAILABILITY}
            </span>
          )}
          <button onClick={onSearchClick} aria-label="Search or run a command" className="icon-btn">
            <Search className="size-4" aria-hidden />
          </button>
          <ThemeToggle />
          <a href={resolve("#contact")} className="btn btn-primary btn-sm max-sm:!hidden">
            Start a project
            <span className="btn-chip"><ArrowUpRight aria-hidden /></span>
          </a>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label="Open menu"
              className="icon-btn !w-auto gap-2 px-3 text-sm font-medium lg:!hidden"
            >
              <Menu className="size-4" aria-hidden />
              <span className="max-[420px]:hidden">Menu</span>
            </SheetTrigger>
            <SheetContent>
              <SheetTitle className="font-editorial text-2xl">Menu</SheetTitle>
              <SheetDescription className="sr-only">Site navigation</SheetDescription>
              <nav aria-label="Mobile" className="flex flex-col gap-4">
                {[...HEADER_NAV, NAV.find((g) => g.key === "company")!].map((g) => (
                  <div key={g.key}>
                    {g.links ? (
                      <>
                        <p className="mb-1 text-xs font-medium text-text-secondary">{g.label}</p>
                        <ul>
                          {g.links.filter((l) => g.key !== "company" || l.href !== "/blog").map((l) => (
                            <li key={l.label}>
                              <SheetClose asChild>
                                <ItemLink
                                  link={l}
                                  className="block whitespace-nowrap rounded-lg py-2 text-base text-text-primary outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
                                />
                              </SheetClose>
                            </li>
                          ))}
                        </ul>
                      </>
                    ) : (
                      <SheetClose asChild>
                        <ItemLink
                          link={{ label: g.label, href: g.href! }}
                          className="block whitespace-nowrap rounded-lg py-2 text-base font-medium text-text-primary outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
                        />
                      </SheetClose>
                    )}
                  </div>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-3">
                <p className="text-xs text-text-secondary">{AVAILABILITY}</p>
                <SheetClose asChild>
                  <a href={resolve("#contact")} className="btn btn-primary">
                    Start a project
                    <span className="btn-chip"><ArrowUpRight aria-hidden /></span>
                  </a>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
