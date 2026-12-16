import { ArrowUpRight, Mail } from "lucide-react";
import Reveal from "./Reveal";
import { wrap } from "./SectionHead";

const EMAIL = "abhyudaya.dubey@gmail.com";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-border-custom bg-bg-elevated py-28 md:py-40">
      <Reveal className={`${wrap} max-w-4xl text-center`}>
        <h2 id="contact-title" className="font-editorial text-5xl leading-[1.02] tracking-tight text-text-primary sm:text-6xl md:text-7xl">
          Let&rsquo;s build your next <em className="text-accent-primary">AI product.</em>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-text-secondary">
          A full-stack SaaS in weeks, a voice agent for your phone lines, or an AI-search visibility audit. Tell us what you need over a virtual cup of chai.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href="https://cal.com/abhyudaya-dubey/30min"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-full bg-accent-primary px-7 text-sm font-semibold text-bg-base outline-none transition-colors duration-[180ms] hover:bg-accent-hover focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-elevated"
          >
            Book a 30-minute call
            <ArrowUpRight className="size-4" aria-hidden />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-full border border-border-custom px-7 text-sm font-semibold text-text-primary outline-none transition-colors duration-[180ms] hover:border-accent-primary focus-visible:ring-2 focus-visible:ring-accent-primary"
          >
            <Mail className="size-4 text-accent-primary" aria-hidden />
            {EMAIL}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
