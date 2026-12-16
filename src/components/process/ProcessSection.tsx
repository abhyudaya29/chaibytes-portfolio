const STEPS = [
  {
    number: "01",
    title: "Discovery & architecture",
    description:
      "We map the real user workflow, evaluate LLM or telephony constraints, and lock down a concrete technical spec before writing product code.",
    output: "System blueprint & milestone schedule",
  },
  {
    number: "02",
    title: "Interface & flow design",
    description:
      "We design clear screens, edge states, and interaction flows tailored to how operators and customers actually use the software.",
    output: "Clickable UI flows & component system",
  },
  {
    number: "03",
    title: "Build in the open",
    description:
      "Short weekly build cycles with live staging deployments. You inspect working software every week instead of waiting for a reveal.",
    output: "Staging builds, APIs & test coverage",
  },
  {
    number: "04",
    title: "Launch & handover",
    description:
      "Production rollout with logging, latency telemetry, and clean documentation — plus ongoing engineering support as traffic grows.",
    output: "Production deployment & monitoring",
  },
];

export default function ProcessSection() {
  return (
    <section id="approach" className="agency-section agency-approach" aria-labelledby="approach-title">
      <div className="agency-wrap">
        <div className="agency-section-head">
          <h2 id="approach-title" className="agency-title">From scope to launch</h2>
          <p>
            Work with the people building your product and see working software
            every week.
          </p>
        </div>
        <ol className="agency-process-list">
          {STEPS.map((step) => (
            <li key={step.number}>
              <span className="agency-step-number" aria-hidden="true">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              <p className="agency-step-output">{step.output}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
