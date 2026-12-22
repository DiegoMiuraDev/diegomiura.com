# Whale (Whale-APP)

Web app que se conecta à conta Spotify do usuário para descobrir músicas e conversar com um agente DJ. Código: https://github.com/DiegoMiuraDev/Whale-APP

## O que faz
- Identifica uma música pelo microfone (AudD, com um mock local quando não há chave).
- Busca por trecho de letra no catálogo do Spotify.
- Agente de IA (OpenRouter, com Gemini como alternativa) que usa ferramentas: buscar música, buscar letra e criar playlist.
- Cria playlists temporárias que expiram sozinhas por um cron diário.
- Não hospeda catálogo próprio; tocar a música inteira exige Spotify Premium.

## Como foi feito
- Next.js 16, TypeScript e Tailwind CSS v4.
- Login com Auth.js v5 e OAuth do Spotify.
- Prisma com SQLite em desenvolvimento e Postgres em produção.
- Deploy pensado para a Vercel, com o cron agendado no `vercel.json`.
- As integrações externas têm mocks, então o app roda sem chaves para demonstração.
