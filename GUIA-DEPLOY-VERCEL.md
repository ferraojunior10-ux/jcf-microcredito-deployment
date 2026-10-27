# Guia passo a passo — GitHub e Vercel

## 1. Preparar no computador Windows

Extrair o ZIP, abrir a pasta `JCF-Microcredito-Vercel` no VS Code, abrir Terminal → PowerShell:

```powershell
node -v
npm -v
npm install
npm run check
```

O resultado esperado é `6 tests`, sem falhas. Não enviar `node_modules` nem `.env` para o GitHub.

## 2. Publicar no GitHub

**Opção segura: criar um repositório novo vazio na tua conta GitHub**, por exemplo `jcf-microcredito-web` (não marcar `Initialize with README`, pois o ZIP já contém README). Copiar o URL HTTPS que o GitHub apresentar.

```powershell
git init
git branch -M main
git add .
git commit -m "feat: JCF Microcredito demo para Vercel"
git remote add origin https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
git push -u origin main
```

Substituir `SEU-USUARIO/SEU-REPOSITORIO` pelo repositório **que realmente criaste**. Se já existir `origin`, verificar com `git remote -v` antes de usar `git remote set-url origin ...`. Se o GitHub recusar o push por histórico divergente, **não usar `--force`**; confirmar primeiro qual projeto deve ser preservado.

## 3. Ligar à Vercel

1. Abrir https://vercel.com/new e iniciar sessão com a conta autorizada.
2. **Import Git Repository** → selecionar o repositório que acabou de receber o push.
3. Se a Vercel perguntar os parâmetros:

| Campo | Valor |
|---|---|
| Framework Preset | `Other` |
| Root Directory | `./` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` (padrão) |
| Environment Variables | Nenhuma obrigatória para a demo |

4. Clicar **Deploy** e confirmar o estado **Ready**.
5. Abrir o URL `https://<nome-gerado-pela-vercel>.vercel.app` mostrado no painel, e testar `/#/clientes`, `/#/pagamentos`, `/#/relatorios`.

## 4. Verificações após publicação

- Abrir no telemóvel e no computador.
- Navegar pelos 11 módulos.
- Registar um cliente **fictício**, recarregar e verificar persistência apenas no mesmo navegador.
- Exportar o CSV demonstrativo.
- Confirmar que num navegador privado/novo os dados não foram partilhados.
- Confirmar que as informações do ambiente indicam claramente **DEMONSTRAÇÃO**.

## Se o deploy falhar

- `tsc: not found`: confirmar que a Vercel instalou `devDependencies` usando `npm install`.
- `dist/index.html not found`: confirmar `npm run build`, diretório raiz `./` e `dist` como saída.
- Página sem estilos: verificar se `/public/styles.css` é servido normalmente.
- Repositório não aparece: confirmar conta GitHub/organização conectada e permissões da integração Vercel.

## Aviso de segurança

**Não operar com informações reais de clientes e nem desembolsar créditos através deste projeto.** A Vercel hospeda o frontend estático. O backend, PostgreSQL e autenticação devem ser desenvolvidos e avaliados separadamente antes de uso operacional.
