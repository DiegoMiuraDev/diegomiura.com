import { execFile } from "node:child_process";
import type { IncomingMessage, ServerResponse } from "node:http";
import path from "node:path";
import type { Plugin } from "vite";
import { agentEnvFrom, allowRequest, answerChat, type AgentEnv } from "./chat.ts";

function readBody(req: IncomingMessage) {
  return new Promise<string>((resolve, reject) => {
    const chunks: Buffer[] = [];
    let size = 0;
    req.on("data", (chunk: Buffer) => {
      size += chunk.length;
      if (size > 20_000) {
        reject(new Error("too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

function clientIp(req: IncomingMessage) {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.trim()) {
    return forwarded.split(",")[0]?.trim() || "local";
  }
  return req.socket.remoteAddress || "local";
}

function sameOrigin(req: IncomingMessage) {
  const origin = req.headers.origin;
  if (!origin || !req.headers.host) return true;
  try {
    return new URL(origin).host === req.headers.host;
  } catch {
    return false;
  }
}

function onChat(
  env: AgentEnv,
  req: IncomingMessage,
  res: ServerResponse,
  next: (err?: unknown) => void,
) {
  void handleChat(env, req, res, next);
}

async function handleChat(
  env: AgentEnv,
  req: IncomingMessage,
  res: ServerResponse,
  next: (err?: unknown) => void,
) {
    const path = req.url?.split("?")[0];
    if (path !== "/api/chat") {
      next();
      return;
    }

    if (req.method !== "POST" || !sameOrigin(req)) {
      res.statusCode = 403;
      res.end();
      return;
    }

    if (!allowRequest(clientIp(req))) {
      res.statusCode = 429;
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify({ error: "rate" }));
      return;
    }

    try {
      const raw = await readBody(req);
      const result = await answerChat(env, raw ? JSON.parse(raw) : null);
      res.statusCode = result.status;
      res.setHeader("Content-Type", "application/json");
      res.end(
        JSON.stringify(
          result.answer
            ? { reply: result.answer.reply, section: result.answer.section }
            : { error: result.error },
        ),
      );
    } catch {
      res.statusCode = 400;
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify({ error: "invalid" }));
    }
}

export function portfolioAgentPlugin(env: Record<string, string>): Plugin {
  const agentEnv = agentEnvFrom(env);
  return {
    name: "portfolio-agent",
    configureServer(server) {
      server.middlewares.use((req, res, next) => onChat(agentEnv, req, res, next));

      const knowledgeDir = path.join(server.config.root, "knowledge");
      server.watcher.add(knowledgeDir);
      server.watcher.on("all", (_event, file) => {        if (!file.startsWith(knowledgeDir) || !file.endsWith(".md")) return;
        execFile(process.execPath, [path.join(server.config.root, "scripts/build-knowledge.mjs")], (error) => {
          if (error) server.config.logger.error(`knowledge: ${error.message}`);
        });
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => onChat(agentEnv, req, res, next));
    },
  };
}
