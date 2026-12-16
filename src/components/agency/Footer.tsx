import { Github, Linkedin, Twitter } from "lucide-react";
import Wordmark from "@/components/hero/logo/Wordmark";
import { CupImage, LockupFrame } from "@/components/hero/logo/Lockup";
import { PERSONAL_INFO } from "@/lib/constants";
import { NAV } from "@/lib/nav";
import { wrap } from "./SectionHead";

const SOCIALS = [
  { icon: Github, href: PERSONAL_INFO.github, label: "GitHub" },
  { icon: Linkedin, href: PERSONAL_INFO.linkedin, label: "LinkedIn" },
  { icon: Twitter, href: PERSONAL_INFO.twitter, label: "X (Twitter)" },
];
const link = "whitespace-nowrap rounded-sm text-sm text-text-secondary outline-none transition-colors duration-[180ms] hover:text-text-primary focus-visible:ring-2 focus-visible:ring-accent-primary";

export default function Footer() {
  const groups = NAV.filter((g) => g.links);
  return (
    <footer className="border-t border-border-custom bg-bg-base py-16">
      <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <div className="[--h:2.4rem]" role="img" aria-label="ChaiBytes">
            <LockupFrame cup={<CupImage sizes="48px" />} word={<Wordmark />} />
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-text-secondary">
            An AI product studio in Delhi, building practical AI agents, voice systems, automation platforms and SaaS for real business problems.
          </p>
          <ul className="mt-6 flex gap-3">
            {SOCIALS.map(({ icon: Icon, href, label }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${label} (opens in a new tab)`}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-border-custom text-text-secondary outline-none transition-colors duration-[180ms] hover:border-accent-primary hover:text-text-primary focus-visible:ring-2 focus-visible:ring-accent-primary"
                >
                  <Icon className="size-4" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer" className="grid gap-8 sm:grid-cols-3 lg:col-span-7">
          {groups.map((g) => (
            <div key={g.key}>
              <p className="font-mono text-sm text-text-primary">{g.label}</p>
              <ul className="mt-4 space-y-2.5">
                {g.links!.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href.startsWith("#") ? `/${l.href}` : l.href}
                      {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})}
                      className={link}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className={`${wrap} mt-14 flex flex-col gap-2 border-t border-border-custom pt-6 text-sm text-text-secondary sm:flex-row sm:justify-between`}>
        <p>© {new Date().getFullYear()} ChaiBytes</p>
        <p>Delhi, India · IST (UTC+5:30)</p>
      </div>
    </footer>
  );
}
