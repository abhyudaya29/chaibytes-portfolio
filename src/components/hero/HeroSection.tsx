"use client";
import { useEffect, useRef, useState } from "react";
import { useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useLenis } from "@/components/providers/ScrollProvider";
import MagneticLink from "@/components/ui/MagneticLink";
import LogoStage from "./LogoStage";

/** The exploded view, top to bottom. `hold` is the scroll progress where the camera rests on the part. */
const PARTS = [
  {
    name: "Steam",
    title: "Voice agents",
    body: "What your customer hears first: calls answered, appointments booked and payments taken, in Hinglish and the major Indian languages.",
    stack: "Exotel · Vapi · Streaming STT/TTS",
    hold: 0.39,
  },
  {
    name: "Froth",
    title: "The product they touch",
    body: "A conversion-ready web app with sign-in and subscriptions, shipped in weekly releases.",
    stack: "Next.js · PostgreSQL",
    hold: 0.51,
  },
  {
    name: "Glass",
    title: "Agents that do the work",
    body: "Multi-step agents that move work between your CRM, email, Slack and databases without someone in the loop.",
    stack: "LangChain · n8n · RAG",
    hold: 0.63,
  },
  {
    name: "Code",
    title: "The code that holds it",
    body: "APIs and services that give the agents and the app one dependable shape.",
    stack: "FastAPI · Microservices",
    hold: 0.75,
  },
  {
    name: "Saucer",
    title: "Infrastructure underneath",
    body: "Real-time pipelines and caching, engineered for high concurrency and steady uptime.",
    stack: "Docker · Redis · WebSockets",
    hold: 0.87,
  },
];

/** Scroll progress at which each caption takes over: intro, overview, five parts, outro. */
const STARTS = [0, 0.12, 0.33, 0.45, 0.57, 0.69, 0.81, 0.93];
const OUTRO = STARTS.length - 1;

export default function HeroSection() {
  const section = useRef<HTMLElement>(null);
  const lenis = useLenis();
  const [step, setStep] = useState(0);
  const [reduced, setReduced] = useState(false);
  // Without motion the hero is an ordinary stacked section.
  const flat = reduced;

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 34, mass: 0.4 });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setStep(STARTS.findLastIndex((s) => p >= s));
  });

  useEffect(() => {
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(q.matches);
    sync();
    q.addEventListener("change", sync);
    return () => q.removeEventListener("change", sync);
  }, []);

  const goTo = (progress: number) => {
    const el = section.current;
    if (!el) return;
    const top = el.offsetTop + (el.offsetHeight - window.innerHeight) * progress;
    if (lenis) lenis.scrollTo(top);
    else window.scrollTo({ top });
  };

  /** Captions share one spot and cross-fade; in the flat layout they all show, in order. */
  const caption = (index: number) =>
    flat
      ? ""
      : `col-start-1 row-start-1 self-end transition-[opacity,translate] duration-500 ease-out ${
          step === index ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"
        }`;

  return (
    <section
      id="hero"
      ref={section}
      aria-labelledby="hero-title"
      className={`hero-stage relative ${flat ? "" : "h-[520svh] md:h-[600svh]"}`}
    >
      <div className={flat ? "flex flex-col pt-16" : "sticky top-0 h-svh overflow-hidden"}>
        <div className={flat ? "relative order-last h-[80svh] overflow-hidden" : "absolute inset-0"}>
          <LogoStage progress={progress} still={flat} />
        </div>

        {/* Keeps the copy legible where the scene runs underneath it. */}
        {!flat && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,var(--bg-base)_22%,transparent_58%)] lg:bg-[linear-gradient(to_right,var(--bg-base)_30%,transparent_58%)] short:bg-[linear-gradient(to_right,var(--bg-base)_35%,transparent_65%)]"
          />
        )}

        <div
          className={`pointer-events-none px-6 sm:px-12 md:px-16 ${
            flat ? "py-16" : "absolute inset-0 flex items-end pb-8 lg:items-center lg:pb-0 lg:pt-20 short:items-center short:pb-0 short:pt-16"
          }`}
        >
          <div className="mx-auto w-full max-w-7xl">
            <div className={flat ? "flex max-w-xl flex-col gap-12" : "grid max-w-md lg:max-w-lg short:max-w-md"}>
              <div className={`pointer-events-auto ${caption(0)}`} inert={!flat && step !== 0}>
                <p className="font-mono text-xs text-text-secondary sm:text-sm">ChaiBytes · Brewing AI products for real business</p>
                <h1 id="hero-title" className="mt-3 font-editorial text-[2.5rem] leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl short:text-3xl">
                  AI products built for <em className="text-accent-primary">real business.</em>
                </h1>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-text-secondary sm:text-lg short:hidden">
                  ChaiBytes is an AI SaaS product studio building practical AI agents, voice systems, automation platforms and
                  scalable SaaS products.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <MagneticLink href="#contact" className="btn btn-primary max-sm:w-full max-sm:justify-between">
                    Brew your product with us
                    <span className="btn-chip"><ArrowUpRight aria-hidden /></span>
                  </MagneticLink>
                  <a href="#work" className="btn btn-secondary max-sm:w-full max-sm:justify-between">
                    See our work
                    <span className="btn-chip"><ArrowDown aria-hidden /></span>
                  </a>
                </div>
              </div>

              <div className={caption(1)}>
                <h2 className="font-editorial text-4xl leading-tight md:text-5xl">One product, five layers.</h2>
                <p className="mt-3 leading-relaxed text-text-secondary">
                  Take our cup apart and you get the way we build: each layer does one job, and we make all of them.
                </p>
              </div>

              {PARTS.map((part, i) => (
                <div key={part.name} className={caption(i + 2)}>
                  <p className="font-mono text-xs text-accent-primary">{part.name}</p>
                  <h3 className="mt-2 font-editorial text-4xl leading-tight md:text-5xl">{part.title}</h3>
                  <p className="mt-3 leading-relaxed text-text-secondary">{part.body}</p>
                  <p className="mt-3 font-mono text-xs text-text-secondary">{part.stack}</p>
                </div>
              ))}

              <div className={`pointer-events-auto ${caption(OUTRO)}`} inert={!flat && step !== OUTRO}>
                <h2 className="font-editorial text-4xl leading-tight md:text-5xl">Poured as one.</h2>
                <p className="mt-3 leading-relaxed text-text-secondary">One team for the whole glass, from the first call to the last query.</p>
                <a href="#contact" className="btn btn-primary mt-5">
                  Start a project
                  <span className="btn-chip"><ArrowUpRight aria-hidden /></span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Jump to a layer. Also shows where you are in the sequence. */}
        {!flat && (
          <nav aria-label="Layers of the product" className="absolute right-6 top-1/2 hidden -translate-y-1/2 lg:block">
            <ul className="flex flex-col items-end gap-1">
              {PARTS.map((part, i) => (
                <li key={part.name}>
                  <button
                    type="button"
                    onClick={() => goTo(part.hold)}
                    aria-current={step === i + 2 ? "step" : undefined}
                    className="group flex cursor-pointer items-center gap-3 rounded py-2 font-mono text-xs text-text-secondary outline-none hover:text-text-primary focus-visible:ring-2 focus-visible:ring-accent-primary aria-[current=step]:text-accent-primary"
                  >
                    {part.name}
                    <span className="h-px w-4 bg-current transition-[width] duration-300 group-aria-[current=step]:w-10" />
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </section>
  );
}
