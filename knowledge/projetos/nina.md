# NINA (ninaofertas)

Operação de marketing de afiliados no WhatsApp. Repositório público: https://github.com/RoBruns/ninaofertas (o repositório é do RoBruns, que trabalhou no projeto junto com o Diego).

Papel do Diego: ainda não descrito aqui. Não atribua a ele partes específicas do sistema.
<!-- Diego: escreva aqui o que foi seu (ex.: dashboard, API, worker, deploy) para o Dimi poder contar. -->

## Em resumo (nas palavras do Diego)
É um SaaS de produção de conteúdo e automação de WhatsApp para afiliados.
- Envia ofertas, de forma configurável, e dispara as ofertas quentes e os cupons.
- Produz conteúdo automaticamente, depois de configurado e conectado por MCPs ou tokens. Ele pega os produtos da esteira (a fila de produtos) e transforma a imagem de cada um em um vídeo para usar como conteúdo. Isso também é automatizado.
- Tem um agente que parametriza as ofertas de acordo com o lead escolhido: valida a oferta, gera um título e envia.

## O que faz (pelo README)
- Um bot captura ofertas da Shopee e do Mercado Livre, gera o link de afiliado e publica em grupos de WhatsApp.
- Uma API e um dashboard web configuram e medem a operação sem mexer no servidor: bots, contas, cookies, grupos, vendas, despesas, métricas (ROI, ROAS, lucro) e alertas.

## Arquitetura
- `worker/`: o bot em Python, com ciclo de captura, filtros, deduplicação, freio anti-ban e envio pelo WhatsApp (instâncias da Evolution API).
- `api/`: FastAPI com autenticação, contas, bots, grupos, vendas, despesas, métricas e alertas.
- `dashboard/`: React, TypeScript e Vite. Os tipos do frontend são gerados do contrato OpenAPI da API, então uma mudança na API aparece como erro de compilação no dashboard.
- Banco PostgreSQL (usa CITEXT, INET e JSONB), migrations com Alembic, deploy na Railway.
- Testes: 172 de backend (pytest) e 57 de frontend.

## Decisões que protegem a produção
- Freio anti-ban: o dashboard recusa ritmo perigoso (no máximo 15 envios por hora, intervalo mínimo de 2 minutos), porque dois processos mandando pelo mesmo número podem fazer o chip ser banido.
- Credenciais são só de escrita: cookies e tokens entram cifrados e nenhuma rota da API os devolve, nem para o admin.
- Migrations só acrescentam colunas; nada é apagado ou alterado.
- Toda a configuração vem do dashboard; o worker só publica bots ativos e completos (telefone, grupo e conta com credencial).

## Status (pelo README, dez/2026)
O bot está em produção na Railway. A API e o dashboard estavam numa branch separada, com o plano de deploy aguardando aprovação.
