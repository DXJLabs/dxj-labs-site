import type { H3Event } from "h3";
import { nebiusService } from "~/server/services/nebius";
import { readJsonBody } from "~/server/utils/readJsonBody";

interface QaRequestBody extends Record<string, unknown> {
  question?: unknown;
}

export default defineEventHandler(async (event: H3Event) => {
  const body = await readJsonBody<QaRequestBody>(event);
  const question = typeof body.question === "string" ? body.question.trim() : "";

  if (!question) {
    return new Response(JSON.stringify({ error: "Question is required." }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  return await nebiusService.answerInvestorQuestion({ question });
});
