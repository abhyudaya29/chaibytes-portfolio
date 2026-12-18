import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS_DATA } from "@/lib/constants";
import HairlineFigure from "./HairlineFigure";
import Reveal from "./Reveal";
import SectionHead, { wrap } from "./SectionHead";
import SpotCard from "./SpotCard";
import { CLIENT_SITES, DESKTOP_PROTOTYPE, PHONE_PROTOTYPES } from "@/lib/work";

const IMAGES: Record<string, string> = { vaidya: "/vaidya_graphic.jpg", trueskin: "/trueskin_graphic.jpg" };
const FEATURED = PROJECTS_DATA.filter((p) => p.featured);

const frame = "block overflow-hidden rounded-xl border border-border-custom bg-bg-card";
const zoom = "object-cover transition-transform duration-[720ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02] motion-reduce:transition-none";
const subhead = "mb-6 border-b border-border-custom pb-3 text-sm font-medium text-text-secondary";
const domain = (url: string) => new URL(url).hostname.replace(/^www\./, "");
const external = (href: string) => href.startsWith("http");

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="border-t border-border-custom bg-bg-base py-24 md:py-32">
      <div className={wrap}>
        <SectionHead id="work-title" title={<>Work we have shipped.</>}>
          Live client sites, our own products and design prototypes. Every one opens, so you can check it yourself.
        </SectionHead>

        <h3 id="client-work" className={subhead}>Client sites</h3>
        <ul className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-6">
          {CLIENT_SITES.map((c, i) => (
            <Reveal as="li" key={c.url} delay={(i % 3) * 0.06} className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
              <a href={c.url} target="_blank" rel="noreferrer" className="group block rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-4 focus-visible:ring-offset-bg-base">
                <span className={frame}>
                  <span className="flex items-center gap-1.5 border-b border-border-custom px-3 py-2">
                    <span aria-hidden className="size-2 rounded-full bg-text-primary/15" />
                    <span aria-hidden className="size-2 rounded-full bg-text-primary/15" />
                    <span aria-hidden className="size-2 rounded-full bg-text-primary/15" />
                    <span className="ml-2 truncate font-mono text-xs text-text-secondary">{domain(c.url)}</span>
                  </span>
                  <span className="relative block aspect-[16/10] overflow-hidden">
                    <Image src={c.image} alt={`Home page of ${c.name}`} fill sizes={i < 2 ? "(min-width: 1024px) 600px, (min-width: 768px) 50vw, 100vw" : "(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"} className={zoom} />
                  </span>
                </span>
                <span className="mt-4 flex items-start justify-between gap-4">
                  <span>
                    <span className="block font-editorial text-2xl leading-tight text-text-primary">{c.name}</span>
                    <span className="mt-1 block max-w-md text-sm leading-relaxed text-text-secondary">{c.about}</span>
                  </span>
                  <ArrowUpRight className="mt-1 size-5 shrink-0 text-text-secondary transition-[translate,color] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-primary" aria-hidden />
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </Reveal>
          ))}
        </ul>

        <h3 className={`${subhead} mt-20`}>Our products</h3>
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
                      <a href={p.liveUrl} target="_blank" rel="noreferrer" className="text-link text-text-primary">
                        Open {p.name}
                        <ArrowUpRight className="size-4" aria-hidden />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : (
                      <Link href={p.liveUrl} className="text-link text-text-primary">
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

        <h3 id="prototypes" className={`${subhead} mt-20`}>Design prototypes</h3>
        <ul className="-mx-5 flex snap-x scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0">
          {PHONE_PROTOTYPES.map((p) => (
            <li key={p.url} className="w-40 shrink-0 snap-start sm:w-52 lg:w-auto">
              <a href={p.url} target="_blank" rel="noreferrer" className="group block rounded-[24px] outline-none focus-visible:ring-2 focus-visible:ring-accent-primary">
                <span className="block rounded-[24px] border border-border-custom bg-bg-card p-1.5">
                  <span className="relative block aspect-[9/19] overflow-hidden rounded-[18px]">
                    <Image src={p.image} alt={`Mobile prototype: ${p.name}`} fill sizes="(min-width: 1024px) 240px, 208px" className={`${zoom} object-top`} />
                  </span>
                </span>
                <span className="mt-3 block text-sm font-medium text-text-primary group-hover:text-accent-primary">{p.name}</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>

        <Reveal className="mt-10 grid items-center gap-6 lg:grid-cols-12 lg:gap-12">
          <div className={`${frame} lg:col-span-7`}>
            <div className="relative aspect-[5/4]">
              <Image src={DESKTOP_PROTOTYPE.image} alt={`Desktop prototype: ${DESKTOP_PROTOTYPE.name}`} fill sizes="(min-width: 1024px) 700px, 100vw" className="object-cover object-top" />
            </div>
          </div>
          <div className="lg:col-span-5">
            <h4 className="font-editorial text-3xl text-text-primary">{DESKTOP_PROTOTYPE.name}</h4>
            <p className="mt-3 max-w-md leading-relaxed text-text-secondary">{DESKTOP_PROTOTYPE.about}</p>
            <a href={DESKTOP_PROTOTYPE.url} target="_blank" rel="noreferrer" className="btn btn-secondary mt-6">
              Open the prototype
              <span className="btn-chip"><ArrowUpRight aria-hidden /></span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </Reveal>

        {/* The lab: the AI terminal now lives on its own route. */}
        <Reveal className="mt-20">
          <SpotCard as="article" className="flex flex-col overflow-hidden sm:flex-row sm:items-center">
            <HairlineFigure name="terminal" label="A terminal window with its history in rows" className="w-full sm:w-1/3 sm:shrink-0" />
            <div className="flex flex-col gap-3 p-6 sm:pl-2">
              <h3 className="font-editorial text-3xl text-text-primary">The lab</h3>
              <p className="max-w-xl text-sm leading-relaxed text-text-secondary">
                Wire up an AI workflow on a canvas and run it.
              </p>
              <Link href="/lab" className="text-link text-text-primary self-start pt-2">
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
