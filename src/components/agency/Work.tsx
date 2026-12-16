import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS_DATA } from "@/lib/constants";
import HairlineFigure from "./HairlineFigure";
import Reveal from "./Reveal";
import SectionHead, { wrap } from "./SectionHead";
import SpotCard from "./SpotCard";

const IMAGES: Record<string, string> = { vaidya: "/vaidya_graphic.jpg", trueskin: "/trueskin_graphic.jpg" };
const FEATURED = PROJECTS_DATA.filter((p) => p.featured);
const MORE = PROJECTS_DATA.filter((p) => !p.featured);

const external = (href: string) => href.startsWith("http");

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="border-t border-border-custom bg-bg-base py-24 md:py-32">
      <div className={wrap}>
        <SectionHead id="work-title" kicker="Work" title={<>Products we have shipped.</>}>
          Our own products double as the proof: each one runs in production for real users.
        </SectionHead>

        <div className="grid gap-4 md:grid-cols-2">
          {FEATURED.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08}>
              <SpotCard as="article" className="group flex h-full flex-col overflow-hidden">
                <div className="relative aspect-[16/10] overflow-hidden border-b border-border-custom bg-bg-elevated">
                  {IMAGES[p.id] && (
                    <Image
                      src={IMAGES[p.id]}
                      alt={`${p.name} product screens`}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-[720ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  )}
                </div>
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <p className="font-mono text-xs text-text-secondary">{p.category}</p>
                  <h3 className="font-editorial text-3xl text-text-primary">{p.name}</h3>
                  <p className="text-sm leading-relaxed text-text-secondary">{p.highlight}</p>
                  <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                    {p.tech.slice(0, 3).map((t) => (
                      <li key={t} className="whitespace-nowrap rounded-full border border-border-custom px-3 py-1 font-mono text-xs text-text-secondary">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-3">
                    {external(p.liveUrl) ? (
                      <a href={p.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-text-primary underline decoration-accent-primary decoration-2 underline-offset-[6px] outline-none hover:text-accent-primary focus-visible:ring-2 focus-visible:ring-accent-primary">
                        Open {p.name}
                        <ArrowUpRight className="size-4" aria-hidden />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : (
                      <Link href={p.liveUrl} className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-text-primary underline decoration-accent-primary decoration-2 underline-offset-[6px] outline-none hover:text-accent-primary focus-visible:ring-2 focus-visible:ring-accent-primary">
                        Read the case study
                        <ArrowUpRight className="size-4" aria-hidden />
                      </Link>
                    )}
                  </div>
                </div>
              </SpotCard>
            </Reveal>
          ))}
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {MORE.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.06}>
              <SpotCard as="article" className="flex h-full flex-col gap-3 p-6">
                <p className="font-mono text-xs text-text-secondary">{p.category}</p>
                <h3 className="font-editorial text-2xl text-text-primary">{p.name}</h3>
                <p className="text-sm leading-relaxed text-text-secondary">{p.highlight}</p>
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-auto inline-flex items-center gap-1.5 whitespace-nowrap pt-3 text-sm font-semibold text-text-primary underline decoration-accent-primary decoration-2 underline-offset-[6px] outline-none hover:text-accent-primary focus-visible:ring-2 focus-visible:ring-accent-primary"
                >
                  Open {p.name}
                  <ArrowUpRight className="size-4" aria-hidden />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </SpotCard>
            </Reveal>
          ))}

        </div>

        {/* The lab: the AI terminal now lives on its own route. */}
        <Reveal className="mt-4">
          <SpotCard as="article" className="flex flex-col overflow-hidden sm:flex-row sm:items-center">
            <HairlineFigure name="terminal" label="A terminal window with its history in rows" className="w-full sm:w-1/3 sm:shrink-0" />
            <div className="flex flex-col gap-3 p-6 sm:pl-2">
              <h3 className="font-editorial text-3xl text-text-primary">The lab</h3>
              <p className="max-w-xl text-sm leading-relaxed text-text-secondary">
                Wire up an AI workflow on a canvas and run it.
              </p>
              <Link href="/lab" className="inline-flex items-center gap-1.5 whitespace-nowrap pt-2 text-sm font-semibold text-text-primary underline decoration-accent-primary decoration-2 underline-offset-[6px] outline-none hover:text-accent-primary focus-visible:ring-2 focus-visible:ring-accent-primary">
                Open the lab
                <ArrowUpRight className="size-4" aria-hidden />
              </Link>
            </div>
          </SpotCard>
        </Reveal>
      </div>
    </section>
  );
}
