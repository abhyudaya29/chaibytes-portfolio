import HairlineFigure from "./HairlineFigure";
import Reveal from "./Reveal";
import SectionHead, { wrap } from "./SectionHead";

const STEPS = [
  {
    title: "Discovery and architecture",
    body: "We map the real user workflow, check LLM or telephony constraints, and lock a concrete technical spec before any product code.",
    output: "System blueprint and milestone schedule",
  },
  {
    title: "Interface and flow design",
    body: "Clear screens, edge states and interaction flows, designed around how operators and customers actually use the software.",
    output: "Clickable UI flows and a component system",
  },
  {
    title: "Build in the open",
    body: "Short weekly build cycles with live staging. You inspect working software every week instead of waiting for a reveal.",
    output: "Staging builds, APIs and test coverage",
  },
  {
    title: "Launch and handover",
    body: "Production rollout with logging, latency telemetry and clean documentation, plus engineering support as traffic grows.",
    output: "Production deployment and monitoring",
  },
];

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="border-t border-border-custom bg-bg-elevated py-24 md:py-32">
      <div className={wrap}>
        <SectionHead id="process-title" kicker="Process" title={<>From scope to launch in four layers.</>}>
          You work with the people building the product, and you see it working every week.
        </SectionHead>

        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Four layers of an app window, one per step. The figure stays put while the steps scroll. */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <HairlineFigure
              name="exploded"
              label="An app window in four layers: discovery, design, build, launch"
              plate="var(--bg-elevated)"
              play
              intensity={0.7}
              className="w-full"
            />
            <p className="mt-3 font-mono text-xs text-text-secondary">Move across to open the layers.</p>
          </div>

          <ol className="lg:col-span-7">
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.title} className="grid grid-cols-[3rem_1fr] gap-x-4 border-t border-border-custom py-8 first:border-t-0 first:pt-0">
                <span aria-hidden className="font-mono text-sm text-accent-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-editorial text-3xl leading-tight text-text-primary">{s.title}</h3>
                  <p className="mt-3 max-w-xl leading-relaxed text-text-secondary">{s.body}</p>
                  <p className="mt-4 text-sm text-text-primary">
                    <span className="text-text-secondary">You get: </span>
                    {s.output}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
