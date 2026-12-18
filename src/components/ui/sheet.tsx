"use client";
import * as React from "react";
import * as SheetPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

/** shadcn-style Sheet on Radix Dialog: focus is trapped and returned, Esc closes. */
export const Sheet = SheetPrimitive.Root;
export const SheetTrigger = SheetPrimitive.Trigger;
export const SheetClose = SheetPrimitive.Close;
export const SheetTitle = SheetPrimitive.Title;
export const SheetDescription = SheetPrimitive.Description;

export const SheetContent = ({ className, children, ...props }: React.ComponentProps<typeof SheetPrimitive.Content>) => (
  <SheetPrimitive.Portal>
    <SheetPrimitive.Overlay className="sheet-overlay fixed inset-0 z-[60] bg-black/50" />
    <SheetPrimitive.Content
      className={cn(
        "sheet-panel light-safe fixed inset-y-0 right-0 z-[61] flex w-[min(24rem,92vw)] flex-col gap-6 overflow-y-auto border-l border-border-custom bg-bg-base p-6 text-text-primary shadow-2xl outline-none",
        className,
      )}
      {...props}
    >
      {children}
      <SheetPrimitive.Close
        className="absolute right-4 top-4 inline-flex size-10 items-center justify-center rounded-full border border-border-custom text-text-secondary transition-colors hover:text-text-primary focus-visible:ring-2 focus-visible:ring-accent-primary"
        aria-label="Close menu"
      >
        <X className="size-4" aria-hidden />
      </SheetPrimitive.Close>
    </SheetPrimitive.Content>
  </SheetPrimitive.Portal>
);
