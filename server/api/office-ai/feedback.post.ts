import type { H3Event } from "h3";
import { nebiusService } from "~/server/services/nebius";
import { readJsonBody } from "~/server/utils/readJsonBody";

interface FeedbackRequestBody extends Record<string, unknown> {
  product?: unknown;
  text?: unknown;
}

export default defineEventHandler(async (event: H3Event) => {
  const body = await readJsonBody<FeedbackRequestBody>(event);
  const product = body.product === "Vinss" ? "Vinss" : "Growhaven";
  const text = typeof body.text === "string" ? body.text.trim() : "";

  return await nebiusService.triageFeedback({ product, text });
});
