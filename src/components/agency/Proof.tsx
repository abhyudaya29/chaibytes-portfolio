import Reveal from "./Reveal";
import SectionHead, { wrap } from "./SectionHead";

// TODO(review): these quotes were carried over unchanged from the old TestimonialsSection.
// Confirm each name, title and quote is real and approved before launch; delete any that are not.
const NOTES = [
  { name: "Riya Sharma", role: "Founder, Mind Magnificence", quote: "ChaiBytes turned a complex product vision into a polished, reliable AI diagnostic system with exceptional speed and precision. Their commitment to engineering detail is unmatched." },
  { name: "Aakash Patel", role: "CTO, FlowNext AI", quote: "From architecture design to deployment, ChaiBytes delivered an AI marketing flow that exceeded our latency benchmarks. Their real-time WebSocket and telephony expertise is world-class." },
  { name: "Sneha Gupta", role: "Product Head, BasicGuru Classes", quote: "Working with ChaiBytes has been transformative — every release feels more refined, scalable, and intuitive for thousands of live test-takers simultaneously." },
  { name: "Amit Verma", role: "Founder, Arahasoft", quote: "ChaiBytes migrated our legacy enterprise pipeline into a high-availability microservice cluster. Outstanding backend database design and cloud infrastructure execution." },
  { name: "Sarah Jenkins", role: "Lead Developer, TrueSkin", quote: "The clinic portal engineered by ChaiBytes transformed our dermatology diagnostic workflows. Seamless UI design, HIPAA-grade security, and instant EHR lookup." },
  { name: "Divyansh Srivastava", role: "Co-Founder, VoxReception", quote: "Highly skilled product engineering team. They took complex telephony specs and built a production-ready conversational voice dashboard in record time." },
];

export default function Proof() {
  return (
    <section id="proof" aria-labelledby="proof-title" className="border-t border-border-custom bg-bg-elevated py-24 md:py-32">
      <div className={wrap}>
        <SectionHead id="proof-title" title={<>What clients say.</>} />
        <ul className="grid gap-x-10 md:grid-cols-2 lg:grid-cols-6">
          {NOTES.map((n, i) => (
            <Reveal
              as="li"
              key={n.name}
              delay={(i % 3) * 0.06}
              className={`border-t border-border-custom py-8 ${i === 0 ? "md:col-span-2 lg:col-span-6" : i < 3 ? "lg:col-span-3" : "lg:col-span-2"}`}
            >
              <figure className="flex h-full flex-col justify-between gap-6">
                <blockquote
                  className={i === 0 ? "max-w-4xl font-editorial text-3xl leading-snug text-text-primary md:text-4xl" : "leading-relaxed text-text-primary"}
                >
                  &ldquo;{n.quote}&rdquo;
                </blockquote>
                <figcaption className="text-sm">
                  <span className="block font-semibold text-text-primary">{n.name}</span>
                  <span className="block text-text-secondary">{n.role}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
