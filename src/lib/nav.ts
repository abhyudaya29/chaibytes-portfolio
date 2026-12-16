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
    ],
  },
  {
    key: "work",
    label: "Work",
    sections: ["work"],
    links: [
      { label: "Vaidya", href: "/products/vaidya", hint: "AI voice receptionist" },
      { label: "TrueSkin", href: "/products/trueskin", hint: "Camera-based clinical pre-screening" },
      { label: "RayTalk", href: "https://talky.raysuite.ai/login", hint: "Omnichannel customer engagement", external: true },
      { label: "RayTarget", href: "https://raysuite.ai/fastlogin?r=UkFZVEFSR0VU", hint: "Marketing creative automation", external: true },
      { label: "Lab", href: "/lab", hint: "The AI workflow console" },
    ],
  },
  { key: "process", label: "Process", href: "#process", sections: ["process"] },
  { key: "engagement", label: "Engagement", href: "#engagement", sections: ["engagement"] },
  {
    key: "company",
    label: "Company",
    sections: ["about", "stack", "proof", "faq"],
    links: [
      { label: "About", href: "#about", hint: "The team and where we have shipped" },
      { label: "Tech stack", href: "#stack", hint: "What we build with" },
      { label: "Client notes", href: "#proof", hint: "What clients say" },
      { label: "FAQ", href: "#faq", hint: "Before you write to us" },
      { label: "Blog", href: "/blog", hint: "Engineering notes" },
    ],
  },
];

export const AVAILABILITY = "Taking on new projects";
