# Site

Landing page estática em HTML, CSS e JavaScript, sem dependências.

## Estrutura

- `index.html`: página principal.
- `privacidade.html`: política de privacidade.
- `404.html`: página de erro.
- `css/styles.css`: estilos e variáveis de tema.
- `js/main.js`: abas da grade de horários e galeria guiada pela rolagem.
- `fonts/`: fontes locais (licença SIL OFL).
- `img/`: imagens em WebP, sem metadados.
- `_headers`: cabeçalhos de segurança e cache.
- `robots.txt` e `sitemap.xml`.

## Antes de publicar

1. Se mudar de domínio, atualizar a URL em `index.html`, `robots.txt` e `sitemap.xml`.
2. Preencher os campos `[PREENCHER]` em `privacidade.html`.

## Publicação

Publicado pelo GitHub Pages a partir da branch `main`, pasta raiz.
O GitHub Pages ignora `_headers`; a política de conteúdo vai em `<meta>` nas páginas.
Em Cloudflare Pages ou Netlify, o `_headers` passa a valer.
