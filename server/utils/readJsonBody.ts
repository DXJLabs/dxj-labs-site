interface NodeEventLike {
  node?: {
    req?: AsyncIterable<Buffer | string | Uint8Array>;
  };
}

export async function readJsonBody<T extends Record<string, unknown>>(
  event: NodeEventLike,
): Promise<Partial<T>> {
  const req = event.node?.req;
  if (!req) return {};

  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : Buffer.from(chunk));
  }
  const raw = Buffer.concat(chunks).toString("utf8").trim();
  if (!raw) return {};

  try {
    const parsed: unknown = JSON.parse(raw);
    if (parsed && typeof parsed === "object") {
      return parsed as Partial<T>;
    }
    return {};
  } catch {
    return {};
  }
}
