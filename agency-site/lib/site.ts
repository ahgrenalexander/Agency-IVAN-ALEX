export const site = {
  name: "ALEX IVAN",
  tagline: "Performance marketing · Meta & Google Ads",
  description:
    "Performance marketing agency. Meta Ads, Google Ads, creative, and analytics built around revenue and pipeline — not vanity metrics.",
  email: "hello@alexivan.agency",
  locale: "en_US",
} as const;

/** Top-level routes (used in mobile sheet and as fallbacks). */
export const mainNav = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/process", label: "Process" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const serviceNav = [
  {
    href: "/services",
    title: "All services",
    description: "Capabilities, ways of working, and engagement models.",
  },
  {
    href: "/services/meta-ads",
    title: "Meta Ads",
    description: "Facebook & Instagram: prospecting, retargeting, catalog.",
  },
  {
    href: "/services/google-ads",
    title: "Google Ads",
    description: "Search, Performance Max, Shopping, and YouTube.",
  },
] as const;
