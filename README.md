# Ervas do Sol

Site em React e Vite, sem servidor nem base de dados. Publicado na Vercel.

## Correr em local

Requer Node.js 20.19 ou superior.

```bash
npm install
npm run dev
```

Abrir http://localhost:5173/. O sistema de design está em http://localhost:5173/sistema e em `docs/DESIGN_SYSTEM.md`.

## Publicar

1. Fazer push da branch `editorial-v1`. A Vercel cria um endereço de pré-visualização.
2. Ver o site nesse endereço, no telemóvel e no computador.
3. Juntar `editorial-v1` a `main`. A Vercel publica `main`.

Para voltar atrás: na Vercel, abrir o projeto e usar Instant Rollback, ou reverter o merge no GitHub.

## Mudar conteúdos

Tudo em `src/jardim/content/`:

| Ficheiro | O que tem |
| --- | --- |
| `site.js` | Lema, Instagram, WhatsApp, navegação |
| `photos.js` | Todas as fotografias, a galeria e o que falta em cada lugar |
| `collections.js` | Coleções e produtos |
| `journal.js` | Diário do jardim |
| `articles.js` | Artigos do diário, cada um com a sua página |
| `story.js` | História da autora |
| `en.js` | Versão inglesa: textos, endereços e SEO em inglês |
| `ui.js` | Botões e pequenas frases, nas duas línguas |
| `seo.js` | Título e descrição de cada página no Google |

**Fotografias:** guardar em `public/jardim/` e, em `photos.js`, trocar `photo(...)` por `own('jardim/nome.jpg', 'descrição')`.

**WhatsApp:** em `site.js`. Com `enabled: false`, aparece como "Em breve".

**Inglês:** a versão inglesa está em `/en`. Um texto novo em português precisa da tradução em `en.js`, com a mesma chave. Uma entrada do diário ou um artigo sem tradução não aparece em inglês.

**Estatísticas:** Vercel Web Analytics, ligado em `src/main.jsx`. Os números estão na Vercel, no separador Analytics.

**Endereços antigos:** a lista de redirecionamentos está em `vercel.json`.
