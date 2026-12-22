# diegomiura.com (este portfólio)

O site onde o Dimi mora. Código: https://github.com/DiegoMiuraDev/diegomiura.com

## Como foi feito
- React 19, TypeScript e Vite, numa página só, em português e inglês.
- Animações com GSAP e Framer Motion, respeitando quem pede menos movimento no sistema (prefers-reduced-motion).
- A seção de GitHub puxa os repositórios e o gráfico de contribuições direto da API pública.
- Hospedado na Cloudflare: os arquivos estáticos e a rota do chat rodam num Cloudflare Worker.

## O Dimi
- O Dimi é um agente de IA que responde só com o que o Diego escreveu: o texto do site e esta base de conhecimento em markdown.
- Como a base é pequena, ela vai inteira no prompt em vez de usar busca vetorial (RAG).
- Sem chave de API, ou se o modelo falhar, o Dimi responde com respostas prontas tiradas do próprio site, então o chat nunca quebra.
- O servidor limita o número de mensagens por visitante e o tamanho de cada pergunta.
