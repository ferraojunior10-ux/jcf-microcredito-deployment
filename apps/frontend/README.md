# Frontend — JCF Microcrédito

Aplicação demonstrativa estática em TypeScript, com 11 ecrãs, interface em português de Moçambique e moeda MZN. Os dados são simulados e guardados no `localStorage` do navegador.

**Não é um sistema financeiro de produção.** Não existe API, autenticação ou persistência partilhada. Não use dados reais de clientes.

## Desenvolvimento

Requer Node.js `20.19+` (Node 22 recomendado) e npm. Dentro de `apps/frontend`:

```bash
npm ci
npm run check
npm run dev
```

O site local fica em `http://localhost:4173`. `npm run dev` executa o build e inicia o servidor local; `npm run build` escreve os ficheiros estáticos em `dist/`.

## Vercel

Defina a **Root Directory** do projeto Vercel como `apps/frontend`. A configuração `vercel.json` nesta pasta usa `npm run build` e publica `dist/`. Não é necessário configurar variáveis de ambiente para a demonstração.
