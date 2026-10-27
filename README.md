# JCF Microcrédito — frontend de demonstração

Este repositório está organizado como um monorepo: a aplicação frontend está separada das áreas reservadas para backend, base de dados e infraestrutura.

> **Estado atual:** apenas o frontend demonstrativo está implementado. Não existe backend, base de dados, autenticação real nem processamento de pagamentos. A interface usa dados de demonstração guardados no `localStorage` do navegador. Não introduza dados pessoais ou financeiros reais.

## Estrutura

```text
.
├── apps/
│   ├── frontend/             # Frontend TypeScript, testes e configuração Vercel
│   └── backend/              # Orientação para o futuro serviço API (a implementar)
├── database/migrations/      # Migrações SQL futuras
├── docs/                     # Guias de deploy e checklist de produção
├── infra/                    # Notas de infraestrutura e ambientes
└── .github/workflows/        # Integração contínua
```

O frontend inclui seis painéis demonstrativos: Administrador, Gestor de Crédito, Analista de Crédito, Tesouraria/Caixa, Agente de Cobrança e Cliente. A interface está em português de Moçambique e usa MZN. Consulte [`apps/frontend/README.md`](apps/frontend/README.md) para os detalhes e limitações da demonstração.

## Executar o frontend localmente

Requer Node.js `20.19+` (Node 22 recomendado) e npm. A partir da raiz deste repositório:

```bash
cd apps/frontend
npm ci
npm run check
npm run dev
```

Abra [http://localhost:4173](http://localhost:4173). O comando `dev` compila a aplicação e inicia o servidor local. O resultado do build fica em `apps/frontend/dist/` e não deve ser versionado. Para apenas iniciar o servidor, use `npm start` depois de compilar com `npm run build`.

## Deploy na Vercel

Ao importar o repositório `jcf-microcredito-deployment`, configure **Root Directory** como `apps/frontend` — não use a raiz geral do monorepo como raiz da aplicação. A configuração Vercel usa `npm run build` e publica `dist/`.

| Configuração | Valor |
|---|---|
| Framework Preset | `Other` |
| Root Directory | `apps/frontend` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` ou o padrão detetado pela Vercel |

O passo a passo está em [`docs/DEPLOY-VERCEL.md`](docs/DEPLOY-VERCEL.md).

## Áreas ainda não implementadas

- `apps/backend/`: não contém uma API executável.
- `database/migrations/`: ainda não há esquema SQL nem migrações.
- `infra/`: documenta a configuração atual; não há infraestrutura de backend ou base de dados provisionada.

A checklist de requisitos antes de qualquer uso operacional está em [`docs/CHECKLIST-PRODUCAO.md`](docs/CHECKLIST-PRODUCAO.md). Esta aplicação é apenas uma demonstração estática e não está preparada para gerir crédito real.
