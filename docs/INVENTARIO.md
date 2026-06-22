# Inventário de Conteúdo & Mapa de Fontes

Projeto: **Landing page comparativa das novas portarias — Condomínio Jardim Clube da Barra (JCB)**
Levantamento feito antes da implementação. Todo o conteúdo textual e visual foi
transcrito **exatamente** da apresentação; nada foi inventado. Onde a fonte não
traz informação, usamos o estado **"Conteúdo em preparação"**.

## Fontes originais

| Fonte | Caminho | Observação |
| --- | --- | --- |
| Apresentação (PDF) | `~/Downloads/Comparativo de Novas Portarias -EDITAVEL FINAL Jardim Clube da Barra (editavel).pdf` | 19 páginas. Inclui a **Planilha de Projetos** (pág. 18), ausente do texto do PPTX. |
| Apresentação (PPTX) | `~/Downloads/…(editavel) (1).pptx` | 18 slides. Mesma narrativa do PDF. |
| Renders embutidos | extraídos do PDF (PyMuPDF) | Imagens originais estavam em EMF no PPTX; rasterizadas a partir do PDF. |
| Fotos do estado atual | `~/Desktop/projeto-jcb/fotos antes/` | 7 fotos da portaria existente. |
| Marca / hero | `~/Desktop/projeto-jcb/{logo-jcb.png, nova-guarita-hero1.png, placa-jcb.png}` | Logo oficial + renders fotorrealistas. |

## Estrutura da apresentação (página → conteúdo)

| Pág. | Seção | Vira na landing |
| --- | --- | --- |
| 1 | Capa — Retrofit das Portarias de Acesso | Hero |
| 2–3 | Como é hoje (Situação Atual) + vulnerabilidades | Seção "Situação Atual" |
| 4–7 | Proposta 1 — Empresa A (Arktetar) | Projeto 01 |
| 8–11 | Proposta 2 — Empresa B (Nilo Sérgio) | Projeto 02 |
| 12–15 | Proposta 3 — Empresa C (Samanta) | Projeto 03 |
| 16 | Proposta 4 — Empresa D (AD Lopes) — *não apresentou projeto* | Projeto 04 |
| 17 | Comparação Visual e Plástica | Seção "Comparação Plástica" |
| 18 | Planilha de Projetos (orçamento por disciplina) | Seção "Planilha" |
| 19 | Matriz de Decisão Comparativa | Seção "Matriz" |
| — | *(reservado)* | Projeto 05 — `visivel: false` |

## Os cinco projetos

| # | Proposta | Autor | Plástica | Estado |
| --- | --- | --- | --- | --- |
| 01 | Empresa A | Arktetar | Imponente & Futurista | Completo (4 renders) |
| 02 | Empresa B | Nilo Sérgio | Minimalista & Sóbrio | Completo (4 renders) |
| 03 | Empresa C | Samanta | Confortável & Painéis de Madeira | Completo (4 renders) |
| 04 | Empresa D | AD Lopes | Funcional / Retrofit | Texto completo, **sem renders** (não apresentou projeto) |
| 05 | Empresa E | AERA | Arquitetura que acolhe | Completo (6 renders) — `visivel: true` |

### Projeto 05 — Empresa E (AERA)
- **Texto:** `~/Desktop/projeto-jcb/texto projeto 05 - E AERA.rtf` (Acolhimento, Segurança, Natureza, Valorização).
- **Imagens:** `~/Desktop/projeto-jcb/fotos/` → `empresa-e-*.jpg`
  (`nova-guarita-hero1` → hero, `portaria-dulcídio` → guarita acesso Dulcídio Cardoso,
  `placa-jcb` → placa, `entrada-pedestre` → pedestre, `cabine-vista-interna` → cabine,
  `almoxerifado` → encomendas).

## Mapa de imagens (origem → arquivo publicado)

Todas otimizadas com `sips` para `public/img/` (JPEG, ~1200–2000 px).

### Marca e hero
| Publicado | Origem |
| --- | --- |
| `logo-jcb.png` | `logo-jcb.png` (logo oficial verde) |
| `hero-portaria.jpg` | `nova-guarita-hero1.png` (render fotorrealista da nova portaria) |
| `placa-jcb.jpg` | `placa-jcb.png` (render da placa "1981 Jardim Clube da Barra") |

### Situação atual (3 fotos, conforme solicitado)
| Publicado | Origem |
| --- | --- |
| `atual-portaria.jpg` | `~/Downloads/fundos-atual.HEIC` (guarita e acesso atuais) |
| `atual-interna.jpg` | `~/Downloads/interna-atual.HEIC` (interior da guarita) |
| `atual-aerea.jpg` | vista aérea (PDF pág. 2) |

### Renders por proposta (extraídos do PDF)
| Publicado | Origem (página do PDF) |
| --- | --- |
| `empresa-a-frente.jpg` | pág. 4 — portaria da frente |
| `empresa-a-fundos.jpg` | pág. 6 — portaria dos fundos |
| `empresa-a-perspectivas.jpg` | pág. 5 — perspectivas |
| `empresa-a-elevacao.jpg` | pág. 5 — elevação frontal |
| `empresa-b-frente.jpg` | pág. 8 — vista geral |
| `empresa-b-cobertura.jpg` | pág. 9 — cobertura/acesso |
| `empresa-b-lateral.jpg` | pág. 9 — integração ao paisagismo |
| `empresa-b-implantacao.jpg` | pág. 10 — implantação |
| `empresa-c-vista.jpg` | pág. 12 — vista geral |
| `empresa-c-acesso.jpg` | pág. 12 — acesso/eclusa |
| `empresa-c-perspectiva.jpg` | pág. 13 — posto de fiscalização |
| `empresa-c-planta.jpg` | pág. 12 — planta |

> **Não publicado por ausência na fonte:** renders da Empresa D (não apresentou
> projeto) e qualquer material do Projeto 05.

## Decisões de fidelidade

- **Textos**: transcrição literal da apresentação (incluindo "MÁXIMA (Vencedor)",
  "Transparência 360° (Não Espec.)", etc.). Pequenas correções apenas de
  espaçamento/quebra herdadas da exportação do PPTX.
- **Planilha**: a apresentação lista disciplinas e entregáveis **sem valores
  fechados**. As colunas de valor permanecem como "Em preparação" — nada estimado.
- **Projeto 05**: estrutura pronta no código, controlada pela variável `visivel`.
- **Imagem placeholder "COMO É HOJE (SUBSTITUÍVEL)"** do PDF (portão de luxo
  genérico) foi **descartada** por ser marcada como substituível; usamos as fotos
  reais da pasta `fotos antes/`.
