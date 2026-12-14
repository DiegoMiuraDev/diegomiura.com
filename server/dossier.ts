import { copy } from "../src/i18n/copy.ts";

const sections = ["about", "projects", "clients", "github", "journey", "contact"] as const;

export type GuideSection = (typeof sections)[number];

export function isGuideSection(value: unknown): value is GuideSection {
  return typeof value === "string" && sections.includes(value as GuideSection);
}

/** Facts the guide is allowed to talk about. */
export function buildDossier(): string {
  const lines: string[] = [
    "Diego Miura. Developer in São Paulo, Brazil.",
    `Hero (pt): ${copy.hero.support.pt}`,
    `Hero (en): ${copy.hero.support.en}`,
    `About (pt): ${copy.about.statement.pt}`,
    `About (en): ${copy.about.statement.en}`,
  ];

  for (const point of copy.about.points) {
    lines.push(
      `About point ${point.title.en} (pt): ${point.body.pt}`,
      `About point ${point.title.en} (en): ${point.body.en}`,
    );
  }

  lines.push(`Projects heading (pt): ${copy.projects.title.pt}`);
  for (const item of copy.projects.items) {
    const contributor =
      "contributor" in item && item.contributor
        ? ` Contributor: ${item.contributor.name} (${item.contributor.url}).`
        : "";
    const repo = "repo" in item && item.repo ? ` repo: ${item.repo}.` : "";
    lines.push(
      `Project ${item.title.en} [${item.tag.en}] stack ${item.stack.join(", ")}. url: ${item.url || "none"}.${repo}${contributor}`,
      `  pt: ${item.description.pt}`,
      `  en: ${item.description.en}`,
    );
  }
  lines.push(
    "The Advanced HubSpot agent is still in staging/homologation — do not invent a URL, screenshots, or launch date. Sinzu Integrative is live at https://sinzuintegrative.com/en. The NINA phone on the page is sample UI, not a live offer — do not share sample product links.",
    `Clients (pt): ${copy.clients.lead.pt}`,
    `Clients (en): ${copy.clients.lead.en}`,
    `Client names: ${copy.clients.items.map((item) => item.name).join(", ")}.`,
    `GitHub: https://github.com/DiegoMiuraDev (${copy.github.handle}).`,
    `GitHub note (pt): ${copy.github.note.pt}`,
    `GitHub note (en): ${copy.github.note.en}`,
    "Day-to-day company code lives on private GitLab. Do not invent repositories, clients' systems, or internal metrics.",
    "Experience, newest first:",
  );

  for (const item of copy.journey.experience) {
    lines.push(
      `- ${item.title.en} | ${item.when.en} | ${item.kind.en} | ${item.role.en}`,
      `  pt role: ${item.role.pt}`,
      ...item.bullets.pt.map((bullet) => `  pt: ${bullet}`),
      ...item.bullets.en.map((bullet) => `  en: ${bullet}`),
    );
  }

  lines.push("Education, newest first:");
  for (const item of copy.journey.education) {
    lines.push(
      `- ${item.title.en} | ${item.when.en} | ${item.kind.en} | ${item.role.en}`,
      `  pt role: ${item.role.pt}`,
      ...item.bullets.pt.map((bullet) => `  pt: ${bullet}`),
      ...item.bullets.en.map((bullet) => `  en: ${bullet}`),
    );
  }

  lines.push(
    "Contact (real, published on the page):",
    "  email: di.miura@hotmail.com",
    "  LinkedIn: https://www.linkedin.com/in/diegomiura2003/",
    "  WhatsApp: +55 11 99227-1435 (https://wa.me/5511992271435)",
    "  GitHub: https://github.com/DiegoMiuraDev",
    `Page sections the UI can open: ${sections.join(", ")}.`,
  );

  return lines.join("\n");
}
