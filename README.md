# JCF Microcrédito — repositório organizado para deploy

Este repositório está estruturado como um monorepo para separar a aplicação web das futuras áreas de servidor, dados e infraestrutura.

> **Estado atual:** apenas o frontend demonstrativo está implementado. Não existe backend, base de dados, autenticação real nem processamento de pagamentos. Não introduza dados pessoais ou financeiros reais. A interface usa dados de demonstração guardados no `localStorage` do navegador.

## Estrutura

```text
.
├── apps/
│   ├── frontend/             # Aplicação TypeScript, testes e configuração Vercel
│   └── backend/              # Orientação para o futuro serviço API (a implementar)
├── database/
│   └── migrations/           # Migrações SQL (a implementar)
├── docs/                     # Guias de deploy e checklist de produção
├── infra/                    # Notas de infraestrutura e ambientes
└── .github/workflows/        # CI do repositório
```

O frontend implementado inclui 11 ecrãs demonstrativos, em português de Moçambique e moeda MZN. Consulte [`apps/frontend/README.md`](apps/frontend/README.md) para detalhes da aplicação.

## Executar o frontend localmente

Requer Node.js `20.19+` (Node 22 recomendado) e npm. A partir da raiz do repositório:

```bash
cd apps/frontend
npm ci
npm run check
npm run dev
```

Abra [http://localhost:4173](http://localhost:4173). O comando `dev` compila a aplicação e inicia o servidor local. O resultado de build é escrito em `apps/frontend/dist/` e não deve ser versionado.

## Deploy na Vercel

Ao importar o repositório, configure **Root Directory** como `apps/frontend`. O `vercel.json` da aplicação define o comando `npm run build` e o diretório de saída `dist`.

| Configuração | Valor |
|---|---|
| Framework Preset | `Other` |
| Root Directory | `apps/frontend` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` ou o padrão detetado pela Vercel |

O passo a passo está em [`docs/DEPLOY-VERCEL.md`](docs/DEPLOY-VERCEL.md).

## Áreas ainda não implementadas

- `apps/backend/`: não contém uma API executável; o README local descreve o limite atual e o trabalho necessário.
- `database/migrations/`: ainda não há esquema SQL nem migrações. A escolha do modelo e das regras de negócio deve preceder a primeira migração.
- `infra/`: documenta a configuração atual. Não há infraestrutura de backend ou base de dados provisionada neste repositório.

A checklist de requisitos antes de qualquer uso operacional está em [`docs/CHECKLIST-PRODUCAO.md`](docs/CHECKLIST-PRODUCAO.md). A aplicação atual é apenas uma demonstração estática e não está preparada para gerir crédito real.
