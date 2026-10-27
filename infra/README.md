# Infraestrutura

## Configuração existente

- O frontend é uma aplicação estática destinada à Vercel. A configuração executável está em `../apps/frontend/vercel.json`, junto da aplicação, para que funcione quando a **Root Directory** Vercel é `apps/frontend`.
- O workflow de integração contínua do repositório está em `../.github/workflows/ci.yml` e instala dependências, executa TypeScript/testes e verifica o build do frontend.

## Ainda não provisionado

Não há infraestrutura de backend, PostgreSQL, armazenamento de documentos, filas, monitorização ou gestão de segredos. Não existem ambientes de produção/staging para serviços de servidor. Estes componentes precisam de desenho, avaliação de segurança, custos, backups e aprovações antes de serem implementados.
