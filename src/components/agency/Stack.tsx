import { SKILLS_DATA } from "@/lib/constants";
import Reveal from "./Reveal";
import SectionHead, { wrap } from "./SectionHead";

export default function Stack() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="border-t border-border-custom bg-bg-base py-24 md:py-32">
      <div className={wrap}>
        <SectionHead id="stack-title" kicker="Tech stack" title={<>What we build with.</>}>
          Boring where it should be, sharp where it counts.
        </SectionHead>
        <dl className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {SKILLS_DATA.categories.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.06} className="border-t border-border-custom pt-5">
              <dt className="font-editorial text-2xl text-text-primary">{c.title}</dt>
              <dd className="mt-3">
                <ul className="space-y-1.5 text-sm text-text-secondary">
                  {c.skills.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
