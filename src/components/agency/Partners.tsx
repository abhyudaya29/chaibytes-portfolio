import { wrap } from "./SectionHead";

// Names and links come from the previous TrustedClients section.
const PARTNERS = [
  { name: "SaptTech Labs", url: "https://sapttechlabs.com" },
  { name: "Arahasoft", url: "https://arahasoft.com" },
];
const CLIENTS = ["FlowNext AI", "Mind Magnificence", "BasicGuru Classes"];

export default function Partners() {
  return (
    <section aria-label="Partners and clients" className="border-t border-border-custom bg-bg-base py-10">
      <div className={`${wrap} flex flex-col gap-4 md:flex-row md:items-baseline md:gap-10`}>
        <p className="shrink-0 font-mono text-sm text-text-secondary">Built with and for</p>
        <ul className="flex flex-wrap gap-x-10 gap-y-3 font-editorial text-2xl text-text-primary">
          {PARTNERS.map((p) => (
            <li key={p.name}>
              <a href={p.url} target="_blank" rel="noreferrer" className="whitespace-nowrap outline-none transition-colors duration-[180ms] hover:text-accent-primary focus-visible:ring-2 focus-visible:ring-accent-primary">
                {p.name}
                <span className="sr-only"> (partner, opens in a new tab)</span>
              </a>
            </li>
          ))}
          {CLIENTS.map((c) => (
            <li key={c} className="whitespace-nowrap">
              {c}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
