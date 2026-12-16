"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowUpRight, Menu, Search } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { AVAILABILITY, NAV, type NavLink } from "@/lib/nav";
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
    NAV.forEach((g) => g.sections.forEach((s) => map.set(s, g.key)));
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
  }, []);

  const pill = (key: string) =>
    hover === key ? (
      <motion.span
        layoutId="nav-pill"
        className="absolute inset-0 -z-10 rounded-full bg-bg-elevated"
        transition={{ duration: DURATION.base, ease: EASE }}
      />
    ) : null;
  const itemState = (key: string) => (active === key ? "text-text-primary" : "");

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pointer-events-none sm:px-6">
      {/* Fixed centre line: compact changes the bar height around it, so the hero logo hand-off target never moves. */}
      <div
        className={`pointer-events-auto mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full border border-border-custom bg-bg-base pl-3 pr-2.5 transition-[height,margin,box-shadow] duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)] sm:pl-4 ${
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
            {NAV.map((g) => (
              <NavigationMenuItem key={g.key} onPointerEnter={() => setHover(g.key)} onFocus={() => setHover(g.key)}>
                {g.links ? (
                  <>
                    <NavigationMenuTrigger className={itemState(g.key)}>
                      {pill(g.key)}
                      {g.label}
                    </NavigationMenuTrigger>
                    <NavigationMenuContent className="w-[min(30rem,90vw)]">
                      <ul className="grid gap-1 sm:grid-cols-2">
                        {g.links.map((l) => (
                          <li key={l.label}>
                            <NavigationMenuLink asChild>
                              <ItemLink
                                link={l}
                                className="block whitespace-nowrap rounded-xl p-3 outline-none transition-colors duration-[180ms] hover:bg-bg-elevated focus-visible:bg-bg-elevated focus-visible:ring-2 focus-visible:ring-accent-primary"
                              />
                            </NavigationMenuLink>
                            {l.hint && <p className="px-3 pb-2 -mt-2 text-xs text-text-secondary">{l.hint}</p>}
                          </li>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </>
                ) : (
                  <NavigationMenuLink asChild>
                    <a href={resolve(g.href!)} className={`${navItemClass} ${itemState(g.key)}`}>
                      {pill(g.key)}
                      {g.label}
                    </a>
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
          <button
            onClick={onSearchClick}
            aria-label="Search or run a command"
            className="inline-flex size-9 items-center justify-center rounded-full border border-border-custom text-text-secondary outline-none transition-colors duration-[180ms] hover:text-text-primary focus-visible:ring-2 focus-visible:ring-accent-primary"
          >
            <Search className="size-4" aria-hidden />
          </button>
          <ThemeToggle />
          <a
            href={resolve("#contact")}
            className={`hidden items-center gap-1.5 whitespace-nowrap rounded-full bg-accent-primary font-semibold text-bg-base outline-none transition-[background-color,padding] duration-[180ms] hover:bg-accent-hover focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base sm:inline-flex ${
              compact ? "h-9 px-4 text-sm" : "h-10 px-5 text-sm"
            }`}
          >
            Start a project
            <ArrowUpRight className="size-4" aria-hidden />
          </a>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label="Open menu"
              className="inline-flex size-9 items-center justify-center rounded-full border border-border-custom text-text-secondary outline-none transition-colors hover:text-text-primary focus-visible:ring-2 focus-visible:ring-accent-primary lg:hidden"
            >
              <Menu className="size-4" aria-hidden />
            </SheetTrigger>
            <SheetContent>
              <SheetTitle className="font-editorial text-2xl">Menu</SheetTitle>
              <SheetDescription className="sr-only">Site navigation</SheetDescription>
              <nav aria-label="Mobile" className="flex flex-col gap-6">
                {NAV.map((g) => (
                  <div key={g.key}>
                    {g.links ? (
                      <>
                        <p className="mb-1 text-xs font-medium text-text-secondary">{g.label}</p>
                        <ul>
                          {g.links.map((l) => (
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
                        <a
                          href={resolve(g.href!)}
                          className="block whitespace-nowrap rounded-lg py-2 text-base font-medium text-text-primary outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
                        >
                          {g.label}
                        </a>
                      </SheetClose>
                    )}
                  </div>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-3">
                <p className="text-xs text-text-secondary">{AVAILABILITY}</p>
                <SheetClose asChild>
                  <a
                    href={resolve("#contact")}
                    className="inline-flex h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-accent-primary px-5 text-sm font-semibold text-bg-base outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base"
                  >
                    Start a project
                    <ArrowUpRight className="size-4" aria-hidden />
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
