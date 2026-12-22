import { execFile } from "node:child_process";
import type { IncomingMessage, ServerResponse } from "node:http";
import path from "node:path";
import type { Plugin } from "vite";
import { agentEnvFrom, allowRequest, answerChat, type AgentEnv } from "./chat.ts";
import { MAX_BODY_BYTES } from "./guard.ts";

function readBody(req: IncomingMessage) {
  return new Promise<string>((resolve, reject) => {
    const declared = Number(req.headers["content-length"] ?? "0");
    if (Number.isFinite(declared) && declared > MAX_BODY_BYTES) {
      reject(new Error("too large"));
      req.destroy();
      return;
    }

    const chunks: Buffer[] = [];
    let size = 0;
    req.on("data", (chunk: Buffer) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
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
  return req.socket.remoteAddress || "local";
}

function isAllowedBrowserPost(req: IncomingMessage) {
  if (req.method !== "POST") return false;

  const contentType = req.headers["content-type"] ?? "";
  if (!contentType.toLowerCase().startsWith("application/json")) return false;

  const fetchSite = req.headers["sec-fetch-site"];
  if (typeof fetchSite === "string" && fetchSite !== "same-origin") return false;

  const origin = req.headers.origin;
  if (!origin || !req.headers.host) return false;
  try {
    return new URL(origin).host === req.headers.host;
  } catch {
    return false;
  }
}

function sendJson(res: ServerResponse, status: number, payload: unknown) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.end(JSON.stringify(payload));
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
  const reqPath = req.url?.split("?")[0];
  if (reqPath !== "/api/chat") {
    next();
    return;
  }

  if (!isAllowedBrowserPost(req)) {
    res.statusCode = 403;
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.end();
    return;
  }

  if (!allowRequest(clientIp(req))) {
    sendJson(res, 429, { error: "rate" });
    return;
  }

  try {
    const raw = await readBody(req);
    const result = await answerChat(env, raw ? JSON.parse(raw) : null);
    sendJson(
      res,
      result.status,
      result.answer
        ? {
            reply: result.answer.reply,
            section: result.answer.section,
            resume: result.answer.resume === true,
          }
        : { error: result.error },
    );
  } catch {
    sendJson(res, 400, { error: "invalid" });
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
      server.watcher.on("all", (_event, file) => {
        if (!file.startsWith(knowledgeDir) || !file.endsWith(".md")) return;
        execFile(
          process.execPath,
          [path.join(server.config.root, "scripts/build-knowledge.mjs")],
          (error) => {
            if (error) server.config.logger.error(`knowledge: ${error.message}`);
          },
        );
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => onChat(agentEnv, req, res, next));
    },
  };
}
