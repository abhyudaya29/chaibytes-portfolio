import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft } from "lucide-react";
import { HeroLink, PatchBay, ProductCapture, SmoothPreview, VoiceWorkflow } from "./preview-motion";
import "./preview.css";

export const metadata: Metadata = {
  title: "ChaiBytes | Creative directions",
  description: "Three working hero prototypes for the next ChaiBytes website.",
  robots: { index: false, follow: false },
};

const directions = {
  a: {
    label: "Experimental",
    title: "Experimental creative technology studio",
    composition: "A terracotta poster with oversized Outfit and an isometric patch bay in the opposite corner. The patch bay gives voice, models and tools a physical point of connection.",
    motion: "Move across the patch bay or focus it and use the arrow keys. The selected port responds and the surrounding cables settle when you leave.",
  },
  b: {
    label: "AI engineering",
    title: "Futuristic AI product engineering lab",
    composition: "A graphite instrument panel with pale green signal markings. Inter headlines sit over a wide trace with JetBrains Mono for inputs and outputs.",
    motion: "Choose a call to step through its transcript, intent and action. The result holds for inspection.",
  },
  c: {
    label: "Editorial",
    title: "Bold editorial digital product studio",
    composition: "An oversized Instrument Serif masthead, milk-paper ground and aubergine ink. An uneven magazine grid gives the live TrueSkin intake screen most of the spread.",
    motion: "The product image shifts slightly within its crop on scroll. The masthead and caption stay fixed in the composition.",
  },
} as const;

type Direction = keyof typeof directions;
const directionKeys = Object.keys(directions) as Direction[];

function ExperimentalHero() {
  return (
    <section className="cb-preview__hero cb-poster cb-preview__wrap" aria-labelledby="preview-title">
      <div className="cb-poster__copy">
        <h1 id="preview-title">Intelligence<br />takes shape</h1>
        <div className="cb-poster__deck">
          <p>ChaiBytes builds AI agents, voice systems and software products.</p>
          <HeroLink href="/#projects" magnetic>Explore our work</HeroLink>
        </div>
      </div>
      <PatchBay />
    </section>
  );
}

function EngineeringHero() {
  return (
    <section className="cb-preview__hero cb-lab cb-preview__wrap" aria-labelledby="preview-title">
      <div className="cb-lab__heading">
        <h1 id="preview-title">Engineering AI<br />into products</h1>
        <div className="cb-lab__deck">
          <p>ChaiBytes builds voice agents, automation and SaaS.</p>
          <HeroLink href="/#projects">Explore our work</HeroLink>
        </div>
      </div>
      <VoiceWorkflow />
    </section>
  );
}

function EditorialHero() {
  return (
    <section className="cb-preview__hero cb-editorial cb-preview__wrap" aria-labelledby="preview-title">
      <h1 id="preview-title">Useful by design</h1>
      <div className="cb-editorial__spread">
        <div className="cb-editorial__copy">
          <p>ChaiBytes designs and engineers AI and software products.</p>
          <HeroLink href="/#projects">Explore our work</HeroLink>
        </div>
        <figure className="cb-editorial__feature">
          <Link href="/products/trueskin" className="cb-editorial__figure-link" aria-label="Read the TrueSkin case study">
            <ProductCapture />
          </Link>
          <figcaption><span>TrueSkin</span><span>Clinical intake</span></figcaption>
        </figure>
      </div>
    </section>
  );
}

export default async function CreativeDirections({
  searchParams,
}: { searchParams: Promise<{ direction?: string | string[] }> }) {
  const { direction } = await searchParams;
  const selected = directionKeys.find((key) => key === direction) ?? "a";
  const notes = directions[selected];

  return (
    <main className="cb-preview" data-direction={selected}>
      <SmoothPreview />
      <header className="cb-preview__bar cb-preview__wrap">
        <Link href="/" className="cb-preview__brand">
          <span className="cb-preview__mark" aria-hidden="true">
            <Image src="/brand/logo-icon.png" width={40} height={40} alt="" unoptimized />
          </span>
          ChaiBytes
        </Link>
        <nav aria-label="Compare creative directions" className="cb-preview__nav">
          {directionKeys.map((key) => (
            <Link
              key={key}
              href={`/creative-directions?direction=${key}`}
              aria-current={key === selected ? "page" : undefined}
            >
              <span className="cb-preview__letter">{key.toUpperCase()}</span>
              <span className="cb-preview__nav-name">{directions[key].label}</span>
            </Link>
          ))}
        </nav>
        <a href="#direction-notes" className="cb-preview__notes-link">
          <span>Direction notes</span><ArrowDown aria-hidden="true" />
        </a>
      </header>

      {selected === "a" && <ExperimentalHero />}
      {selected === "b" && <EngineeringHero />}
      {selected === "c" && <EditorialHero />}

      <section id="direction-notes" className="cb-notes cb-preview__wrap" aria-labelledby="notes-title">
        <h2 id="notes-title">{notes.title}</h2>
        <p>{notes.composition}</p>
        <p>{notes.motion}</p>
        <Link href="/" className="cb-notes__back"><ArrowLeft aria-hidden="true" /> Back to ChaiBytes</Link>
      </section>
    </main>
  );
}
