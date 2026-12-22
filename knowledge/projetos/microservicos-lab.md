# microservicos-lab

Repositório de estudo de microsserviços: uma apostila em HTML para iniciantes e um laboratório prático rodando em Docker Compose. Código: https://github.com/DiegoMiuraDev/microservicos-lab

## O laboratório
Uma loja de exemplo com pedidos, pagamentos e notificações:
- Nginx como API Gateway, repassando um correlation id entre os serviços.
- Um banco de dados por serviço.
- Pedidos chamam pagamentos de forma síncrona (HTTP); o evento de pedido pago vai pelo RabbitMQ até o serviço de notificações, de forma assíncrona.
- Cobre timeout e falha parcial, idempotência de pagamento e serviços sem estado, base para escalar horizontalmente.
