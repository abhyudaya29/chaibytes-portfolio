"use client";
import * as React from "react";
import * as NavigationMenuPrimitive from "@radix-ui/react-navigation-menu";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/** shadcn-style wrapper around Radix NavigationMenu. Panels mount under their own trigger. */
export const NavigationMenu = ({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Root>) => (
  <NavigationMenuPrimitive.Root
    className={cn("relative z-10 hidden items-center lg:flex", className)}
    {...props}
  />
);

export const NavigationMenuList = ({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.List>) => (
  <NavigationMenuPrimitive.List className={cn("flex items-center gap-0.5", className)} {...props} />
);

export const NavigationMenuItem = ({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Item>) => (
  <NavigationMenuPrimitive.Item className={cn("relative", className)} {...props} />
);

export const navItemClass =
  "relative inline-flex h-9 items-center gap-1 whitespace-nowrap rounded-full px-3.5 text-sm font-medium text-text-secondary outline-none transition-colors duration-[180ms] hover:text-text-primary focus-visible:ring-2 focus-visible:ring-accent-primary data-[state=open]:text-text-primary";

export const NavigationMenuTrigger = ({ className, children, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Trigger>) => (
  <NavigationMenuPrimitive.Trigger className={cn(navItemClass, "group", className)} {...props}>
    {children}
    <ChevronDown
      className="size-3.5 transition-transform duration-[180ms] group-data-[state=open]:rotate-180"
      aria-hidden
    />
  </NavigationMenuPrimitive.Trigger>
);

export const NavigationMenuContent = ({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Content>) => (
  <NavigationMenuPrimitive.Content
    className={cn(
      "nav-panel absolute left-1/2 top-full z-50 mt-6 before:absolute before:inset-x-0 before:-top-6 before:h-6 -translate-x-1/2 rounded-2xl border border-border-custom bg-bg-card p-2 shadow-xl",
      className,
    )}
    {...props}
  />
);

export const NavigationMenuLink = NavigationMenuPrimitive.Link;
