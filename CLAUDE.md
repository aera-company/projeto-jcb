# Comparativo de Novas Portarias — Jardim Clube da Barra

Landing page **Astro estática** (zero JS por padrão, CSS único) que apresenta a
análise comparativa das propostas de retrofit das portarias do Condomínio Jardim
Clube da Barra (JCB).

## Princípio de conteúdo

Todo o conteúdo vem da apresentação original e foi transcrito **exatamente**.
**Não inventar dados ausentes** — usar o estado "Conteúdo em preparação".
O levantamento e o mapa de fontes estão em [`docs/INVENTARIO.md`](docs/INVENTARIO.md).

## Onde mexer

- `src/data/conteudo.ts` — **fonte única** de textos, imagens e dos 5 projetos.
  A página é montada a partir daqui. Quase toda edição acontece neste arquivo.
- `src/pages/index.astro` — monta as seções iterando sobre `conteudo.ts`.
- `src/styles/global.css` — design system (tokens + componentes).
- `src/layouts/Layout.astro` — `<head>` (SEO, Open Graph, fontes).
- `public/img/` — imagens otimizadas.

## Os cinco projetos

O array `projetos` em `conteudo.ts` contém 5 entradas (Empresas A–E). Cada uma
tem a variável de exibição `visivel`. O Projeto 05 (`id: "empresa-e"`) vem com
`visivel: false` e aparece como "Conteúdo em preparação" até ser preenchido e
ligado. Instruções no [README](README.md).

## Comandos

`npm run dev` (`:4321`) · `npm run lint` (`astro check`) · `npm run build`
(check + estático em `dist/`) · `npm run preview`.
