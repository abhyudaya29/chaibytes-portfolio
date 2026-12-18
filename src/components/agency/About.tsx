import Image from "next/image";
import { ABOUT_CONTENT } from "@/lib/constants";
import Reveal from "./Reveal";
import SectionHead, { wrap } from "./SectionHead";

// Team is folded in from the old TeamSection.
const TEAM = [
  { name: "Abhyudaya Dubey", role: "Founder and lead architect", image: "/abhyudaya.png" },
  { name: "Pradeep Yadav", role: "Core systems engineer and partner", image: "/pradeep.png" },
  { name: "Pratham Sharma", role: "AI and voice agent engineer", image: "/pratham.png" },
  { name: "Divyansh Srivastava", role: "Healthcare AI and backend partner", image: "/divyansh.jpg", position: "object-top" },
  { name: "Nikunj", role: "Salesforce developer and automation specialist", image: "/team/nikunj.webp" },
];
export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-border-custom bg-bg-elevated py-24 md:py-32">
      <div className={wrap}>
        <SectionHead id="about-title" title={<>A small studio that owns the whole build.</>}>
          {ABOUT_CONTENT.opening}
        </SectionHead>

        <ul aria-label="The team" className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-5 lg:gap-x-6">
          {TEAM.map((m, i) => (
            <Reveal as="li" key={m.name} delay={i * 0.06} className="last:col-span-2 last:w-1/2 last:justify-self-center lg:last:col-span-1 lg:last:w-auto">
              <div className="relative mx-auto aspect-square w-full max-w-64 overflow-hidden rounded-full border border-border-custom bg-bg-card">
                <Image src={m.image} alt="" fill sizes="(min-width: 1024px) 256px, 50vw" className={`object-cover ${m.position ?? ""}`} />
              </div>
              <p className="mt-4 text-center font-editorial text-2xl leading-tight text-text-primary">{m.name}</p>
              <p className="mt-1 text-center text-sm text-text-secondary">{m.role}</p>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-16 grid gap-4 border-t border-border-custom pt-10 lg:grid-cols-12 lg:gap-16">
          <h3 className="font-editorial text-3xl leading-tight text-text-primary lg:col-span-4">New on the team: Nikunj</h3>
          <div className="space-y-4 text-base leading-relaxed text-text-secondary lg:col-span-8">
            <p>
              Nikunj is a Salesforce developer with nearly three years of experience designing and shipping scalable CRM solutions across Sales Cloud
              and Service Cloud: custom applications and interfaces, automated workflows and integrations with external systems.
            </p>
            <p>
              The toolkit covers Apex, Lightning Web Components, Aura, Flows, Triggers, SOQL, REST APIs, Data Cloud and Einstein Prompt Builder. The
              aim is clean, maintainable work that solves a real business problem, with clear communication and on-time delivery.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
