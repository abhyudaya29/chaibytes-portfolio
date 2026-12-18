/** Client sites and design prototypes. Images in /public/work are screenshots of each link. */
export type ClientSite = { name: string; about: string; url: string; image: string };

export const CLIENT_SITES: ClientSite[] = [
  { name: "Mind’in by Venika Singhal", about: "Therapy practice site with individual, couples and family services, and session booking.", url: "https://www.venikasinghal.com/", image: "/work/venika.webp" },
  { name: "Dr. Avani Ratan", about: "Clinical psychologist’s site covering approach, services and appointment booking.", url: "https://www.dravaniratan.com/", image: "/work/avani.webp" },
  { name: "Ankahee", about: "Online therapy and counselling across India, with booking and pricing.", url: "https://www.ankahee.in/", image: "/work/ankahee.webp" },
  { name: "Basic Guru Classes", about: "Coaching for classes VII to XII: courses, results and demo class sign-up.", url: "https://www.basicguruclasses.in/", image: "/work/basicguru.webp" },
  { name: "FlowNext", about: "AI platform that connects creators with brands and collaborators.", url: "https://flownextai.in/", image: "/work/flownext.webp" },
];

const phone = (name: string, url: string, slug: string) => ({ name, url, image: `/work/proto-${slug}.webp` });

export const PHONE_PROTOTYPES = [
  phone("Ankahee, calm", "https://stitch.withgoogle.com/preview/15085783537528487118?node-id=570a34212f3349e4b2e3a8b08c4e8d9b", "ankahee-calm"),
  // phone("Ankahee, journal", "https://stitch.withgoogle.com/preview/12249364404044607843?node-id=b123b846cc334cc4ae9f8cb8e97e0b08", "ankahee-journal"),
  phone("Mashwara", "https://stitch.withgoogle.com/preview/7815151346298112313?node-id=7f5039fb48b443f2ac58eee67f5d05f1", "mashwara"),
  phone("Counselling practice", "https://stitch.withgoogle.com/preview/8575034954296933720?node-id=6e683a95f608472188e7a0efb24f7fc8", "counselling"),
  phone("The Happy Mindset", "https://stitch.withgoogle.com/preview/3146725011589569076?node-id=9f1decc96ac940dcac6258843e0d08a8", "happy-mindset"),
];

export const DESKTOP_PROTOTYPE = {
  name: "Mental Health Matters",
  about: "Desktop concept for a clinical psychology practice, built around the client’s path from first contact onward.",
  url: "https://stitch.google.com/preview/17799675729246198159?node-id=81526fe068ae47eaa92740e235a58c80",
  image: "/work/proto-mind-matters.webp",
};
