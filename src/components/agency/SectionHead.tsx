import type { ReactNode } from "react";
import Reveal from "./Reveal";

/** Title on the left, one-paragraph intro on the right. Without an intro the title stands alone. */
export default function SectionHead({ title, children, id }: { title: ReactNode; children?: ReactNode; id: string }) {
  return (
    <Reveal className={`mb-12 md:mb-16 ${children ? "grid items-end gap-5 lg:grid-cols-12 lg:gap-16" : ""}`}>
      <h2 id={id} className="font-editorial text-4xl leading-[1.05] tracking-tight text-text-primary sm:text-5xl md:text-6xl lg:col-span-7">
        {title}
      </h2>
      {children && <p className="max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg lg:col-span-5">{children}</p>}
    </Reveal>
  );
}

export const wrap = "mx-auto w-full max-w-7xl px-5 sm:px-8";
