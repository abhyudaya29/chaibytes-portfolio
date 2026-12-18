import Image from "next/image";
import { CLIENT_SITES } from "@/lib/work";
import { wrap } from "./SectionHead";

// `plate` is each artwork's own background colour, so no logo gets recoloured or boxed twice.
// `size` is the intrinsic size of the file in /public/logos.
const LOGOS: Record<string, { file: string; plate: string; size: [number, number] }> = {
  "SaptTech Labs": { file: "sapttech", plate: "#141414", size: [329, 179] },
  Arahasoft: { file: "arahasoft", plate: "#ffffff", size: [276, 237] },
  "Mind’in by Venika Singhal": { file: "venika", plate: "#ffffff", size: [480, 204] },
  "Dr. Avani Ratan": { file: "avani", plate: "#1b0931", size: [273, 240] },
  Ankahee: { file: "ankahee", plate: "#fefefe", size: [247, 240] },
  "Basic Guru Classes": { file: "basicguru", plate: "#062440", size: [284, 118] },
  FlowNext: { file: "flownext", plate: "#000000", size: [480, 127] },
  "Mind Magnificence": { file: "mindmagnificence", plate: "#fefefe", size: [244, 240] },
};

// Names and links come from the previous TrustedClients section.
const COMPANIES: { name: string; url: string | null; role: "Partner" | "Client" }[] = [
  { name: "SaptTech Labs", url: "https://sapttechlabs.com", role: "Partner" },
  { name: "Arahasoft", url: "https://arahasoft.com", role: "Partner" },
  ...CLIENT_SITES.map((c) => ({ name: c.name, url: c.url, role: "Client" as const })),
  { name: "Mind Magnificence", url: null, role: "Client" },
];

export default function Partners() {
  return (
    <section aria-labelledby="partners-title" className="border-t border-border-custom bg-bg-base py-16 md:py-20">
      <div className={wrap}>
        <h2 id="partners-title" className="mb-8 font-editorial text-3xl leading-tight tracking-tight text-text-primary sm:text-4xl">
          Built with and for
        </h2>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-6">
          {COMPANIES.map((c) => {
            const logo = LOGOS[c.name];
            const body = (
              <>
                {logo && (
                  <span
                    className="flex h-28 items-center justify-center rounded-xl border border-border-custom px-5 py-4 transition-[translate,border-color] duration-[220ms] group-hover:border-accent-primary motion-safe:group-hover:-translate-y-0.5"
                    style={{ backgroundColor: logo.plate }}
                  >
                    <Image
                      src={`/logos/${logo.file}.webp`}
                      alt=""
                      width={logo.size[0]}
                      height={logo.size[1]}
                      sizes="200px"
                      className="h-auto max-h-full w-auto max-w-full"
                    />
                  </span>
                )}
                <span className="mt-3 block text-sm font-semibold leading-snug text-text-primary">{c.name}</span>
                <span className="block text-sm text-text-secondary">{c.role}</span>
              </>
            );
            return (
              <li key={c.name}>
                {c.url ? (
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group block rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-4 focus-visible:ring-offset-bg-base"
                  >
                    {body}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  body
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
