/* Case studies. Every slot is a PLACEHOLDER until a real project is written up.
   To add one: fill in the fields, set `placeholder: false`, and add media under public/media/work/<slug>/.
   Leave `results` empty unless the figures are real and the client has agreed to publish them. */

export type Vibe = "brutalist" | "neon" | "dreamy";

export type CaseStudy = {
  slug: string;
  placeholder: boolean;
  title: string;
  client: string;
  services: string[];
  vibe: Vibe;
  challenge: string;
  whatWeDid: string[];
  results: { label: string; value: string }[];
  media: { src: string; alt: string; width: number; height: number }[];
};

export const cases: CaseStudy[] = [
  {
    slug: "brand-case-study",
    placeholder: true,
    title: "Brand case study",
    client: "Client to come",
    services: ["Brand and identity"],
    vibe: "brutalist",
    challenge: "The challenge goes here: what the business needed and why it mattered.",
    whatWeDid: ["Step one goes here.", "Step two goes here.", "Step three goes here."],
    results: [],
    media: [],
  },
  {
    slug: "paid-social-case-study",
    placeholder: true,
    title: "Paid social case study",
    client: "Client to come",
    services: ["Paid social and ads", "Content and video"],
    vibe: "neon",
    challenge: "The challenge goes here: what the business needed and why it mattered.",
    whatWeDid: ["Step one goes here.", "Step two goes here.", "Step three goes here."],
    results: [],
    media: [],
  },
  {
    slug: "website-case-study",
    placeholder: true,
    title: "Website case study",
    client: "Client to come",
    services: ["Web and SEO"],
    vibe: "dreamy",
    challenge: "The challenge goes here: what the business needed and why it mattered.",
    whatWeDid: ["Step one goes here.", "Step two goes here.", "Step three goes here."],
    results: [],
    media: [],
  },
];

export const getCase = (slug: string) => cases.find((c) => c.slug === slug);
