import { ChevronDown } from "lucide-react";
import Reveal from "./Reveal";
import SectionHead, { wrap } from "./SectionHead";

// TODO(review): questions and answers are drafted from the site's own copy (process, products,
// footer). Check each answer is accurate and add the ones founders actually ask.
const QA = [
  { q: "How do we start?", a: "Write to us or book a 30-minute call. We ask about the workflow you want to change, who uses it and what must be true at launch, then send back a written scope." },
  { q: "Will we see progress before launch?", a: "Yes. We work in short weekly build cycles with a live staging site, so you inspect working software every week." },
  { q: "Do your voice agents handle Hinglish?", a: "Yes. Vaidya, our voice receptionist, supports Hinglish code-switching and the major Indian languages." },
  { q: "Which models and stack do you use?", a: "Mostly Next.js, FastAPI and PostgreSQL, with OpenAI and Claude APIs for the model layer. We choose per project; the full list is in the tech stack section." },
  { q: "Can you work on a product we already have?", a: "Yes. We have joined existing products as engineering partners, for example on the RaySuite AI platform." },
  { q: "Where are you based?", a: "Delhi, India, on IST, working with clients across time zones." },
];

export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t border-border-custom bg-bg-base py-24 md:py-32">
      <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-4">
          <SectionHead id="faq-title" kicker="FAQ" title={<>Before you write to us.</>} />
        </div>
        <Reveal className="lg:col-span-8">
          <div className="divide-y divide-border-custom border-y border-border-custom">
            {QA.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-md text-lg font-medium text-text-primary outline-none focus-visible:ring-2 focus-visible:ring-accent-primary [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <ChevronDown className="size-5 shrink-0 text-accent-primary transition-transform duration-[360ms] group-open:rotate-180" aria-hidden />
                </summary>
                <p className="mt-3 max-w-2xl leading-relaxed text-text-secondary">{item.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
