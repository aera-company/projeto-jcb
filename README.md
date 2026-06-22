# Comparativo de Novas Portarias — Jardim Clube da Barra

Landing page estática que apresenta a **análise comparativa das propostas de
retrofit das portarias de acesso** do Condomínio Jardim Clube da Barra (JCB).
Construída sobre a base **Astro** (saída estática, zero JS por padrão), pronta
para deploy na Vercel.

> Todo o conteúdo (textos, fotos e planilha) foi transcrito **exatamente** da
> apresentação original. Onde a fonte não traz dado, usamos o estado
> **"Conteúdo em preparação"** — nada é inventado. Veja o levantamento completo
> em [`docs/INVENTARIO.md`](docs/INVENTARIO.md).

## Stack

- **Astro** `^6` — saída estática, CSS único em `src/styles/global.css`
- **TypeScript** — conteúdo tipado em `src/data/conteudo.ts`
- `astro check` como verificação de tipos (lint)
- Sem framework de CSS e sem dependências de runtime

## Comandos

| Comando           | Ação                                            |
| ----------------- | ----------------------------------------------- |
| `npm install`     | Instala as dependências                         |
| `npm run dev`     | Servidor de desenvolvimento (`:4321`)           |
| `npm run lint`    | Verificação de tipos (`astro check`)            |
| `npm run build`   | `astro check` + build estático em `./dist/`     |
| `npm run preview` | Pré-visualiza o build local                     |

## Estrutura

```
src/
├── data/conteudo.ts     # ⭐ TODO o conteúdo (textos, imagens, projetos)
├── layouts/Layout.astro # <head>: SEO, Open Graph, fontes
├── pages/index.astro    # monta as seções a partir de conteudo.ts
└── styles/global.css    # design system (tokens + componentes)
public/
└── img/                 # imagens otimizadas (hero, fotos, renders)
docs/
└── INVENTARIO.md        # inventário de conteúdo e mapa de fontes
```

A página é montada inteiramente a partir de `src/data/conteudo.ts`. **Para
editar o site, na quase totalidade dos casos basta alterar esse arquivo** — não
é preciso mexer em HTML ou CSS.

## Como editar o conteúdo

Abra [`src/data/conteudo.ts`](src/data/conteudo.ts):

- **Capa / hero** → objeto `capa` (sobretítulo, título, subtítulo, imagem).
- **Situação atual** → objeto `situacaoAtual` (vulnerabilidades e fotos).
- **Projetos** → array `projetos` (um objeto por proposta).
- **Comparativo e matriz** → objetos `comparacaoPlastica` e `matriz`.
- **Planilha** → objeto `planilha` (grupos de disciplina e itens).

### Trocar ou adicionar imagens

1. Coloque o arquivo em `public/img/` (recomendado: JPEG, largura ~1200–2000 px).
2. Referencie pelo caminho público, ex.: `src: "/img/meu-arquivo.jpg"`.
3. Sempre preencha o `alt` (acessibilidade) e, opcionalmente, a `legenda`.

## Incluir o 5º projeto (Empresa E)

A estrutura já contempla **cinco projetos**. O 5º vem desligado e é controlado
pela variável de exibição `visivel` em `src/data/conteudo.ts`.

1. Localize o objeto com `id: "empresa-e"` no array `projetos`.
2. Preencha `autor`, `titulo`, `tagline`, `conceito`, `diferenciais` e, se
   houver, `destaqueEstetico`.
3. Adicione os renders em `public/img/` e liste-os em `renders`
   (`{ src, alt, legenda }`).
4. **Troque `visivel: false` para `visivel: true`.**

Pronto: a seção passa a ser renderizada com todo o conteúdo. Enquanto `visivel`
estiver `false`, o projeto aparece como **"Conteúdo em preparação"** (espaço
reservado). O mesmo mecanismo serve para ligar/desligar qualquer projeto.

> Observação: a **Empresa D** está visível porém **sem renders** (não apresentou
> projeto). A galeria dela mostra automaticamente o aviso de conteúdo visual em
> preparação. Quando os renders chegarem, basta preencher o array `renders` dela.

## Publicação (Vercel)

1. Faça push do repositório para o GitHub.
2. Em [vercel.com/new](https://vercel.com/new), importe o repositório.
3. A Vercel detecta o Astro automaticamente (config em `vercel.json`:
   framework `astro`, build `astro build`, saída `dist/`). **Sem configuração
   adicional.**
4. Cada `push` publica uma nova versão.

> Se for definir um domínio próprio, descomente e ajuste `site` em
> `astro.config.mjs` para gerar URLs canônicas e Open Graph absolutos.
