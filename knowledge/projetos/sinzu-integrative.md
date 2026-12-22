# Sinzu Integrative

Landing page multilíngue de uma clínica de osteopatia integrativa. No ar em https://sinzuintegrative.com. Código: https://github.com/DiegoMiuraDev/sinzu-integrative

É só uma landing page, feita para atrair clientes para a clínica.

## O que faz
- Quatro idiomas: português, inglês, italiano e espanhol, com rotas por idioma (`/pt-br`, `/en`, `/it`, `/es`). A raiz redireciona para `/pt-br`.
- Páginas: Home (hero e sobre), Blog e Contato.
- O objetivo do site é levar o visitante a agendar uma sessão pelo WhatsApp: botão flutuante em todas as páginas e chamadas para ação (CTAs) no hero e na página de contato.

## Como foi feito
- Next.js com `next-intl` para a internacionalização.
- Google Tag Manager pronto para medir conversões: cada clique num botão de WhatsApp envia o evento `whatsapp_click` para o `dataLayer`, com o local do clique (`hero`, `contact_page` ou `floating`). A conversão do Google Ads é configurada no GTM ouvindo esse evento.
- O número e a mensagem padrão do WhatsApp vêm de variáveis de ambiente, então o cliente troca o número sem mexer no código. Sem a variável definida, os botões não aparecem.
- Deploy na Vercel.
