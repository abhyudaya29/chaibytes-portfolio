/** Single source for header, mobile sheet and footer. `#x` hrefs are section anchors on the home page. */
export type NavLink = { label: string; href: string; hint?: string; external?: boolean };
export type NavGroup = { key: string; label: string; href?: string; links?: NavLink[]; sections: string[] };

export const NAV: NavGroup[] = [
  {
    key: "services",
    label: "Services",
    sections: ["services"],
    links: [
      { label: "Voice agents", href: "#service-voice", hint: "Calls answered, appointments booked" },
      { label: "MVP & SaaS", href: "#service-mvp", hint: "Zero to launch-ready product" },
      { label: "Agentic workflows", href: "#service-agents", hint: "Busywork handed to agents" },
      { label: "Search visibility", href: "#service-search", hint: "Be cited by AI search" },
      { label: "Clinic portals", href: "#service-clinic", hint: "Queues, records, dashboards" },
      { label: "Backend & APIs", href: "#service-backend", hint: "Real-time and high concurrency" },
      { label: "Salesforce", href: "#service-salesforce", hint: "CRM builds and automation" },
    ],
  },
  {
    key: "work",
    label: "Work",
    sections: ["work"],
    links: [
      { label: "Client sites", href: "#client-work", hint: "Websites live today" },
      { label: "Prototypes", href: "#prototypes", hint: "Design concepts you can click" },
      { label: "Vaidya", href: "/products/vaidya", hint: "AI voice receptionist" },
      { label: "TrueSkin", href: "/products/trueskin", hint: "Camera-based clinical pre-screening" },
      { label: "Lab", href: "/lab", hint: "The AI workflow console" },
    ],
  },
  { key: "process", label: "Process", href: "#process", sections: ["process"] },
  { key: "engagement", label: "Engagement", href: "#engagement", sections: ["engagement"] },
  {
    key: "company",
    label: "Company",
    sections: ["about", "proof", "faq"],
    links: [
      { label: "About", href: "#about", hint: "The people who build it" },
      { label: "Client notes", href: "#proof", hint: "What clients say" },
      { label: "FAQ", href: "#faq", hint: "Before you write to us" },
      { label: "Blog", href: "/blog", hint: "Engineering notes" },
    ],
  },
];

export const AVAILABILITY = "Taking on new projects";

const group = (key: string) => NAV.find((g) => g.key === key)!;

/** The header bar: one flat row of links. Only Products opens a panel. NAV above still feeds the footer. */
export const HEADER_NAV: NavGroup[] = [
  { key: "services", label: "Services", href: "#services", sections: ["services"] },
  { key: "work", label: "Work", href: "#work", sections: ["work"] },
  { key: "products", label: "Products", sections: [], links: group("work").links!.filter((l) => !l.href.startsWith("#")) },
  group("process"),
  group("engagement"),
  { key: "blog", label: "Blog", href: "/blog", sections: ["blog"] },
];
