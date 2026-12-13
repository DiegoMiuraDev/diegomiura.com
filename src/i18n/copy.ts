export type Locale = "pt" | "en";

export const copy = {
  nav: {
    label: { pt: "Seções", en: "Sections" },
    home: { pt: "Início", en: "Home" },
    about: { pt: "Sobre", en: "About" },
    projects: { pt: "Projetos", en: "Projects" },
    clients: { pt: "Clientes", en: "Clients" },
    github: { pt: "GitHub", en: "GitHub" },
    journey: { pt: "Trajetória", en: "Journey" },
    contact: { pt: "Contato", en: "Contact" },
  },
  lang: {
    group: { pt: "Idioma", en: "Language" },
    options: [
      { code: "pt", flag: "🇧🇷", name: "Português (Brasil)", htmlLang: "pt-BR" },
      { code: "en", flag: "🇺🇸", name: "English", htmlLang: "en" },
    ],
  },
  hero: {
    brand: { pt: "Diego Miura", en: "Diego Miura" },
    eyebrow: {
      pt: "Desenvolvedor · São Paulo",
      en: "Developer · São Paulo",
    },
    lead: {
      pt: "Eu construo",
      en: "I build",
    },
    words: {
      pt: ["soluções.", "integrações.", "apps."],
      en: ["solutions.", "integrations.", "apps."],
    },
    support: {
      pt: "Soluções full-stack hoje com maior ênfase em IA aplicada. Integrações e agentes para escalabilidade e maior fluxo operacional.",
      en: "Full-stack solutions today with a stronger focus on applied AI. Integrations and agents for scalability and smoother operations.",
    },
    ctaPrimary: { pt: "Ver projetos", en: "See projects" },
    ctaSecondary: { pt: "Falar comigo", en: "Talk to me" },
  },
  about: {
    eyebrow: { pt: "Sobre", en: "About" },
    statement: {
      pt: "Analista e Engenheiro de Software com foco em IA aplicada, desenvolvimento e integrações de soluções com ferramentas backend e frontend. Me formei no início de 2026 com bacharelado em Ciência da Computação e agora estou concluindo a pós-graduação em Inteligência Artificial e Machine Learning.",
      en: "Software analyst and engineer focused on applied AI, building and integrating solutions across backend and frontend. I graduated in early 2026 with a bachelor's degree in Computer Science and I'm now completing a postgraduate program in Artificial Intelligence and Machine Learning.",
    },
    points: [
      {
        icon: "stack",
        title: { pt: "IA aplicada", en: "Applied AI" },
        body: {
          pt: "Agentes, integrações e fluxos operacionais com IA embutida em produtos reais.",
          en: "Agents, integrations, and operational flows with AI built into real products.",
        },
      },
      {
        icon: "grid",
        title: { pt: "Full-stack", en: "Full-stack" },
        body: {
          pt: "Backend e frontend no mesmo ciclo — da API à interface, com entrega contínua.",
          en: "Backend and frontend in the same cycle — from API to interface, shipped continuously.",
        },
      },
      {
        icon: "gauge",
        title: { pt: "Formação", en: "Education" },
        body: {
          pt: "Bacharel em Ciência da Computação (2026) e pós em IA e Machine Learning em andamento.",
          en: "B.Sc. in Computer Science (2026) and a postgraduate program in AI and Machine Learning underway.",
        },
      },
    ],
  },
  projects: {
    eyebrow: { pt: "Projetos & Apps", en: "Projects & Apps" },
    title: {
      pt: "Coisas que saíram do notebook.",
      en: "Things that left the notebook.",
    },
    lead: {
      pt: "Produto em produção e experimentos. O destaque é a NINA — SaaS de afiliados no WhatsApp.",
      en: "Shipped product and experiments. The highlight is NINA — an affiliate SaaS on WhatsApp.",
    },
    items: [
      {
        visual: "nina",
        tag: { pt: "SaaS", en: "SaaS" },
        title: { pt: "NINA", en: "NINA" },
        description: {
          pt: "SaaS multi-conta de marketing de afiliados: recebe ofertas de grupos de origem, gera link rastreado e publica no WhatsApp. Worker em Python, API FastAPI e dashboard React — operação configurada e medida de ponta a ponta.",
          en: "Multi-account affiliate marketing SaaS: takes offers from source groups, builds tracked links, and publishes to WhatsApp. Python worker, FastAPI backend, and a React dashboard — configured and measured end to end.",
        },
        stack: ["FastAPI", "Python", "React", "Postgres", "Railway"],
        url: "https://github.com/RoBruns/ninaofertas",
        contributor: {
          name: "RoBruns",
          role: { pt: "Contribuidor", en: "Contributor" },
          url: "https://github.com/RoBruns",
          avatar: "/robruns.png",
        },
      },
      {
        visual: "browser",
        tag: { pt: "Web", en: "Web" },
        title: { pt: "Studio Norte", en: "Studio Norte" },
        description: {
          pt: "Placeholder — próximo case web entra aqui.",
          en: "Placeholder — the next web case goes here.",
        },
        stack: ["React", "GSAP", "Vite"],
        url: "",
      },
      {
        visual: "phone",
        tag: { pt: "App", en: "App" },
        title: { pt: "Em breve", en: "Coming soon" },
        description: {
          pt: "Placeholder — próximo app mobile entra aqui.",
          en: "Placeholder — the next mobile app goes here.",
        },
        stack: ["React Native", "TypeScript"],
        url: "",
      },
    ],
    details: { pt: "Ver no GitHub", en: "View on GitHub" },
    detailsSoon: { pt: "Em breve", en: "Coming soon" },
    ninaMock: {
      dashTitle: { pt: "Painel", en: "Dashboard" },
      coupons: { pt: "cupons pra enviar", en: "coupons to send" },
      queue: { pt: "itens na esteira", en: "items in the queue" },
      members: { pt: "membros no grupo", en: "group members" },
      groupName: { pt: "Ofertas · NINA", en: "Deals · NINA" },
      groupMeta: {
        pt: "grupo · 1.024 participantes",
        en: "group · 1,024 participants",
      },
      offerTitle: {
        pt: "❤️‍🔥 Relógio Feminino Prateado com Conjunto de Joias Kit Presente: elegância para presentear 💎✨",
        en: "❤️‍🔥 Silver Women's Watch with Jewelry Gift Set: elegance to gift 💎✨",
      },
      offerPrice: {
        pt: "✅ De R$ 41,99 por R$ 31,99",
        en: "✅ From R$ 41.99 for R$ 31.99",
      },
      offerLink: { pt: "🛍️ https://meli.la/1Bx1khJ", en: "🛍️ https://meli.la/1Bx1khJ" },
      offerTime: { pt: "agora", en: "now" },
    },
  },
  clients: {
    eyebrow: { pt: "Clientes", en: "Clients" },
    title: {
      pt: "Contextos em que já atuei.",
      en: "Contexts I’ve already worked in.",
    },
    lead: {
      pt: "Clientes atendidos por empresas em que atuei. Recebi os projetos por meio dessas empresas e realizei a entrega — não como freela direto.",
      en: "Clients served through companies I worked for. I received these projects via those companies and delivered them — not as direct freelance work.",
    },
    items: [
      { name: "Dafiti", logo: "/clients/dafiti.svg" },
      { name: "Banco Pine", logo: "/clients/pine.png" },
      { name: "Fanem", logo: "/clients/fanem.svg" },
      { name: "Acrisure", logo: "/clients/acrisure.svg" },
      { name: "Global Sonic", logo: "/clients/globalsonic.svg" },
      { name: "Brother", logo: "/clients/brother.svg" },
      { name: "Unimed Fortaleza", logo: "/clients/unimed.svg" },
    ],
  },
  github: {
    eyebrow: { pt: "GitHub", en: "GitHub" },
    title: {
      pt: "Atividade recente.",
      en: "Recent activity.",
    },
    lead: {
      pt: "Lorem ipsum — em breve puxamos a API do GitHub de verdade.",
      en: "Lorem ipsum — soon this will pull the real GitHub API.",
    },
    handle: "@diegomiura",
    graphCaption: {
      pt: "contribuições no último ano · ilustrativo",
      en: "contributions in the last year · illustrative",
    },
    less: { pt: "Menos", en: "Less" },
    more: { pt: "Mais", en: "More" },
    repos: [
      {
        name: "portfolio",
        description: {
          pt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
          en: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        },
        lang: "TypeScript",
      },
      {
        name: "motion-kit",
        description: {
          pt: "Ut enim ad minim veniam, quis nostrud exercitation.",
          en: "Ut enim ad minim veniam, quis nostrud exercitation.",
        },
        lang: "JavaScript",
      },
      {
        name: "notes-api",
        description: {
          pt: "Duis aute irure dolor in reprehenderit in voluptate.",
          en: "Duis aute irure dolor in reprehenderit in voluptate.",
        },
        lang: "Go",
      },
    ],
  },
  journey: {
    eyebrow: { pt: "Trajetória", en: "Journey" },
    title: {
      pt: "Experiência e formação.",
      en: "Experience and education.",
    },
    items: [
      {
        when: { pt: "2024 — hoje", en: "2024 — present" },
        kind: { pt: "Trabalho", en: "Work" },
        title: { pt: "Empresa Exemplo", en: "Example Company" },
        role: {
          pt: "Desenvolvedor Front-end",
          en: "Front-end Developer",
        },
        bullets: {
          pt: [
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
            "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          ],
          en: [
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
            "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          ],
        },
      },
      {
        when: { pt: "2022 — 2024", en: "2022 — 2024" },
        kind: { pt: "Estudos", en: "Studies" },
        title: { pt: "Universidade Exemplo", en: "Example University" },
        role: {
          pt: "Ciência da Computação",
          en: "Computer Science",
        },
        bullets: {
          pt: ["Ut enim ad minim veniam, quis nostrud exercitation ullamco."],
          en: ["Ut enim ad minim veniam, quis nostrud exercitation ullamco."],
        },
      },
      {
        when: { pt: "2021 — 2022", en: "2021 — 2022" },
        kind: { pt: "Trabalho", en: "Work" },
        title: { pt: "Studio Placeholder", en: "Placeholder Studio" },
        role: { pt: "Web Developer", en: "Web Developer" },
        bullets: {
          pt: ["Duis aute irure dolor in reprehenderit in voluptate velit."],
          en: ["Duis aute irure dolor in reprehenderit in voluptate velit."],
        },
      },
    ],
  },
  contact: {
    eyebrow: { pt: "Contato", en: "Contact" },
    title: {
      pt: "Vamos conversar?",
      en: "Shall we talk?",
    },
    lead: {
      pt: "Tem um projeto, uma vaga ou uma ideia? Lorem ipsum — me manda uma mensagem.",
      en: "Got a project, a role, or an idea? Lorem ipsum — send me a message.",
    },
    email: "diego@example.com",
    copy: { pt: "Copiar e-mail", en: "Copy email" },
    copied: { pt: "Copiado", en: "Copied" },
    links: [
      { label: "LinkedIn", value: "in/diegomiura" },
      { label: "GitHub", value: "@diegomiura" },
      { label: "WhatsApp", value: "+55 11 00000-0000" },
    ],
  },
  footer: {
    note: {
      pt: "Feito com React, Framer Motion e GSAP.",
      en: "Built with React, Framer Motion, and GSAP.",
    },
    top: { pt: "Voltar ao topo", en: "Back to top" },
  },
} as const;

export type Copy = typeof copy;

export function t<T extends Record<Locale, string>>(
  entry: T,
  locale: Locale,
): string {
  return entry[locale];
}
