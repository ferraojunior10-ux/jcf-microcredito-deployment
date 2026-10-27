# JCF Microcrédito — Web Demo para Vercel

**Versão 1.1.0** · 11 ecrãs · TypeScript · Interface em português (Moçambique) · Moeda MZN.

> **DEMONSTRAÇÃO PÚBLICA:** Esta é uma interface demonstrativa, **não** um sistema financeiro de produção. Não inserir dados pessoais ou financeiros reais. Não existe servidor de base de dados, autenticação, permissões, processamento de dinheiro ou partilha entre utilizadores. As operações são simulações guardadas no armazenamento local do navegador.

## Ecrãs incluídos

1. Painel de controlo
2. Clientes
3. Solicitações de crédito
4. Empréstimos
5. Pagamentos
6. Cobranças
7. Garantias
8. Contratos
9. Relatórios (exportação CSV demonstrativa)
10. Equipa e acessos (visualização, sem permissões efetivas)
11. Definições

## Publicar na Vercel

O conteúdo do ZIP deve estar **na raiz** do repositório GitHub: `package.json`, `index.html`, `src/`, `public/`, `scripts/`, `vercel.json`.

1. Extrair o ZIP e abrir a pasta `JCF-Microcredito-Vercel` no VS Code.
2. Enviar o código a um repositório GitHub novo ou vazio. Não fazer `git push --force` sobre um repositório existente.
3. Na Vercel, selecionar **Add New → Project → Import Git Repository**.
4. Configurar **Framework Preset: Other**, **Root Directory: `./`**, **Build Command: `npm run build`**, **Output Directory: `dist`**. O ficheiro `vercel.json` já define as duas últimas opções.
5. Confirmar Deploy. Quando aparecer **Ready**, abrir o domínio indicado pela Vercel (por exemplo `nomedoprojeto.vercel.app`, atribuído pela plataforma, não definido aqui).
6. Confirmar o dashboard e as 11 áreas, em desktop e telemóvel. Testar criar um cliente **fictício** e atualizar a página. Os dados não serão sincronizados noutros navegadores.

Ver [GUIA-DEPLOY-VERCEL.md](GUIA-DEPLOY-VERCEL.md) para comandos Git exatos e diagnóstico.

## Testar no Windows / VS Code

Requer Node.js 20.19+ ou 22+, npm e acesso ao registo npm.

```powershell
npm install
npm run check
npm start
```

Aceder a `http://localhost:4173`. O build web é `dist/`. **Não é necessário abrir HTML por duplo clique**; Vercel disponibiliza `index.html` através do endereço online, como qualquer aplicação web.

## Verificações automáticas

O GitHub Actions corre `npm ci` quando houver um `package-lock.json` ou `npm install` caso contrário, depois `npm run check`, conferindo TypeScript, seis testes e o build da pasta `dist/`.

## Implementação técnica

- Frontend: TypeScript e módulos JavaScript nativos.
- Navegação: rotas de hash (`#/clientes`), funcionam em hospedagem estática sem reescritas.
- Hosting: site estático na Vercel; sem funções de servidor.
- Dados: gerados em `src/data.ts`; guardados via `localStorage` no navegador.
- Segurança demonstrativa: cabeçalhos HTTP, CSP e proibição de indexação. **Estas medidas não substituem controlo de acesso real.**
- `preview-dashboard.png` é uma ilustração; `CAPTURA-DASHBOARD-REAL.png`, se incluída, é uma captura real de teste.

## Limites para produção financeira

A interface pode ficar online, mas **não pode gerir créditos reais** sem: banco de dados PostgreSQL, API, login seguro e MFA, permissões por função, validação de documentos e consentimento, auditoria imutável, cálculo regulado de juros/prestações/mora, integrações seguras de pagamentos, reconciliação, backups, monitorização, testes end-to-end e revisão jurídica. Ver [CHECKLIST-PRODUCAO.md](CHECKLIST-PRODUCAO.md).

Nenhum `push`, merge ou deploy foi executado ao preparar este ZIP.
