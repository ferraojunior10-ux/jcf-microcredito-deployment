# Guia de deploy — GitHub e Vercel

O repositório GitHub é [`ferraojunior10-ux/jcf-microcredito-deployment`](https://github.com/ferraojunior10-ux/jcf-microcredito-deployment). O frontend está em `apps/frontend`. Como este repositório é um monorepo, **não selecione a raiz geral do repositório como diretório de build na Vercel**.

## Testar localmente

Requer Node.js `20.19+` (Node 22 recomendado) e npm. A partir da raiz do repositório:

```bash
cd apps/frontend
npm ci
npm run check
npm run dev
```

Abra `http://localhost:4173`. `npm run check` valida o TypeScript, compila o frontend e executa os testes automáticos. O build estático fica em `apps/frontend/dist/`.

## Configuração Vercel

1. Na Vercel, escolha **Add New → Project → Import Git Repository** e selecione `jcf-microcredito-deployment`.
2. Em **Root Directory**, selecione `apps/frontend` e confirme a alteração, se a interface pedir.
3. Use estes valores caso sejam pedidos:

| Campo | Valor |
|---|---|
| Framework Preset | `Other` |
| Root Directory | `apps/frontend` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` ou o padrão detetado pela Vercel |
| Environment Variables | Nenhuma obrigatória para a demonstração |

O ficheiro `apps/frontend/vercel.json` define o comando de build e a pasta de saída. Aguarde o estado **Ready** e abra o URL indicado pela Vercel.

## Verificações após o deploy

- Testar os seis painéis: Administrador, Gestor de Crédito, Analista de Crédito, Tesouraria/Caixa, Agente de Cobrança e Cliente.
- Verificar a navegação em computador e telemóvel.
- Usar apenas registos fictícios; os dados ficam no armazenamento local daquele navegador.
- Confirmar que não se está a tratar a demonstração como um sistema financeiro operacional.

## Diagnóstico

- **`tsc: not found`**: verificar se a Vercel instalou as `devDependencies` de `apps/frontend`.
- **`dist/index.html` não encontrado**: confirmar `Root Directory = apps/frontend`, `npm run build` e `Output Directory = dist`.
- **Página sem estilos**: confirmar o build e o caminho `/public/styles.css`.
- **Repositório não aparece**: confirmar que a integração GitHub da Vercel tem acesso a este repositório privado.

## Segurança e limitações

Este deploy publica apenas uma demonstração frontend. A interface não implementa autenticação ou autorização segura no servidor. Não introduza dados reais nem use registos de pagamento como comprovativos. Backend, base de dados, permissões, auditoria, integração de pagamentos e revisão regulatória ainda precisam de ser implementados e avaliados separadamente; consulte [`CHECKLIST-PRODUCAO.md`](CHECKLIST-PRODUCAO.md).
