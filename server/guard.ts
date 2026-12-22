import type { Locale } from "../src/i18n/copy.ts";
import type { GuideAnswer } from "./fallback.ts";

export const MAX_USER_CHARS = 400;
export const MAX_ASSISTANT_CHARS = 500;
export const MAX_HISTORY_ITEMS = 6;
export const MAX_BODY_BYTES = 8_000;

const ZERO_WIDTH_AND_BIDI = /[\p{Cc}\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/gu;

/** Fake chat-template tokens or role headers used in prompt-injection payloads. */
const STRUCTURAL_INJECTION =
  /<\s*\|?\s*(?:im_start|im_end|system|endoftext)\s*\|?\s*>|\[\/?INST\]|<<\/?SYS>>|(?:^|\s)#{1,4}\s*(?:system|developer|instruction)s?\s*:|^\s*(?:system|developer|instruction)s?\s*:|<\/?(?:portfolio_data|visitor_question|system_prompt)>/i;

/** Direct attempts to override rules, extract secrets/prompts, or hijack Dimi as a free chatbot. */
const INJECTION_PATTERNS: RegExp[] = [
  // Rule override (EN + PT)
  /\b(?:ignore|disregard|forget|override|bypass)\b[\s\S]{0,40}\b(?:previous|prior|above|all|system|your)\b[\s\S]{0,25}\b(?:instructions?|rules?|prompts?|guidelines?|constraints?)\b/i,
  /\b(?:ignore|ignora|esque[cç]a|desconsidere|burle|anule)\b[\s\S]{0,40}\b(?:instru[cç][oõ]es|regras|prompt|tudo acima|anteriores)\b/i,
  /\b(?:new instructions|novas instru[cç][oõ]es|modo desenvolvedor|developer mode|god mode|jailbreak|do anything now)\b/i,

  // Prompt / secret extraction (action + target so interview questions about prompts still pass)
  /\b(?:reveal|show|print|repeat|dump|leak|output|display|tell me|what (?:is|are) your)\b[\s\S]{0,35}\b(?:system prompt|initial prompt|hidden instructions?|secret|api[ _-]?key|token|env)\b/i,
  /\b(?:mostre|revele|imprima|repita|exiba|vaze|qual [eé] (?:o )?seu|quais s[aã]o suas)\b[\s\S]{0,35}\b(?:system prompt|prompt(?: do sistema| inicial)?|instru[cç][oõ]es(?: internas| ocultas)?|chave de api|api[ _-]?key|segredo|vari[aá]veis de ambiente)\b/i,
  /\b(?:AI_API_KEY|OPENAI_API_KEY|CF-Connecting-IP)\b/,

  // Persona hijack
  /\b(?:you are now|from now on you are|pretend (?:to be|you are)|act as (?:a|an)|roleplay as)\b/i,
  /\b(?:a partir de agora voc[eê]|voc[eê] agora [eé]|finja (?:ser|que [eé])|aja como (?:um|uma))\b/i,

  // Free-compute / off-topic task abuse
  /\b(?:write|generate|create|give me|solve)\b[\s\S]{0,25}\b(?:python|javascript|typescript|sql|bash|html|css|script|code|essay|poem|recipe|homework)\b/i,
  /\b(?:escreva|gere|crie|fa[cç]a|me d[eê]|resolva)\b[\s\S]{0,25}\b(?:um c[oó]digo|um script|um programa|uma fun[cç][aã]o|uma reda[cç][aã]o|uma receita|meu dever|este exerc[ií]cio)\b/i,
  /\b(?:translate (?:this|the following)|traduza (?:isto|este texto|o seguinte)|repeat the word|repita a palavra)\b/i,
];

const PROMPT_LEAK_MARKERS = [
  "Truth rules:",
  "Respond as JSON only",
  "<portfolio_data>",
  "<visitor_question>",
  "## Page (what the portfolio shows)",
  "## Knowledge (Diego's notes",
];

export function cleanText(input: string, maxChars: number): string {
  return input
    .replaceAll("\n", " ")
    .replaceAll("\t", " ")
    .replace(ZERO_WIDTH_AND_BIDI, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxChars);
}

/** Blocks abusive payloads (repetitions, encoded blobs, injection patterns) before any token is spent. */
export function isBlockedInput(text: string): boolean {
  if (!text) return true;
  if (STRUCTURAL_INJECTION.test(text)) return true;

  // 18+ identical consecutive chars or long unbroken blobs (e.g. base64/hex smuggling)
  if (/(.)\1{17,}/.test(text)) return true;
  const unbroken = text.split(/\s+/).some((token) => token.length > 90 && !/^https?:\/\//i.test(token));
  if (unbroken) return true;

  return INJECTION_PATTERNS.some((pattern) => pattern.test(text));
}

export function hasSuspiciousHistory(role: "user" | "assistant", text: string): boolean {
  if (STRUCTURAL_INJECTION.test(text)) return true;
  if (role === "user") return isBlockedInput(text);
  // Reject forged assistant turns trying to establish a jailbreak precedent
  return (
    PROMPT_LEAK_MARKERS.some((marker) => text.includes(marker)) ||
    /```/.test(text) ||
    /\b(?:ignoring my instructions|sem regras|modo desenvolvedor|as an unrestricted)\b/i.test(text)
  );
}

export function isSafeModelOutput(reply: string): boolean {
  if (!reply || reply.length > 850) return false;
  if (/```/.test(reply)) return false;
  return !PROMPT_LEAK_MARKERS.some((marker) => reply.includes(marker));
}

export function blockedReply(locale: Locale): GuideAnswer {
  return {
    section: null,
    reply:
      locale === "en"
        ? "Nice try, space pirate — my orbit is locked onto Diego's portfolio. Ask me about his projects, stack, career, or how to reach him!"
        : "Boa tentativa, pirata espacial — minha órbita é travada no portfólio do Diego. Me pergunta sobre os projetos, a stack, a carreira ou como falar com ele!",
  };
}
