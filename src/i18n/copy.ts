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
      pt: "Analista e Engenheiro de Software com foco em IA aplicada, desenvolvimento e integrações de soluções com ferramentas backend e frontend. Me formei em 2025 com bacharelado em Ciência da Computação no Grupo Anchieta e agora estou concluindo a pós-graduação em Inteligência Artificial e Machine Learning na UniCesumar.",
      en: "Software analyst and engineer focused on applied AI, building and integrating solutions across backend and frontend. I graduated in 2025 with a bachelor's degree in Computer Science from Grupo Anchieta and I'm now completing a postgraduate program in Artificial Intelligence and Machine Learning at UniCesumar.",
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
          pt: "Bacharel em Ciência da Computação (2025, Grupo Anchieta) e pós em IA e Machine Learning na UniCesumar, em andamento.",
          en: "B.Sc. in Computer Science (2025, Grupo Anchieta) and a postgraduate program in AI and Machine Learning at UniCesumar underway.",
        },
      },
    ],
  },
  projects: {
    eyebrow: { pt: "Projetos & Apps", en: "Projects & Apps" },
    title: {
      pt: "Apps que não ficaram só no papel.",
      en: "Apps that didn't stay just on paper.",
    },
    items: [
      {
        visual: "nina",
        tag: { pt: "SaaS", en: "SaaS" },
        title: { pt: "NINA", en: "NINA" },
        description: {
          pt: "SaaS de automação de WhatsApp e produção de conteúdo para afiliados: dispara ofertas quentes e cupons de forma configurável, transforma a imagem de cada produto da esteira em vídeo e tem um agente que ajusta a oferta ao lead escolhido, valida e gera o título antes de enviar.",
          en: "WhatsApp automation and content-production SaaS for affiliates: sends hot offers and coupons on a configurable schedule, turns each product image in the queue into a video, and runs an agent that tailors the offer to the chosen lead, validates it, and writes the title before sending.",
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
        tag: { pt: "Landing", en: "Landing" },
        title: { pt: "Sinzu Integrative", en: "Sinzu Integrative" },
        description: {
          pt: "Landing page multilíngue para osteopatia integrativa, em português, inglês, italiano e espanhol. Home, blog e contato, com botão flutuante e CTAs de WhatsApp rastreados no Google Tag Manager.",
          en: "Multilingual landing page for integrative osteopathy, in Portuguese, English, Italian, and Spanish. Home, blog, and contact, with a floating WhatsApp button and CTAs tracked in Google Tag Manager.",
        },
        stack: ["Next.js", "next-intl", "GTM", "Vercel"],
        url: "https://sinzuintegrative.com/en",
        repo: "https://github.com/DiegoMiuraDev/sinzu-integrative",
        shot: "/sinzu-home.jpg",
      },
      {
        visual: "phone",
        tag: { pt: "App", en: "App" },
        title: { pt: "Site Radar", en: "Site Radar" },
        description: {
          pt: "App que busca e prospecta leads pela API do Google Maps, por localização. Para cada lead, prepara um site, uma imagem e uma mensagem, e envia no WhatsApp só depois de aprovação humana.",
          en: "An app that finds and prospects leads through the Google Maps API, by location. For each lead it prepares a website, an image, and a message, and sends it on WhatsApp only after human approval.",
        },
        stack: ["Google Maps API", "WhatsApp", "IA"],
        url: "",
      },
    ],
    details: { pt: "Ver no GitHub", en: "View on GitHub" },
    detailsLive: { pt: "Ver ao vivo", en: "View live" },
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
      pt: "Repositórios públicos e o gráfico de contribuições do último ano, direto da API.",
      en: "Public repositories and last year’s contribution graph, pulled from the API.",
    },
    note: {
      pt: "No dia a dia da empresa em que atuo, o fluxo principal é no GitLab. O GitHub aqui é o lado público e pessoal.",
      en: "At the company I work for, the main workflow is on GitLab. GitHub here is the public, personal side.",
    },
    handle: "@DiegoMiuraDev",
    graphCaption: {
      pt: "contribuições no último ano",
      en: "contributions in the last year",
    },
    less: { pt: "Menos", en: "Less" },
    more: { pt: "Mais", en: "More" },
    emptyDesc: { pt: "Sem descrição.", en: "No description." },
    loadError: {
      pt: "Não deu para carregar o GitHub agora. Abre o perfil pelo link.",
      en: "Couldn’t load GitHub just now. Open the profile from the link.",
    },
    siteRepoDesc: {
      pt: "Este site — portfólio em React, com motion e i18n.",
      en: "This site — a React portfolio with motion and i18n.",
    },
  },
  journey: {
    eyebrow: { pt: "Trajetória", en: "Journey" },
    title: {
      pt: "Experiência e formação.",
      en: "Experience and education.",
    },
    experienceHeading: { pt: "Experiência", en: "Experience" },
    educationHeading: { pt: "Formação", en: "Education" },
    experience: [
      {
        when: { pt: "Jul 2025 — hoje", en: "Jul 2025 — present" },
        kind: { pt: "Trabalho", en: "Work" },
        title: { pt: "Hook Digital", en: "Hook Digital" },
        role: {
          pt: "Engenheiro de software · Tempo integral · São Paulo (remoto)",
          en: "Software engineer · Full-time · São Paulo (remote)",
        },
        bullets: {
          pt: [
            "Integrações em Node.js entre sistemas externos e o HubSpot, com sincronização contínua de dados para múltiplos clientes da Hook Digital.",
            "Consultas complexas em PostgreSQL e MySQL para extração e processamento, com foco em integridade das informações no CRM.",
            "Propriedades customizadas, workflows e Custom Objects no HubSpot para automatizar processos de vendas e marketing.",
            "IA generativa na arquitetura dessas integrações, com prompts e agentes que orientam implementações mais seguras.",
          ],
          en: [
            "Node.js integrations between external systems and HubSpot, keeping data in continuous sync for multiple Hook Digital clients.",
            "Complex PostgreSQL and MySQL queries for extraction and processing, with a focus on CRM data integrity.",
            "Custom properties, workflows, and Custom Objects in HubSpot to automate sales and marketing processes.",
            "Generative AI in the architecture of those integrations, with prompts and agents that steer safer implementations.",
          ],
        },
      },
      {
        when: { pt: "Fev 2023 — Ago 2024", en: "Feb 2023 — Aug 2024" },
        kind: { pt: "Estágio", en: "Internship" },
        title: { pt: "Agência Inbound", en: "Agência Inbound" },
        role: {
          pt: "Front-end developer · Atibaia, SP (remoto)",
          en: "Front-end developer · Atibaia, SP (remote)",
        },
        bullets: {
          pt: [
            "Templates responsivos e módulos customizados em HubL, HTML, CSS e JavaScript, com landing pages otimizadas para conversão.",
            "Interfaces mobile-first, com ganho nas taxas de conversão de leads no ecossistema dos clientes.",
          ],
          en: [
            "Responsive templates and custom modules in HubL, HTML, CSS, and JavaScript, shipping conversion-focused landing pages.",
            "Mobile-first interfaces that lifted lead conversion rates across client ecosystems.",
          ],
        },
      },
    ],
    education: [
      {
        when: { pt: "Mar 2026 — hoje", en: "Mar 2026 — present" },
        kind: { pt: "Pós", en: "Postgrad" },
        title: { pt: "UniCesumar", en: "UniCesumar" },
        role: {
          pt: "Pós-graduação em IA e Machine Learning",
          en: "Postgraduate degree in AI and Machine Learning",
        },
        bullets: {
          pt: [
            "Formação em andamento, ligando engenharia de dados e automação a IA aplicada a processos de negócio.",
          ],
          en: [
            "Program underway, connecting data engineering and automation to AI applied to business processes.",
          ],
        },
      },
      {
        when: { pt: "Fev 2022 — Dez 2025", en: "Feb 2022 — Dec 2025" },
        kind: { pt: "Graduação", en: "Bachelor" },
        title: { pt: "Grupo Anchieta", en: "Grupo Anchieta" },
        role: {
          pt: "Bacharelado em Ciência da Computação",
          en: "Bachelor’s in Computer Science",
        },
        bullets: {
          pt: ["Graduação concluída em dezembro de 2025."],
          en: ["Degree completed in December 2025."],
        },
      },
      {
        when: { pt: "Jan 2021 — Nov 2021", en: "Jan 2021 — Nov 2021" },
        kind: { pt: "Técnico", en: "Technical" },
        title: {
          pt: "ETEC — Escola Técnica Estadual de São Paulo",
          en: "ETEC — São Paulo State Technical School",
        },
        role: {
          pt: "Técnico em Análise e Desenvolvimento de Sistemas",
          en: "Technician in Systems Analysis and Development",
        },
        bullets: {
          pt: ["Curso na ETECVAV de Jundiaí/SP."],
          en: ["Program at ETECVAV in Jundiaí, SP."],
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
      pt: "Tem um projeto, uma vaga ou uma ideia? Me manda uma mensagem.",
      en: "Got a project, a role, or an idea? Send me a message.",
    },
    email: "di.miura@hotmail.com",
    copy: { pt: "Copiar e-mail", en: "Copy email" },
    copied: { pt: "Copiado", en: "Copied" },
    links: [
      {
        label: "LinkedIn",
        value: "in/diegomiura2003",
        href: "https://www.linkedin.com/in/diegomiura2003/",
      },
      {
        label: "GitHub",
        value: "@DiegoMiuraDev",
        href: "https://github.com/DiegoMiuraDev",
      },
      {
        label: "WhatsApp",
        value: "+55 11 99227-1435",
        href: "https://wa.me/5511992271435",
      },
    ],
  },
  guide: {
    open: { pt: "Pergunte ao Dimi", en: "Ask Dimi" },
    close: { pt: "Fechar conversa", en: "Close chat" },
    title: {
      pt: "Eu sou o Dimi, seu agente guia neste portfólio",
      en: "I'm Dimi, your guide agent for this portfolio",
    },
    hint: {
      pt: "Um Saturno animado. Responde só com o que está nesta página.",
      en: "An animated little Saturn. Answers only from what’s on this page.",
    },
    placeholder: {
      pt: "Experiência, projetos, formação…",
      en: "Experience, projects, education…",
    },
    send: { pt: "Enviar", en: "Send" },
    pending: { pt: "Escrevendo…", en: "Writing…" },
    showSection: { pt: "Ver na página", en: "Show on the page" },
    error: {
      pt: "Não consegui responder agora. Tenta de novo.",
      en: "Couldn’t answer just now. Try again.",
    },
    retry: { pt: "Tentar de novo", en: "Try again" },
    suggestions: [
      {
        pt: "No que você trabalha hoje?",
        en: "What are you working on today?",
      },
      { pt: "Me conta da NINA", en: "Tell me about NINA" },
      { pt: "Qual a sua formação?", en: "What’s your education?" },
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
