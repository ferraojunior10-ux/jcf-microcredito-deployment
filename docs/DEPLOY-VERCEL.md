# Guia de deploy — GitHub e Vercel

O repositório GitHub é `ferraojunior10-ux/jcf-microcredito-deployment`. A aplicação frontend está em `apps/frontend`; não selecione a raiz geral do monorepo como diretório de build.

## Testar localmente

Requer Node.js `20.19+` (Node 22 recomendado) e npm:

```bash
cd apps/frontend
npm ci
npm run check
npm run dev
```

A aplicação local fica em `http://localhost:4173`. Os testes verificam TypeScript, os seis casos automatizados e os ficheiros do build.

## Importar na Vercel

1. Na Vercel, escolha **Add New → Project → Import Git Repository** e selecione `jcf-microcredito-deployment`.
2. Em **Root Directory**, selecione `apps/frontend` (e confirme a alteração se aparecer um botão de confirmação).
3. Use estes valores caso sejam pedidos:

| Campo | Valor |
|---|---|
| Framework Preset | `Other` |
| Root Directory | `apps/frontend` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` ou o padrão detetado pela Vercel |
| Environment Variables | Nenhuma obrigatória para a demonstração |

O ficheiro `apps/frontend/vercel.json` define o build e a pasta de saída. Depois de iniciar o deploy, aguarde o estado **Ready** e abra o URL apresentado pela Vercel.

## Verificações após o deploy

- Navegar pelos 11 módulos em computador e telemóvel.
- Usar apenas registos fictícios; os dados ficam no armazenamento local daquele navegador.
- Confirmar rotas demonstrativas como `/#/clientes`, `/#/pagamentos` e `/#/relatorios`.
- Confirmar que não se está a tratar a demonstração como um sistema financeiro operacional.

## Diagnóstico

- **`tsc: not found`**: verificar se a Vercel instalou as `devDependencies` da pasta `apps/frontend`.
- **`dist/index.html` não encontrado**: confirmar `Root Directory = apps/frontend`, `npm run build` e `Output Directory = dist`.
- **Página sem estilos**: confirmar o build e o caminho `/public/styles.css`.
- **Repositório não aparece**: confirmar acesso da integração GitHub/Vercel ao repositório privado.

## Segurança

Este deploy publica apenas uma demonstração frontend. Não inserir dados reais de clientes nem usar os registos de pagamento como comprovativos. Backend, PostgreSQL, autenticação, permissões, auditoria e revisão regulatória ainda precisam de ser implementados e avaliados separadamente.
