export interface InvestorQaInput {
  question: string;
}

export interface InvestorQaResult {
  answer: string;
  source: string;
  mode: "preview";
}

export interface FeedbackTriageInput {
  product: "Growhaven" | "Vinss";
  text: string;
}

export type FeedbackCategory = "Bug" | "Question" | "Idea";

export interface FeedbackTriageResult {
  product: "Growhaven" | "Vinss";
  category: FeedbackCategory;
  personalData: "Removed";
  mode: "preview";
}

export interface NebiusService {
  readonly isConfigured: boolean;
  answerInvestorQuestion(input: InvestorQaInput): Promise<InvestorQaResult>;
  triageFeedback(input: FeedbackTriageInput): Promise<FeedbackTriageResult>;
}

/**
 * Preview implementation for OfficeAI server routes.
 *
 * Integration seam for Nebius Token Factory (OpenAI-compatible endpoint):
 * - Set NEBIUS_API_KEY (and optionally NEBIUS_BASE_URL, defaulting to
 *   https://api.studio.nebius.com/v1) in server environment variables.
 * - Replace the deterministic handlers below with calls to Nemotron 3.5
 *   Super VL (Investor Relations) and Nemotron 3.5 Lightning (User Feedback)
 *   once live agent runs are enabled.
 */
class PreviewNebiusService implements NebiusService {
  public get isConfigured(): boolean {
    return Boolean(process.env.NEBIUS_API_KEY);
  }

  public async answerInvestorQuestion(input: InvestorQaInput): Promise<InvestorQaResult> {
    const q = input.question.toLowerCase();

    if (q.includes("vinss")) {
      return {
        answer: "Vinss recorded 4 events and 16 contract addresses on Starknet Sepolia.",
        source: "Source: Starknet Sepolia · Oct 30 – Nov 1, 2026",
        mode: "preview",
      };
    }

    if (q.includes("token")) {
      return {
        answer:
          "Growhaven uses GROW on Gno.land Onyx and TGROW on Stellar Testnet. No token is recorded for Vinss.",
        source: "Source: Gno.land Onyx · Stellar Testnet",
        mode: "preview",
      };
    }

    if (q.includes("growhaven") || q.includes("active")) {
      return {
        answer:
          "Growhaven recorded 65 invocations, 76 events and 9 accounts on Stellar Testnet, and Farms #1 & #5 on Gno.land Onyx.",
        source: "Source: Stellar Testnet · Gno.land Onyx",
        mode: "preview",
      };
    }

    return {
      answer: "This preview only answers questions about the public Growhaven and Vinss metrics.",
      source: "Preview — static responses",
      mode: "preview",
    };
  }

  public async triageFeedback(input: FeedbackTriageInput): Promise<FeedbackTriageResult> {
    const text = input.text.trim();
    let category: FeedbackCategory = "Idea";
    if (/bug|broken|error|crash|unresponsive/i.test(text)) {
      category = "Bug";
    } else if (/\?|how|what/i.test(text)) {
      category = "Question";
    }

    return {
      product: input.product,
      category,
      personalData: "Removed",
      mode: "preview",
    };
  }
}

export const nebiusService: NebiusService = new PreviewNebiusService();
