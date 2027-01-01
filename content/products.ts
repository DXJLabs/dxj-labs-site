export type TagTone = "default" | "p" | "c" | "g" | "soon";

export interface ProductTag {
  label: string;
  tone?: TagTone;
}

export interface ProductCard {
  slug: string;
  name: string;
  cardTitle: string;
  description: string;
  tags: ProductTag[];
  image: string;
  imageAlt: string;
  mediaKind: "photo" | "panel";
  panelBg?: string;
  panelWide?: boolean;
  caseStudyPath?: string;
  externalUrl?: string;
  externalHost?: string;
  pendingCaseStudy?: boolean;
}

export interface CaseStudyFact {
  label: string;
  value: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  tags: ProductTag[];
  image: string;
  imageAlt: string;
  url: string;
  host: string;
  problem: string;
  built: string;
  status: string;
  facts: CaseStudyFact[];
}

export const PRODUCTS: ProductCard[] = [
  {
    slug: "growhaven",
    name: "Growhaven",
    cardTitle: "Growhaven – a multiplayer farming world",
    description:
      "Shared online worlds often feel disposable. Growhaven lets players grow a homestead together, with farms and progress recorded on-chain.",
    tags: [
      { label: "Multiplayer game", tone: "p" },
      { label: "Stellar Testnet", tone: "c" },
      { label: "Gno.land Onyx", tone: "g" },
    ],
    image: "/images/growhaven.webp",
    imageAlt: "Growhaven landing page",
    mediaKind: "photo",
    caseStudyPath: "/products/growhaven",
    externalUrl: "https://growhaven-pi.vercel.app",
    externalHost: "growhaven-pi.vercel.app",
  },
  {
    slug: "vinss",
    name: "Vinss",
    cardTitle: "Vinss – a private deal room on Starknet",
    description:
      "Public chains expose deal terms to everyone. Vinss keeps negotiation and settlement inside a private room.",
    tags: [
      { label: "Private deal room", tone: "p" },
      { label: "Starknet Sepolia", tone: "c" },
    ],
    image: "/images/vinss.webp",
    imageAlt: "Vinss private deal room",
    mediaKind: "photo",
    caseStudyPath: "/products/vinss",
    externalUrl: "https://vinss-nu.vercel.app",
    externalHost: "vinss-nu.vercel.app",
  },
  {
    slug: "carel",
    name: "Carel",
    cardTitle: "Carel",
    description: "DeFi & zero-knowledge protocol",
    tags: [{ label: "DeFi" }, { label: "Starknet Sepolia" }],
    image: "/images/carel.webp",
    imageAlt: "Carel protocol interface",
    mediaKind: "photo",
    externalUrl: "https://carel-protocol.vercel.app",
    externalHost: "carel-protocol.vercel.app",
    pendingCaseStudy: true,
  },
  {
    slug: "rwai",
    name: "RWAI",
    cardTitle: "RWAI",
    description: "AI & real-world assets",
    tags: [{ label: "AI & RWA" }, { label: "Mantle Sepolia" }],
    image: "/images/rwai.webp",
    imageAlt: "RWAI protocol interface",
    mediaKind: "photo",
    externalUrl: "https://rwai-theta.vercel.app",
    externalHost: "rwai-theta.vercel.app",
    pendingCaseStudy: true,
  },
  {
    slug: "chainestate",
    name: "ChainEstate",
    cardTitle: "ChainEstate",
    description: "On-chain property infrastructure",
    tags: [{ label: "Property" }, { label: "Arbitrum Sepolia" }],
    image: "/images/chainestate-logo.webp",
    imageAlt: "ChainEstate logo",
    mediaKind: "panel",
    panelBg: "#080810",
    panelWide: true,
    pendingCaseStudy: true,
  },
  {
    slug: "aegis",
    name: "AEGIS",
    cardTitle: "AEGIS",
    description: "Security protocol",
    tags: [{ label: "Soon", tone: "soon" }, { label: "Security" }],
    image: "/images/aegis-logo.webp",
    imageAlt: "AEGIS logo",
    mediaKind: "panel",
    pendingCaseStudy: true,
  },
];

export const CASE_STUDIES: Record<string, CaseStudy> = {
  growhaven: {
    slug: "growhaven",
    title: "Growhaven",
    subtitle: "A multiplayer farming world where players grow a homestead together.",
    tags: [
      { label: "Multiplayer game", tone: "p" },
      { label: "Stellar Testnet", tone: "c" },
      { label: "Gno.land Onyx", tone: "g" },
    ],
    image: "/images/growhaven.webp",
    imageAlt: "Growhaven landing page",
    url: "https://growhaven-pi.vercel.app",
    host: "growhaven-pi.vercel.app",
    problem:
      "Shared online worlds often feel empty and disposable: progress lives on one server, and players have little lasting stake in the place they build.",
    built:
      "Growhaven is a multiplayer farming world. Players grow a homestead, master a trade and explore a village shaped by the people in it. Activity is recorded on Stellar Testnet, while farms and the GROW token live on Gno.land Onyx.",
    status: "Live on public test networks.",
    facts: [
      {
        label: "Stellar Testnet · Dec 27–28, 2026",
        value: "65 invocations · 76 events · 9 accounts",
      },
      {
        label: "Gno.land Onyx",
        value: "Farms #1 & #5 · GROW / TGROW",
      },
    ],
  },
  vinss: {
    slug: "vinss",
    title: "Vinss",
    subtitle: "A private deal room for negotiating and settling agreements.",
    tags: [
      { label: "Private deal room", tone: "p" },
      { label: "Starknet Sepolia", tone: "c" },
    ],
    image: "/images/vinss.webp",
    imageAlt: "Vinss private deal room",
    url: "https://vinss-nu.vercel.app",
    host: "vinss-nu.vercel.app",
    problem:
      "On public chains, deal terms, counterparties and settlement details are visible to everyone, which makes sensitive negotiations impractical.",
    built:
      "Vinss keeps conversation, structured offers and deal context inside a private room, and is built to carry an accepted agreement through review, settlement and verifiable evidence.",
    status: "Live on a public test network.",
    facts: [
      {
        label: "Starknet Sepolia · Oct 30 – Nov 1, 2026",
        value: "4 events · 16 contracts",
      },
    ],
  },
};
