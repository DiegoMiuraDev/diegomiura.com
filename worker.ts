import { agentEnvFrom, allowRequest, answerChat } from "./server/chat.ts";

export interface Env {
  ASSETS: Fetcher;
  AI_API_KEY?: string;
  AI_BASE_URL?: string;
  AI_MODEL?: string;
}

function json(data: unknown, status: number) {
  return Response.json(data, { status });
}

function sameOrigin(request: Request) {
  const origin = request.headers.get("Origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === new URL(request.url).host;
  } catch {
    return false;
  }
}

async function handleChat(request: Request, env: Env) {
  if (request.method !== "POST" || !sameOrigin(request)) {
    return new Response(null, { status: 403 });
  }

  if (!allowRequest(request.headers.get("CF-Connecting-IP") ?? "unknown")) {
    return json({ error: "rate" }, 429);
  }

  const raw = await request.text();
  if (raw.length > 20_000) return json({ error: "invalid" }, 400);

  let body: unknown;
  try {
    body = raw ? JSON.parse(raw) : null;
  } catch {
    return json({ error: "invalid" }, 400);
  }

  const result = await answerChat(
    agentEnvFrom({ AI_API_KEY: env.AI_API_KEY, AI_BASE_URL: env.AI_BASE_URL, AI_MODEL: env.AI_MODEL }),
    body,
  );
  return json(
    result.answer
      ? { reply: result.answer.reply, section: result.answer.section }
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
