import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionHead, { wrap } from "./SectionHead";
import SpotCard from "./SpotCard";

// TODO(review): all three models, their wording and the "best for" lines are drafted from the
// Process copy, not from existing offers. Confirm they match how ChaiBytes really works.
// Deliberately no prices.
const MODELS = [
  {
    name: "Build a product",
    summary: "You bring the idea. We scope it, build it in weekly releases and hand you a launch-ready product.",
    fit: "A first version, or a rebuild of one that outgrew its prototype.",
    gets: ["A written scope and milestone plan", "Weekly staging builds you can click through", "Production launch and handover"],
  },
  {
    name: "Extend your team",
    summary: "A small ChaiBytes group works inside your roadmap, month to month, on the features that are stuck.",
    fit: "A live product that needs AI features, or more shipping speed.",
    gets: ["Engineers who join your standups", "Shared board, your tools", "Month-to-month, no long lock-in"],
  },
  {
    name: "Start with a sprint",
    summary: "A short, focused discovery. We map the workflow and constraints, then return an architecture and an estimate.",
    fit: "You are not sure yet what to build, or what it will take.",
    gets: ["Workflow and constraint map", "Architecture proposal", "A scoped estimate you can take elsewhere"],
  },
];

export default function Engagement() {
  return (
    <section id="engagement" aria-labelledby="engagement-title" className="border-t border-border-custom bg-bg-base py-24 md:py-32">
      <div className={wrap}>
        <SectionHead id="engagement-title" kicker="Engagement" title={<>Three ways to work with us.</>}>
          Pick the one that fits where you are. We quote after we talk, so there is no price list here.
        </SectionHead>
        <ul className="grid gap-4 lg:grid-cols-3">
          {MODELS.map((m, i) => (
            <Reveal as="li" key={m.name} delay={i * 0.06}>
              <SpotCard as="article" className="flex h-full flex-col gap-4 p-7">
                <h3 className="font-editorial text-3xl text-text-primary">{m.name}</h3>
                <p className="leading-relaxed text-text-secondary">{m.summary}</p>
                <p className="text-sm text-text-primary">
                  <span className="text-text-secondary">Best for: </span>
                  {m.fit}
                </p>
                <ul className="space-y-2 border-t border-border-custom pt-4 text-sm text-text-secondary">
                  {m.gets.map((g) => (
                    <li key={g} className="flex gap-2">
                      <span aria-hidden className="text-accent-primary">–</span>
                      {g}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className="mt-auto inline-flex items-center gap-1.5 whitespace-nowrap pt-4 text-sm font-semibold text-text-primary underline decoration-accent-primary decoration-2 underline-offset-[6px] outline-none hover:text-accent-primary focus-visible:ring-2 focus-visible:ring-accent-primary"
                >
                  Talk about this
                  <ArrowUpRight className="size-4" aria-hidden />
                </a>
              </SpotCard>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
