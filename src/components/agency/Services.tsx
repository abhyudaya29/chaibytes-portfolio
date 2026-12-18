import HairlineFigure, { type FigureName } from "./HairlineFigure";
import Reveal from "./Reveal";
import SectionHead, { wrap } from "./SectionHead";
import SpotCard from "./SpotCard";

type Service = { id: string; title: string; outcome: string; tags: string[]; figure: FigureName; figureLabel: string; featured?: boolean };

const SERVICES: Service[] = [
  {
    id: "voice",
    title: "Voice agents that answer every call",
    outcome:
      "Inbound reception, appointment booking and payments handled over the phone, in Hinglish and the major Indian languages, with sub-second replies.",
    tags: ["Exotel", "Vapi", "Streaming STT/TTS"],
    figure: "phone",
    figureLabel: "A phone opened into its layers: glass, board, battery, shell",
    featured: true,
  },
  {
    id: "mvp",
    title: "A product you can launch, not a prototype",
    outcome:
      "We take an idea from zero to a working product: sign-in, subscriptions, database and a conversion-ready web app, shipped in weekly releases.",
    tags: ["Next.js", "FastAPI", "PostgreSQL"],
    figure: "laptop",
    figureLabel: "A laptop whose lid opens as the pointer moves",
    featured: true,
  },
  {
    id: "agents",
    title: "Busywork handed to agents",
    outcome: "Multi-step agents that move work between your CRM, email, Slack and databases without someone in the loop.",
    tags: ["LangChain", "n8n", "RAG"],
    figure: "relay",
    figureLabel: "A hub with four branches of tiles lighting hop by hop",
  },
  {
    id: "search",
    title: "Get cited by AI search",
    outcome: "Structure your site so ChatGPT Search, Perplexity and Google AI Overviews can read it, and quote you.",
    tags: ["AEO", "GEO", "Structured data"],
    figure: "loupe",
    figureLabel: "A loupe dragged across a ruled sheet",
  },
  {
    id: "clinic",
    title: "Clinical workflows, queued and secure",
    outcome: "Patient queues, records and doctor dashboards, built on the same stack behind TrueSkin and Vaidya.",
    tags: ["Role-based access", "EHR sync", "Analytics"],
    figure: "cabinet",
    figureLabel: "A rack of blades pulled out by the pointer",
  },
  {
    id: "backend",
    title: "Backends that hold under load",
    outcome: "Microservices, real-time WebSocket pipelines and caching, engineered for high concurrency and steady uptime.",
    tags: ["Docker", "Redis", "WebSockets"],
    figure: "patch",
    figureLabel: "A patch panel with cables that lift under the pointer",
  },
];

const SALESFORCE: { title: string; outcome: string; tags: string[] }[] = [
  {
    title: "Custom development and CRM apps",
    outcome: "Applications, components and screens built around the way your team works, instead of bending the team to the defaults.",
    tags: ["Apex", "LWC", "Aura"],
  },
  {
    title: "Process automation and reporting",
    outcome: "Repetitive steps run themselves, and reports and dashboards show where the process stands.",
    tags: ["Flows", "Triggers", "Batch Apex", "Dashboards"],
  },
  {
    title: "Sales Cloud and Service Cloud",
    outcome: "Implementation, data management and performance tuning, plus fixing what already breaks in your org.",
    tags: ["SOQL", "Data management", "Troubleshooting"],
  },
  {
    title: "Integrations and AI",
    outcome: "Connect Salesforce to your other systems and add AI-assisted steps where they save real time.",
    tags: ["REST API", "Data Cloud", "Einstein Prompt Builder"],
  },
];

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="border-t border-border-custom bg-bg-base py-24 md:py-32">
      <div className={wrap}>
        <SectionHead id="services-title" title={<>What we build, and what you get from it.</>}>
          Six things we do well, plus Salesforce. Each one starts from an outcome you can check, not a feature list.
        </SectionHead>

        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <Reveal as="li" key={s.id} delay={(i % 4) * 0.06} className={s.featured ? "md:col-span-2" : ""}>
              <SpotCard
                as="article"
                id={`service-${s.id}`}
                className={`flex h-full overflow-hidden ${s.featured ? "flex-col sm:flex-row sm:items-center" : "flex-col"}`}
              >
                <HairlineFigure
                  name={s.figure}
                  label={s.figureLabel}
                  className={s.featured ? "w-full sm:w-1/2 sm:shrink-0" : "w-full"}
                />
                <div className={`flex flex-1 flex-col gap-3 p-6 ${s.featured ? "sm:pl-2" : "pt-2"}`}>
                  <h3 className="font-editorial text-2xl leading-tight text-text-primary">{s.title}</h3>
                  <p className="text-sm leading-relaxed text-text-secondary">{s.outcome}</p>
                  <p className="mt-auto pt-2 font-mono text-xs text-text-secondary">
                    <span className="sr-only">Technologies: </span>
                    {s.tags.join(" · ")}
                  </p>
                </div>
              </SpotCard>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-20">
          <div id="service-salesforce" className="grid gap-4 lg:grid-cols-12 lg:gap-16">
            <h3 className="font-editorial text-4xl leading-tight text-text-primary lg:col-span-4">Salesforce</h3>
            <p className="max-w-xl text-base leading-relaxed text-text-secondary lg:col-span-8">
              CRM builds, automation and integrations for teams that already run on Salesforce, or are moving to it.
            </p>
          </div>
          <dl className="mt-10 grid gap-x-16 md:grid-cols-2">
            {SALESFORCE.map((s) => (
              <div key={s.title} className="border-t border-border-custom py-6">
                <dt className="font-editorial text-2xl leading-tight text-text-primary">{s.title}</dt>
                <dd className="mt-3 text-sm leading-relaxed text-text-secondary">
                  {s.outcome}
                  <span className="mt-3 block font-mono text-xs">{s.tags.join(" · ")}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
