# Frontend — JCF Microcrédito

Aplicação demonstrativa estática em TypeScript, com seis painéis independentes, interface em português de Moçambique e moeda MZN. Os dados são simulados e guardados no `localStorage` do navegador.

Os perfis de demonstração são Administrador, Gestor de Crédito, Analista de Crédito, Tesouraria/Caixa, Agente de Cobrança e Cliente.

> **Não é um sistema financeiro de produção.** Não existe API, autenticação ou persistência partilhada. A seleção de perfil e as permissões são apenas demonstrações no browser. Não use dados reais de clientes nem movimentos como comprovativos financeiros.

## Executar localmente

Requer Node.js `20.19+` (Node 22 recomendado) e npm. A partir da raiz do repositório:

```bash
cd apps/frontend
npm ci
npm run check
npm run dev
```

Abra [http://localhost:4173](http://localhost:4173). `npm run dev` compila a aplicação e inicia o servidor local. `npm run build` gera o site estático em `dist/`; `npm start` inicia o servidor local depois do build.

## Deploy na Vercel

Defina **Root Directory** como `apps/frontend` e publique a pasta `dist/` com `npm run build`. Framework Preset: `Other`. Não são necessárias variáveis de ambiente para esta demonstração. Consulte [`../../docs/DEPLOY-VERCEL.md`](../../docs/DEPLOY-VERCEL.md).

## Estrutura principal

- `src/app.ts` — renderização e fluxos dos seis painéis.
- `src/roles.ts` — perfis, rotas e controlos demonstrativos por função.
- `src/data.ts` — dados fictícios e operações de simulação.
- `public/styles.css` — interface responsiva.
- `tests/` — testes de dados, interface e perfis.
- `scripts/build.mjs` — compilação para `dist/`.
- `vercel.json` — build e configuração de alojamento estático com cabeçalhos de segurança e `noindex`.
