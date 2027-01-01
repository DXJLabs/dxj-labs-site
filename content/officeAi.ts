export type OfficeAiTabKey = "overview" | "metrics" | "feedback" | "ledger" | "console";

export interface OfficeAiTab {
  key: OfficeAiTabKey;
  label: string;
}

export interface PlannedAiRole {
  number: string;
  name: string;
  description: string;
  status: string;
}

export interface MetricStat {
  value: string;
  label: string;
  small?: boolean;
}

export interface MetricNetwork {
  network: string;
  period?: string;
  stats: MetricStat[];
}

export interface ProductMetricsGroup {
  name: string;
  subtitle: string;
  url: string;
  host: string;
  networks: MetricNetwork[];
}

export interface SampleIssue {
  id: string;
  title: string;
  meta: string;
  status: string;
}

export interface LedgerEntry {
  date: string;
  role: string;
  scope: string;
  action: string;
  model: string;
  tokens: string;
  costUsd: number;
  status: string;
}

export interface ApprovalItem {
  id: string;
  scopeLabel: string;
  badge: string;
  title: string;
  description: string;
}

export const OFFICE_AI_TABS: OfficeAiTab[] = [
  { key: "overview", label: "Overview / Roles" },
  { key: "metrics", label: "Investor Metrics & Q&A" },
  { key: "feedback", label: "Feedback Intake" },
  { key: "ledger", label: "Work Ledger" },
  { key: "console", label: "Console" },
];

export const OFFICE_AI_HIGHLIGHTS = [
  {
    title: "Investor metrics",
    description: "Public testnet figures, labeled by network.",
  },
  {
    title: "User feedback",
    description: "Feedback grouped into issues for review.",
  },
  {
    title: "Grant research",
    description: "Draft research kept private until reviewed.",
  },
] as const;

export const PLANNED_ROLES: PlannedAiRole[] = [
  {
    number: "01",
    name: "Investor Relations",
    description: "Organizes public on-chain metrics and answers questions with cited sources.",
    status: "In build",
  },
  {
    number: "02",
    name: "User Feedback",
    description: "Removes personal data from feedback, classifies it and groups it into issues.",
    status: "In build",
  },
  {
    number: "03",
    name: "Grants Strategist",
    description: "Researches ecosystem grants and prepares drafts for review.",
    status: "In build",
  },
  {
    number: "04",
    name: "Founder Assistant",
    description: "Prepares a private briefing of what changed across products.",
    status: "In build",
  },
];

export const INVESTOR_METRICS: ProductMetricsGroup[] = [
  {
    name: "Growhaven",
    subtitle: "Multiplayer farming world",
    url: "https://growhaven-pi.vercel.app",
    host: "growhaven-pi.vercel.app",
    networks: [
      {
        network: "Stellar Testnet",
        period: "Dec 27–28, 2026",
        stats: [
          { value: "65", label: "Invocations" },
          { value: "76", label: "Events" },
          { value: "9", label: "Accounts" },
        ],
      },
      {
        network: "Gno.land Onyx",
        stats: [
          { value: "Farms #1 & #5", label: "Farms claimed", small: true },
          { value: "GROW / TGROW", label: "Tokens", small: true },
        ],
      },
    ],
  },
  {
    name: "Vinss",
    subtitle: "Private deal room",
    url: "https://vinss-nu.vercel.app",
    host: "vinss-nu.vercel.app",
    networks: [
      {
        network: "Starknet Sepolia",
        period: "Oct 30 – Nov 1, 2026",
        stats: [
          { value: "4", label: "Events" },
          { value: "16", label: "Recorded contract addresses" },
        ],
      },
    ],
  },
];

export const PRESET_QUESTIONS: string[] = [
  "How active is Growhaven?",
  "What on-chain activity does Vinss have?",
  "Which products have a token?",
];

export const SAMPLE_ISSUES: SampleIssue[] = [
  {
    id: "S-104",
    title: "Farm harvest button unresponsive on mobile",
    meta: "Growhaven · Bug",
    status: "In review",
  },
  {
    id: "S-103",
    title: "Clearer explanation of private invites",
    meta: "Vinss · Idea",
    status: "In review",
  },
  {
    id: "S-102",
    title: "Question about GROW token utility",
    meta: "Growhaven · Question",
    status: "Answered",
  },
];

export const LEDGER_ENTRIES: LedgerEntry[] = [
  {
    date: "Sample",
    role: "Investor Relations",
    scope: "Growhaven",
    action: "Metrics note from chain snapshot",
    model: "Nemotron 3.5 Super VL",
    tokens: "3,120",
    costUsd: 0.0024,
    status: "Sample",
  },
  {
    date: "Sample",
    role: "User Feedback",
    scope: "Vinss",
    action: "Grouped feedback into issues",
    model: "Nemotron 3.5 Lightning",
    tokens: "1,480",
    costUsd: 0.0003,
    status: "Sample",
  },
  {
    date: "Sample",
    role: "Grants Strategist",
    scope: "Private draft",
    action: "Grant research summary",
    model: "Nemotron 3.5 Super VL",
    tokens: "2,360",
    costUsd: 0.0018,
    status: "Sample",
  },
];

export function formatUsd(amount: number): string {
  return `$${amount.toFixed(4)}`;
}

export const LEDGER_TOTAL_USD: number = Number(
  LEDGER_ENTRIES.reduce((sum, row) => sum + row.costUsd, 0).toFixed(4),
);

export const LEDGER_BREAKDOWN: string =
  "= " + LEDGER_ENTRIES.map((row) => formatUsd(row.costUsd)).join(" + ");

export const APPROVAL_QUEUE: ApprovalItem[] = [
  {
    id: "grant-draft",
    scopeLabel: "Grants Strategist · Private",
    badge: "Sample — preview",
    title: "Growhaven grant draft",
    description: "Draft application prepared for review. It stays private until a person decides.",
  },
  {
    id: "escalated-bug",
    scopeLabel: "User Feedback · Private",
    badge: "Sample — preview",
    title: "Escalated bug report",
    description: "A report flagged for a person to decide whether it is prioritized.",
  },
];
