import type { Locale } from "../src/i18n/copy.ts";
import { isGuideSection, type GuideSection } from "./dossier.ts";

export type GuideAnswer = {
  reply: string;
  section: GuideSection | null;
};

type Intent = {
  id: string;
  section: GuideSection;
  words: string[];
};

const intents: Intent[] = [
  { id: "nina", section: "projects", words: ["nina", "afiliad", "oferta", "cupom", "cupon"] },
  {
    id: "radar",
    section: "projects",
    words: ["radar", "prospec", "lead", "google maps", "maps"],
  },
  {
    id: "sinzu",
    section: "projects",
    words: ["sinzu", "osteopat", "osteopathy", "next-intl", "integrativ"],
  },
  { id: "whale", section: "github", words: ["whale", "spotify"] },
  {
    id: "fun",
    section: "about",
    words: ["cerveja", "beer", "bebe", "drink", "festa", "party", "balada", "lazer", "hobby", "hobbies", "tempo livre", "free time", "diversao", "fun"],
  },
  { id: "hook", section: "journey", words: ["hook", "hubspot", "postgres", "mysql", "crm"] },
  {
    id: "inbound",
    section: "journey",
    words: ["inbound", "estagio", "hubl", "atibaia", "landing"],
  },
  {
    id: "education",
    section: "journey",
    words: [
      "forma",
      "faculdade",
      "unicesumar",
      "anchieta",
      "etec",
      "gradu",
      "pos-grad",
      "machine",
      "education",
      "degree",
      "estudo",
    ],
  },
  {
    id: "experience",
    section: "journey",
    words: ["experiencia", "trabalho", "empresa", "carreira", "job", "work", "hoje", "atual", "today"],
  },
  {
    id: "projects",
    section: "projects",
    words: ["projeto", "project", "app", "portfolio", "portifolio"],
  },
  { id: "github", section: "github", words: ["github", "gitlab", "reposit", "contribui"] },
  {
    id: "clients",
    section: "clients",
    words: ["cliente", "client", "dafiti", "unimed", "pine", "fanem", "acrisure", "brother", "sonic"],
  },
  {
    id: "contact",
    section: "contact",
    words: ["contato", "contact", "email", "e-mail", "linkedin", "whatsapp", "hire"],
  },
  {
    id: "about",
    section: "about",
    words: ["quem", "sobre", "voce", "diego", "about", "who", "ola", "oi", "hello", "hi"],
  },
];

const replies: Record<string, Record<Locale, string>> = {
  nina: {
    pt: "A NINA é um SaaS de automação de WhatsApp e produção de conteúdo para afiliados. Dispara ofertas quentes e cupons de forma configurável, transforma a imagem de cada produto da esteira em vídeo e tem um agente que ajusta a oferta ao lead escolhido, valida e gera o título antes de enviar. A stack é worker em Python, API FastAPI e dashboard em React, com Postgres. O repositório público está com o RoBruns, que contribuiu no projeto.",
    en: "NINA is a WhatsApp automation and content-production SaaS for affiliates. It sends hot offers and coupons on a configurable schedule, turns each product image in the queue into a video, and runs an agent that tailors the offer to the chosen lead, validates it, and writes the title before sending. The stack is a Python worker, a FastAPI backend, and a React dashboard, with Postgres. The public repo is with RoBruns, who contributed to the project.",
  },
  fun: {
    pt: "Pode ficar tranquilo, ele é humano: o Diego adora uma cerveja, curte uma festa e é bem adepto ao lazer. O mistério é quando sobra tempo, porque ele também tem uma vontade incessante de crescer e trabalha horas e horas por dia. Digamos que ele orbita entre o bar e o terminal.",
    en: "Rest assured, he's human: Diego loves a beer, enjoys a good party, and is a big fan of leisure. The mystery is when he finds the time, since he also has a relentless drive to grow and works hours and hours every day. Let's say he orbits between the bar and the terminal.",
  },
  radar: {
    pt: "O Site Radar é um app que busca e prospecta leads pela API do Google Maps, por localização. Para cada lead ele prepara um site, uma imagem e uma mensagem, e só envia no WhatsApp depois de uma aprovação humana.",
    en: "Site Radar is an app that finds and prospects leads through the Google Maps API, by location. For each lead it prepares a website, an image, and a message, and only sends it on WhatsApp after a human approves.",
  },
  sinzu: {
    pt: "A Sinzu Integrative é uma landing page para osteopatia integrativa, em Next.js com next-intl. Tem home, blog e contato em português, inglês, italiano e espanhol. Os CTAs e o botão flutuante de WhatsApp disparam o evento whatsapp_click no Google Tag Manager. O site está no ar em sinzuintegrative.com e o código em github.com/DiegoMiuraDev/sinzu-integrative.",
    en: "Sinzu Integrative is a landing page for integrative osteopathy, built with Next.js and next-intl. It has home, blog, and contact in Portuguese, English, Italian, and Spanish. The WhatsApp CTAs and floating button fire a whatsapp_click event in Google Tag Manager. The site is live at sinzuintegrative.com and the code is at github.com/DiegoMiuraDev/sinzu-integrative.",
  },
  whale: {
    pt: "O Whale-APP é um repositório público: um agente de busca de músicas para o Spotify, em TypeScript. O código do dia a dia na empresa fica no GitLab, então o GitHub é o lado pessoal.",
    en: "Whale-APP is a public repo: a TypeScript agent that searches for music on Spotify. Day-to-day company code lives on GitLab, so GitHub is the personal side.",
  },
  hook: {
    pt: "Desde julho de 2025 ele é engenheiro de software na Hook Digital, em tempo integral e remoto, em São Paulo. Faz integrações em Node.js entre sistemas externos e o HubSpot, consultas em PostgreSQL e MySQL, workflows e Custom Objects, e usa IA generativa na arquitetura dessas integrações.",
    en: "Since July 2025 he has been a full-time remote software engineer at Hook Digital, in São Paulo. He builds Node.js integrations between external systems and HubSpot, writes PostgreSQL and MySQL queries, sets up workflows and Custom Objects, and uses generative AI in the architecture of those integrations.",
  },
  inbound: {
    pt: "O primeiro estágio foi na Agência Inbound, de fevereiro de 2023 a agosto de 2024, remoto, em Atibaia. Front-end: templates e módulos em HubL, HTML, CSS e JavaScript, com landing pages e interface mobile-first.",
    en: "His first role was an internship at Agência Inbound, from February 2023 to August 2024, remote, in Atibaia. Front-end: templates and modules in HubL, HTML, CSS, and JavaScript, with landing pages and a mobile-first interface.",
  },
  education: {
    pt: "A formação, da mais recente: pós em IA e Machine Learning na UniCesumar, desde março de 2026. Bacharelado em Ciência da Computação no Grupo Anchieta, de fevereiro de 2022 a dezembro de 2025. Técnico em Análise e Desenvolvimento de Sistemas na ETEC, em 2021, na ETECVAV de Jundiaí.",
    en: "Education, newest first: a postgraduate degree in AI and Machine Learning at UniCesumar, since March 2026. A bachelor’s in Computer Science at Grupo Anchieta, from February 2022 to December 2025. A technical degree in Systems Analysis and Development at ETEC in 2021, at ETECVAV in Jundiaí.",
  },
  experience: {
    pt: "Hoje ele está na Hook Digital, desde julho de 2025, como engenheiro de software: integrações Node.js com HubSpot, SQL e IA aplicada nesses fluxos. Antes, estagiou como front-end na Agência Inbound, de fevereiro de 2023 a agosto de 2024.",
    en: "Today he is at Hook Digital, since July 2025, as a software engineer: Node.js integrations with HubSpot, SQL, and applied AI in those flows. Before that he interned as a front-end developer at Agência Inbound, from February 2023 to August 2024.",
  },
  projects: {
    pt: "Na página estão a NINA, o SaaS de automação de WhatsApp e conteúdo para afiliados; a Sinzu Integrative, landing page multilíngue de osteopatia; e o Site Radar, que prospecta leads pela API do Google Maps. No GitHub público também está o Whale-APP, um agente de busca de músicas no Spotify.",
    en: "On the page are NINA, the WhatsApp automation and content SaaS for affiliates; Sinzu Integrative, a multilingual osteopathy landing page; and Site Radar, which prospects leads through the Google Maps API. The public GitHub also has Whale-APP, an agent that searches for music on Spotify.",
  },
  github: {
    pt: "O GitHub público é github.com/DiegoMiuraDev. Lá estão o site e o Whale-APP. No dia a dia da empresa o fluxo principal é no GitLab — o GitHub é o lado pessoal.",
    en: "The public GitHub is github.com/DiegoMiuraDev. It has this site and Whale-APP. At the company, the main workflow is on GitLab — GitHub is the personal side.",
  },
  clients: {
    pt: "Os nomes na seção de clientes — Dafiti, Banco Pine, Fanem, Acrisure, Global Sonic, Brother e Unimed Fortaleza — são contextos em que ele atuou por meio das empresas onde trabalhou, não como freela direto.",
    en: "The names in the clients section — Dafiti, Banco Pine, Fanem, Acrisure, Global Sonic, Brother, and Unimed Fortaleza — are contexts he worked in through the companies that employed him, not as direct freelance.",
  },
  contact: {
    pt: "Pode falar com o Diego por e-mail em di.miura@hotmail.com, no LinkedIn linkedin.com/in/diegomiura2003, no WhatsApp +55 11 99227-1435, ou no GitHub github.com/DiegoMiuraDev.",
    en: "You can reach Diego by email at di.miura@hotmail.com, on LinkedIn at linkedin.com/in/diegomiura2003, on WhatsApp at +55 11 99227-1435, or on GitHub at github.com/DiegoMiuraDev.",
  },
  about: {
    pt: "Diego Miura é desenvolvedor em São Paulo, com foco em IA aplicada, integrações e apps. Hoje trabalha na Hook Digital e está na pós de IA e Machine Learning na UniCesumar. O bacharelado em Ciência da Computação foi no Grupo Anchieta, concluído em 2025.",
    en: "Diego Miura is a developer in São Paulo, focused on applied AI, integrations, and apps. He currently works at Hook Digital and is in a postgraduate program in AI and Machine Learning at UniCesumar. His computer science degree is from Grupo Anchieta, completed in 2025.",
  },
};

function fold(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export function groundedReply(locale: Locale, question: string): GuideAnswer {
  const text = fold(question);
  let best: Intent | null = null;
  let bestScore = 0;

  for (const intent of intents) {
    const score = intent.words.reduce(
      (sum, word) => sum + (text.includes(fold(word)) ? 1 : 0),
      0,
    );
    if (score > bestScore) {
      best = intent;
      bestScore = score;
    }
  }

  if (!best || !isGuideSection(best.section)) {
    return {
      section: "about",
      reply:
        locale === "pt"
          ? "Posso falar da experiência na Hook e na Agência Inbound, da formação, dos projetos (NINA, Sinzu Integrative e Site Radar) e do GitHub. O que você quer saber?"
          : "I can talk about his work at Hook and Agência Inbound, his education, the projects (NINA, Sinzu Integrative, and Site Radar), and GitHub. What do you want to know?",
    };
  }

  return { section: best.section, reply: replies[best.id][locale] };
}
