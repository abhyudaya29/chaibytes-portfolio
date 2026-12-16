import type { ReactNode } from "react";
import Reveal from "./Reveal";

export default function SectionHead({
  kicker,
  title,
  children,
  id,
}: {
  kicker: string;
  title: ReactNode;
  children?: ReactNode;
  id: string;
}) {
  return (
    <Reveal className="mb-12 max-w-2xl md:mb-16">
      <p className="flex items-center gap-3 font-mono text-sm text-text-secondary">
        <span aria-hidden className="h-px w-6 bg-accent-primary" />
        {kicker}
      </p>
      <h2 id={id} className="mt-4 font-editorial text-4xl leading-[1.05] tracking-tight text-text-primary sm:text-5xl md:text-6xl">
        {title}
      </h2>
      {children && <p className="mt-5 text-base leading-relaxed text-text-secondary sm:text-lg">{children}</p>}
    </Reveal>
  );
}

export const wrap = "mx-auto w-full max-w-7xl px-5 sm:px-8";
