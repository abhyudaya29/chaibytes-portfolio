"use client";
import type { CSSProperties, ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Card with a faint 1px border highlight that follows the pointer (see .spot-border in globals.css). */
export default function SpotCard({
  as: Tag = "div",
  className,
  children,
  id,
  style,
}: {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  id?: string;
  style?: CSSProperties;
}) {
  return (
    <Tag
      id={id}
      style={style}
      className={cn("spot-border rounded-2xl border border-border-custom bg-bg-card", className)}
      onPointerMove={(e: React.PointerEvent<HTMLElement>) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
    >
      {children}
    </Tag>
  );
}
