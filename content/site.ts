export interface NavItem {
  label: string;
  to: string;
  key: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  bullets: string[];
  ctaLabel: string;
  ctaTo: string;
}

export interface FocusArea {
  title: string;
  description: string;
  linkLabel: string;
  to: string;
}

export interface TeamRole {
  role: string;
  summary: string;
}

export interface FooterLink {
  label: string;
  to?: string;
  href?: string;
  external?: boolean;
  status?: string;
}

export const SITE = {
  name: "DXJ Labs",
  fullName: "DXJ Labs (Dropxjungler Labs)",
  tagline: "We find the problem first. Then we build.",
  eyebrow: "Independent product studio",
  lead: "DXJ Labs (Dropxjungler Labs) is an independent product studio building DeFi, privacy and on-chain products — from multiplayer worlds to private deal rooms.",
  githubOrgUrl: "https://github.com/DXJLabs",
  githubOrgLabel: "github.com/DXJLabs",
  githubFounderUrl: "https://github.com/ntfound-dev",
  githubFounderLabel: "github.com/ntfound-dev",
  email: "dxjlabs@gmail.com",
  emailHref: "mailto:dxjlabs@gmail.com",
  copyright: "© 2027 DXJ Labs",
} as const;

export const FOOTER_STUDIO_LINKS: FooterLink[] = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "OfficeAI", to: "/office-ai", status: "in build" },
  { label: "Contact", to: "/contact" },
];

export const FOOTER_PRODUCT_LINKS: FooterLink[] = [
  { label: "Growhaven", href: "https://growhaven-pi.vercel.app", external: true },
  { label: "Vinss", href: "https://vinss-nu.vercel.app", external: true },
  { label: "Carel", href: "https://carel-protocol.vercel.app", external: true },
  { label: "RWAI", href: "https://rwai-theta.vercel.app", external: true },
  { label: "ChainEstate", status: "soon" },
  { label: "AEGIS", status: "soon" },
];

export const FOOTER_CONNECT_LINKS: FooterLink[] = [
  { label: "Email", href: SITE.emailHref },
  { label: "GitHub", href: SITE.githubOrgUrl, external: true },
];

export const NAV_ITEMS: NavItem[] = [
  { label: "Products", to: "/#products", key: "products" },
  { label: "About", to: "/about", key: "about" },
  { label: "OfficeAI", to: "/office-ai", key: "office-ai" },
];

export const SHIPPING_NETWORKS: string[] = [
  "Stellar",
  "Gno.land",
  "Starknet",
  "Mantle",
  "Arbitrum",
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQ: FaqItem[] = [
  {
    question: "What does DXJ Labs build?",
    answer:
      "DXJ Labs builds DeFi, privacy and on-chain products, from multiplayer worlds to private deal rooms.",
  },
  {
    question: "Are the products live?",
    answer:
      "Growhaven, Vinss, Carel, RWAI and ChainEstate are live on public test networks. AEGIS is coming soon.",
  },
  {
    question: "What is OfficeAI?",
    answer:
      "OfficeAI is our internal AI workspace, still in build. It organizes investor metrics, user feedback and grant research, and a person reviews each output before it is used.",
  },
  {
    question: "How do you pick problems?",
    answer:
      "We start with a concrete problem, such as how players share a world or how two parties settle a deal privately, and build the product around it.",
  },
  {
    question: "How can I work with you?",
    answer: "Email dxjlabs@gmail.com with a partnership, a product question, or feedback.",
  },
];

export const STATEMENT_TEXT =
  "We start with a concrete problem — how players share a world, how two parties settle a deal privately — and build the product around it. Growhaven, Vinss, Carel, RWAI and ChainEstate are live on public test networks.";

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Problem",
    subtitle: "Find the problem first",
    description:
      "We start from a concrete problem and who has it, before choosing a chain or writing contracts.",
    bullets: [
      "Who has the problem",
      "Why existing tools fall short",
      "What a good outcome looks like",
    ],
    ctaLabel: "About the studio",
    ctaTo: "/about",
  },
  {
    number: "02",
    title: "Prototype",
    subtitle: "Build a working version",
    description: "We build a working version early so the idea can be tried, not just described.",
    bullets: [
      "Core flow working end to end",
      "Contracts on a public test network",
      "Interface people can click through",
    ],
    ctaLabel: "See our products",
    ctaTo: "/#products",
  },
  {
    number: "03",
    title: "Ship",
    subtitle: "Release, then look after it",
    description: "We ship to public test networks and keep track of what happens after launch.",
    bullets: [
      "Public testnet deployment",
      "On-chain activity recorded openly",
      "OfficeAI to organize metrics and feedback",
    ],
    ctaLabel: "Open OfficeAI",
    ctaTo: "/office-ai",
  },
];

export const FOCUS_AREAS: FocusArea[] = [
  {
    title: "DeFi protocols",
    description:
      "On-chain finance products, from farming mechanics to token flows recorded on public networks.",
    linkLabel: "See products",
    to: "/#products",
  },
  {
    title: "Privacy and deal rooms",
    description:
      "Private rooms where counterparties negotiate and settle without exposing terms to the public chain.",
    linkLabel: "See Vinss",
    to: "/products/vinss",
  },
  {
    title: "On-chain games",
    description: "Multiplayer worlds where progress and ownership are recorded on-chain.",
    linkLabel: "See Growhaven",
    to: "/products/growhaven",
  },
  {
    title: "AI operations",
    description:
      "OfficeAI, an internal AI workspace in build for metrics, feedback and grant research, with every output reviewed by a person.",
    linkLabel: "See OfficeAI",
    to: "/office-ai",
  },
];

export const TEAM_ROLES: TeamRole[] = [
  {
    role: "Founder",
    summary: "Sets the studio's direction and product priorities.",
  },
  {
    role: "Co-founder",
    summary: "Leads product building alongside the Founder.",
  },
  {
    role: "Advisor",
    summary: "Advises on ecosystem relationships and grants.",
  },
];
