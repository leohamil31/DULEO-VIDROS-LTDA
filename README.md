# Duleo Vidros · Site institucional

Site da Duleo Vidros: esquadrias de alumínio, vidros temperados e fabricação sob medida em Curitiba e região.

**Site no ar (GitHub Pages):** https://leohamil31.github.io/DULEO-VIDROS-LTDA/
**Vercel:** cada push na `main` também publica na Vercel, depois de importar o repositório (veja "Deploy na Vercel").

React 19 + TypeScript (strict) + Tailwind CSS v4. As páginas são **pré-renderizadas no build** (HTML completo para o Google) e
hidratadas no navegador. Sem framework pesado: o build é um script de ~100 linhas com esbuild.

```
src/config.ts            dados da empresa (WhatsApp, endereço, horário, coordenadas, CNPJ): edite aqui
src/produtos.tsx         lista de produtos (fotos em public/img/produtos/<id>.webp|jpg)
src/seo.ts               title, description, canonical, Open Graph, Twitter Card, GEO e JSON-LD (Schema.org)
src/styles.css           design tokens (@theme), vidro, efeitos e animações
src/pages/               Home, Produtos, Sobre, Política de privacidade
src/components/          cabeçalho, rodapé, formulário, cartões, animações (Motion.tsx), banner LGPD, mapa com consentimento
public/                  imagens e fontes (Inter, hospedada no próprio site)
scripts/build.mjs        build: bundle + CSS + pré-renderização + sitemap/robots → dist/
backend/                 API opcional + painel admin (Node 22.13+, SQLite)
```

## Desenvolvimento

```powershell
npm install
npm run build        # gera dist/
npm run typecheck    # TypeScript strict
npm start            # serve dist/ + API em http://localhost:3000 (veja "Backend" abaixo)
```

O GitHub Actions (`.github/workflows/pages.yml`) roda typecheck + build e publica `dist/` a cada push na `main`.

## Deploy na Vercel

Configuração em `vercel.json` (build, pasta `dist/`, cabeçalhos de segurança e cache). Uma vez só:

1. Entre em https://vercel.com com a conta do GitHub.
2. **Add New → Project**, escolha `DULEO-VIDROS-LTDA` e clique em **Deploy**. Não precisa mudar nenhuma opção.

Depois disso, todo push na `main` publica sozinho. O endereço do site (canonical, Open Graph, sitemap) passa a usar o
domínio de produção da Vercel automaticamente; para forçar outro, defina a variável `SITE_URL` no projeto da Vercel.

## Dois modos de funcionamento

| | GitHub Pages (estático) | Servidor Node (`backend/`) |
|---|---|---|
| Páginas | ✅ | ✅ |
| Formulário de orçamento | abre o WhatsApp com o pedido já preenchido | grava o pedido no banco para o atendente retornar |
| Painel admin | ❌ (não existe no Pages) | ✅ em `/admin` |

`npm run build` gera o site estático (GitHub Pages e Vercel): o formulário abre o WhatsApp. `npm run build:servidor` gera o site para o backend Node: o formulário grava pela API.

## Backend

Requer **Node 22.13+** (usa `node:sqlite`). Rode `npm run build:servidor` antes: o servidor entrega a pasta `dist/`, e esse build faz o formulário gravar no banco em vez de abrir o WhatsApp.

```powershell
cd backend
copy .env.example .env
node gerar-hash.js          # digite a senha do painel (mín. 16 caracteres) e cole o resultado em ADMIN_PASSWORD_HASH
node --disable-warning=ExperimentalWarning server.js
```
- Site: http://localhost:3000
- Painel: http://localhost:3000/admin

Em produção, publique atrás de um proxy com HTTPS (nginx, Caddy) e defina `TRUST_PROXY=1` no `.env`.

O servidor só entrega páginas `.html`, `robots.txt`, `sitemap.xml` e as pastas `assets/`, `img/` e `fonts/` de `dist/`.
`backend/`, `src/`, `.env`, `.git` e o banco nunca são servidos.

## Editar conteúdo

1. **Contato, endereço, horário:** `src/config.ts`. Preencha também `geo` (coordenadas do pino no Google Maps) e `cnpj` para o SEO local.
2. **Produtos:** `src/produtos.tsx`. Para trocar a foto, substitua `public/img/produtos/<id>.jpg` e `<id>.webp` / `<id>-480.webp` (800×533).
3. **Cache:** os arquivos de `dist/assets/` têm hash no nome; não é preciso versionar à mão.

## Acessibilidade, desempenho e privacidade

- HTML semântico (header/nav/main/footer), link "Pular para o conteúdo", foco visível, menus operáveis por teclado (Tab/Escape),
  formulário com `label`, `aria-invalid` e mensagens ligadas por `aria-describedby`. Contraste ≥ 6:1 em todos os textos.
- Animações (todas desligadas com `prefers-reduced-motion`): títulos que sobem palavra por palavra, faixa de texto que corre com a
  rolagem, etapas em cartões empilhados, cabeçalho que some ao descer, botão do WhatsApp que some perto do contato e
  microinterações no formulário (campo com erro treme, botão carregando → ✓). Só `transform`/`opacity`, sem loops infinitos.
- LGPD: sem cookies próprios nem rastreadores; o mapa do Google só carrega com consentimento (guardado no `localStorage`).
  Fontes hospedadas no próprio site (sem Google Fonts). Política em `privacidade.html`.

## Fluxo do cliente

- Todo "Pedir orçamento" de um produto leva ao formulário **já com o produto escolhido** (`./?produto=<id>#contato`).
- O telefone é formatado enquanto o cliente digita: (41) 99999-9999.
- O site não exibe preços. Linha, cor, modelo e medidas são combinados pelo atendente.

## API (backend)

| Método | Rota | Acesso |
|---|---|---|
| POST | `/api/contatos` (5 por 10 min por IP, só `application/json`, campo-armadilha contra robôs) | público |
| POST | `/api/admin/login` (bloqueio progressivo) | senha |
| POST | `/api/admin/logout` | token |
| GET | `/api/admin/orcamentos`, `/contatos`, `/clientes` | token (expira em 2h, ou 30 min sem uso) |
| PATCH | `/api/admin/orcamentos/:id` (status), `/contatos/:id` (lido) | token |
