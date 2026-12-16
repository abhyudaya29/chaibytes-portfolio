import Image from "next/image";
import { ABOUT_CONTENT } from "@/lib/constants";
import Reveal from "./Reveal";
import SectionHead, { wrap } from "./SectionHead";

// Team and track record are folded in from the old TeamSection and ExperienceSection.
const TEAM = [
  { name: "Abhyudaya Dubey", role: "Founder and lead architect", image: "/abhyudaya.png" },
  { name: "Pradeep Yadav", role: "Core systems engineer and partner", image: "/pradeep.png" },
  { name: "Pratham Sharma", role: "AI and voice agent engineer", image: "/pratham.png" },
  { name: "Divyansh Srivastava", role: "Healthcare AI and backend partner", image: "/divyansh.jpg" },
];
const SHIPPED = [
  { name: "RaySuite AI", what: "RayTarget, RayTalk and RayCRM product engineering", years: "2024 – present" },
  { name: "enerzyAI", what: "Full-stack engineering for an energy infrastructure platform", years: "2023 – 2024" },
  { name: "Nitro Commerce", what: "Frontend scaling and performance for commerce platforms", years: "2022 – 2023" },
  { name: "Innobit Systems", what: "Responsive dashboards and reusable component libraries", years: "2021 – 2022" },
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-border-custom bg-bg-elevated py-24 md:py-32">
      <div className={wrap}>
        <SectionHead id="about-title" kicker="About" title={<>A small studio that owns the whole build.</>}>
          {ABOUT_CONTENT.opening}
        </SectionHead>

        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <h3 className="font-mono text-sm text-text-secondary">The team</h3>
            <ul className="mt-5 divide-y divide-border-custom border-y border-border-custom">
              {TEAM.map((m) => (
                <li key={m.name} className="flex items-center gap-4 py-4">
                  <Image src={m.image} alt="" width={56} height={56} className="size-14 rounded-full border border-border-custom object-cover" />
                  <div>
                    <p className="font-semibold text-text-primary">{m.name}</p>
                    <p className="text-sm text-text-secondary">{m.role}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.08}>
            <h3 className="font-mono text-sm text-text-secondary">Where we have shipped</h3>
            <ul className="mt-5 divide-y divide-border-custom border-y border-border-custom">
              {SHIPPED.map((s) => (
                <li key={s.name} className="py-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <p className="font-semibold text-text-primary">{s.name}</p>
                    <p className="font-mono text-xs text-text-secondary">{s.years}</p>
                  </div>
                  <p className="mt-1 text-sm text-text-secondary">{s.what}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
