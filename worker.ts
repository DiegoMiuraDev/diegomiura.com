import { agentEnvFrom, allowRequest, answerChat } from "./server/chat.ts";
import { MAX_BODY_BYTES } from "./server/guard.ts";

export interface Env {
  ASSETS: Fetcher;
  AI_API_KEY?: string;
  AI_BASE_URL?: string;
  AI_MODEL?: string;
}

const API_HEADERS = {
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
};

function json(data: unknown, status: number) {
  return Response.json(data, { status, headers: API_HEADERS });
}

function isAllowedBrowserPost(request: Request): boolean {
  if (request.method !== "POST") return false;

  const contentType = request.headers.get("Content-Type") ?? "";
  if (!contentType.toLowerCase().startsWith("application/json")) return false;

  const fetchSite = request.headers.get("Sec-Fetch-Site");
  if (fetchSite && fetchSite !== "same-origin") return false;

  const origin = request.headers.get("Origin");
  if (!origin) return false;
  try {
    return new URL(origin).host === new URL(request.url).host;
  } catch {
    return false;
  }
}

async function readBoundedText(request: Request, maxBytes: number): Promise<string | null> {
  const declared = Number(request.headers.get("Content-Length") ?? "0");
  if (Number.isFinite(declared) && declared > maxBytes) return null;
  if (!request.body) return "";

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;

  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel();
        return null;
      }
      chunks.push(value);
    }
  } catch {
    return null;
  }

  const merged = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(merged);
}

async function handleChat(request: Request, env: Env) {
  if (!isAllowedBrowserPost(request)) {
    return new Response(null, { status: 403, headers: API_HEADERS });
  }

  if (!allowRequest(request.headers.get("CF-Connecting-IP") ?? "unknown")) {
    return json({ error: "rate" }, 429);
  }

  const raw = await readBoundedText(request, MAX_BODY_BYTES);
  if (raw === null) return json({ error: "invalid" }, 400);

  let body: unknown;
  try {
    body = raw ? JSON.parse(raw) : null;
  } catch {
    return json({ error: "invalid" }, 400);
  }

  const result = await answerChat(
    agentEnvFrom({
      AI_API_KEY: env.AI_API_KEY,
      AI_BASE_URL: env.AI_BASE_URL,
      AI_MODEL: env.AI_MODEL,
    }),
    body,
  );
  return json(
    result.answer
      ? {
          reply: result.answer.reply,
          section: result.answer.section,
          resume: result.answer.resume === true,
        }
      : { error: result.error },
    result.status,
  );
}

export default {
  fetch(request: Request, env: Env) {
    if (new URL(request.url).pathname === "/api/chat") return handleChat(request, env);
    return env.ASSETS.fetch(request);
  },
};
