import { ArrowUpRight, Mail } from "lucide-react";
import Reveal from "./Reveal";
import { wrap } from "./SectionHead";

const EMAIL = "abhyudayadev123@gmail.com";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-border-custom bg-bg-elevated py-28 md:py-40">
      <Reveal className={`${wrap} grid items-end gap-10 lg:grid-cols-12 lg:gap-16`}>
        <h2 id="contact-title" className="font-editorial text-5xl leading-[1.02] tracking-tight text-text-primary sm:text-6xl md:text-7xl lg:col-span-7">
          Let&rsquo;s build your next <em className="text-accent-primary">AI product.</em>
        </h2>
        <div className="lg:col-span-5">
          <p className="max-w-xl text-lg leading-relaxed text-text-secondary">
            A full-stack SaaS in weeks, a voice agent for your phone lines, or an AI-search visibility audit. Tell us what you need over a virtual cup of chai.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="https://cal.com/abhyudaya-dubey/30min" target="_blank" rel="noreferrer" className="btn btn-primary">
              Book a 30-minute call
              <span className="btn-chip"><ArrowUpRight aria-hidden /></span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href={`mailto:${EMAIL}`} className="btn btn-secondary">
              <Mail className="size-4 text-accent-primary" aria-hidden />
              {EMAIL}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
