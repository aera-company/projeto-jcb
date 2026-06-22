/**
 * CONTEÚDO DA LANDING PAGE — Comparativo de Novas Portarias
 * Condomínio Jardim Clube da Barra (JCB) • 2026
 *
 * ─────────────────────────────────────────────────────────────────────────
 * FONTE: todo o conteúdo deste arquivo foi transcrito EXATAMENTE da
 * apresentação "Comparativo de Novas Portarias — Jardim Clube da Barra
 * (editável)" (PDF de 19 páginas / PPTX de 18 slides). Veja o mapa de
 * fontes em `docs/INVENTARIO.md`.
 *
 * REGRA: não inventar informações ausentes. Onde a apresentação não traz
 * dado (ex.: renders da Empresa D, valores da planilha, Projeto 05),
 * usamos o estado "Conteúdo em preparação".
 *
 * COMO EDITAR: este é o único arquivo que precisa ser tocado para atualizar
 * textos, imagens e a lista de projetos. Instruções completas no README.md.
 * ─────────────────────────────────────────────────────────────────────────
 */

export interface Render {
  src: string;
  alt: string;
  legenda?: string;
}

export interface Diferencial {
  titulo: string;
  texto: string;
}

export interface Projeto {
  /** identificador usado em âncoras/URLs (ex.: "empresa-a") */
  id: string;
  /** número exibido (ex.: "01") */
  numero: string;
  /** rótulo da proposta (ex.: "Empresa A") */
  empresa: string;
  /** autoria do conceito (ex.: "Arktetar") */
  autor: string;
  /** título da plástica (ex.: "Imponente & Futurista") */
  titulo: string;
  /** linha de apoio (ex.: "Plástica e Identidade Visual") */
  tagline: string;
  /**
   * VARIÁVEL DE EXIBIÇÃO.
   * `true`  → a seção do projeto é renderizada normalmente.
   * `false` → a seção aparece como "Conteúdo em preparação".
   * Use para ligar/desligar o Projeto 05 quando o material chegar.
   */
  visivel: boolean;
  /** parágrafos do conceito (transcrição literal) */
  conceito: string[];
  /** texto do "Destaque Estético", se houver */
  destaqueEstetico?: string;
  /** título do bloco de diferenciais (ex.: "Diferenciais Tecnológicos") */
  diferenciaisTitulo?: string;
  /** lista de diferenciais (segurança, logística, escopo…) */
  diferenciais: Diferencial[];
  /** imagens/renders do projeto */
  renders: Render[];
  /** imagem usada na faixa "Propostas em Imagem"; se ausente, usa renders[0] */
  heroComparativo?: string;
  /** rótulo do bloco sem imagens (ex.: "Não apresentou projeto") */
  notaVisualTag?: string;
  /** aviso quando faltam imagens (ex.: empresa não apresentou render) */
  notaVisual?: string;
}

/* ───────────────────────────── SITE / CAPA ───────────────────────────── */

export const site = {
  titulo: 'Comparativo de Novas Portarias — Jardim Clube da Barra',
  descricao:
    'Análise comparativa de plástica, estética e segurança para o retrofit das portarias de acesso do Condomínio Jardim Clube da Barra. Conceitos e arquitetura — 2026.',
  condominio: 'Condomínio Jardim Clube da Barra',
  selo: 'JCB 1981',
  ano: '2026',
};

export const capa = {
  sobretitulo: 'Retrofit das Portarias de Acesso',
  titulo: 'Conceitos & Arquitetura',
  subtitulo: 'Análise Comparativa de Plástica, Estética e Segurança',
  rodape: 'Condomínio Jardim Clube da Barra • 2026',
  imagem: '/img/hero-portaria.jpg',
};

/* ─────────────────────── SITUAÇÃO ATUAL (COMO É HOJE) ─────────────────── */

export const situacaoAtual = {
  rotulo: 'Avaliação de Estado Atual',
  titulo: 'Como é hoje (Situação Atual)',
  subtitulo: 'Vulnerabilidades Identificadas',
  introducao:
    'A portaria atual possui geometria e infraestrutura obsoletas frente à demanda de e-commerce e protocolos de segurança modernos.',
  vulnerabilidades: [
    {
      titulo: 'Falta de Clausura',
      texto:
        'Entrada direta para pedestres e carros sem eclusas com intertravamento.',
    },
    {
      titulo: 'Logística Comprometida',
      texto: 'Recebimento manual de entregas sem área segura de triagem.',
    },
    {
      titulo: 'Vão de Visão Reduzido',
      texto:
        'Baixa consciência situacional devido à disposição do posto dos porteiros.',
    },
  ] as Diferencial[],
  fotos: [
    {
      src: '/img/atual-portaria.jpg',
      alt: 'Guarita e acesso atuais, com os portões de morador e visitante.',
      legenda: 'Portaria e acesso atuais',
    },
    {
      src: '/img/atual-interna.jpg',
      alt: 'Interior da guarita atual: posto dos porteiros com monitores e área de encomendas.',
      legenda: 'Interior da guarita — posto dos porteiros',
    },
    {
      src: '/img/atual-aerea.jpg',
      alt: 'Vista aérea do entorno do condomínio entre a Av. das Américas e a Estrada Jardim Clube da Barra.',
      legenda: 'Implantação e entorno (vista aérea)',
    },
  ] as Render[],
};

/* ───────────────────────────── PROJETOS (5) ──────────────────────────── */

export const projetos: Projeto[] = [
  /* ── PROJETO 01 — EMPRESA A — ARKTETAR ───────────────────────────────── */
  {
    id: 'empresa-a',
    numero: '01',
    empresa: 'Empresa A',
    autor: 'Arktetar',
    titulo: 'Imponente & Futurista',
    tagline: 'Plástica e Identidade Visual',
    visivel: true,
    conceito: [
      'O conceito é baseado em uma volumetria imponente de design contemporâneo e tecnológico. Utiliza linhas angulares marcadas e superfícies que combinam esquadrias metálicas escuras com grandes planos de vidro.',
      'Uma portaria menor porém com as mesmas características da frente, já que o condomínio possui dois endereços (Av. Dulcio Cardoso).',
    ],
    destaqueEstetico:
      'Painel em ACM iluminado com letreiro em letras caixa em aço, que confere prestígio institucional e destaca a entrada do condomínio Jardim Clube da Barra na Avenida das Américas.',
    diferenciaisTitulo: 'Diferenciais Tecnológicos',
    diferenciais: [
      {
        titulo: 'Blindagem Nível III-A',
        texto:
          'Célula hermética integrada para porteiros com vidros policarbonatados anti-spalling, esquadria em aço balístico de ponta e passa-volumes blindado e intertravado.',
      },
      {
        titulo: 'Engenharia de Precisão',
        texto:
          'Toda a modelagem executada sob tecnologia BIM. Projeto elétrico com proteção por DPS/DR, e sistema de Nobreak UPS dedicado para suportar quedas de energia no local.',
      },
      {
        titulo: 'Triagem Ativa LPR',
        texto:
          'Eclusa dupla inteligente que utiliza câmeras de leitura de placa (LPR) combinadas com totens de reconhecimento facial para controle rigoroso anti-carona.',
      },
    ],
    renders: [
      {
        src: '/img/empresa-a-frente.jpg',
        alt: 'Render da portaria da frente — Empresa A (Arktetar): volumetria imponente com painel iluminado e selo JCB 1981.',
        legenda: 'Portaria da frente — Av. das Américas',
      },
      {
        src: '/img/empresa-a-fundos.jpg',
        alt: 'Render da portaria dos fundos — Empresa A (Arktetar): mesma linguagem em escala menor.',
        legenda: 'Portaria dos fundos — Av. Dulcio Cardoso',
      },
      {
        src: '/img/empresa-a-perspectivas.jpg',
        alt: 'Perspectivas em sequência do conceito Arktetar mostrando cancelas, totens e cobertura metálica.',
        legenda: 'Perspectivas do conceito',
      },
      {
        src: '/img/empresa-a-elevacao.jpg',
        alt: 'Elevação frontal da portaria — Empresa A (Arktetar).',
        legenda: 'Elevação frontal',
      },
    ],
  },

  /* ── PROJETO 02 — EMPRESA B — NILO SÉRGIO ────────────────────────────── */
  {
    id: 'empresa-b',
    numero: '02',
    empresa: 'Empresa B',
    autor: 'Nilo Sérgio',
    titulo: 'Minimalista & Sóbrio',
    tagline: 'Minimalismo e Integração',
    visivel: true,
    conceito: [
      'O partido arquitetônico do Nilo Sérgio adota uma linguagem marcadamente horizontal e minimalista, onde a forma segue a função de forma sóbria e harmoniosa.',
    ],
    destaqueEstetico:
      'Cobertura contínua em marquise de concreto aparente que confere leveza ao conjunto ao mesmo tempo em que define uma barreira física robusta e integrada de forma suave ao paisagismo da calçada.',
    diferenciaisTitulo: 'Operação e Circulação',
    diferenciais: [
      {
        titulo: 'Gentileza Urbana & Desaceleração',
        texto:
          'O desenho urbano reconfigura os recuos e acessos da Avenida das Américas por meio de baias de desaceleração e uma rotatória de manobra dedicada. O arranjo visa mitigar o impacto no tráfego, organizando inteligentemente o fluxo de triagem e evitando que filas de carros se acumulem na via principal.',
      },
      {
        titulo: 'Smart Lockers Independentes',
        texto:
          'Incorporação de infraestrutura moderna para recebimento automatizado de pacotes (e-commerce) com acesso externo direto. Permite que entregadores depositem as mercadorias sem violar o perímetro de segurança principal do condomínio, unindo segurança à conveniência moderna.',
      },
    ],
    renders: [
      {
        src: '/img/empresa-b-frente.jpg',
        alt: 'Render frontal da portaria — Empresa B (Nilo Sérgio): marquise horizontal de concreto aparente.',
        legenda: 'Vista geral — marquise de concreto',
      },
      {
        src: '/img/empresa-b-cobertura.jpg',
        alt: 'Render da cobertura contínua da portaria — Empresa B (Nilo Sérgio).',
        legenda: 'Cobertura contínua e acesso de veículos',
      },
      {
        src: '/img/empresa-b-lateral.jpg',
        alt: 'Render lateral integrando o conjunto ao paisagismo — Empresa B (Nilo Sérgio).',
        legenda: 'Integração ao paisagismo',
      },
      {
        src: '/img/empresa-b-implantacao.jpg',
        alt: 'Planta de implantação com baias de desaceleração e rotatória — Empresa B (Nilo Sérgio).',
        legenda: 'Implantação — fluxos e desaceleração',
      },
    ],
  },

  /* ── PROJETO 03 — EMPRESA C — SAMANTA ────────────────────────────────── */
  {
    id: 'empresa-c',
    numero: '03',
    empresa: 'Empresa C',
    autor: 'Samanta',
    titulo: 'Confortável & Painéis de Madeira',
    tagline: 'Contraste Natural e Calor Estético',
    visivel: true,
    conceito: [
      'O projeto da Samanta foca no conforto térmico, ambiental e na sofisticação por meio de contrastes materiais. A cabine combina concreto claro com elegantes painéis ripados de madeira.',
    ],
    destaqueEstetico:
      'O ripado de madeira suaviza o impacto de uma portaria de concreto, oferecendo um caráter estético mais acolhedor e residencial ao Jardim Clube da Barra, integrado à vegetação.',
    diferenciaisTitulo: 'Ampliações de Layout',
    diferenciais: [
      {
        titulo: 'Layout Expandido',
        texto:
          'Demolição total da estrutura existente com criação de um posto de fiscalização maior, banheiro reformado e uma área de triagem de correspondência interna dedicada. O projeto otimiza o fluxo de pedestres, invertendo o sentido atual para garantir uma circulação mais fluida e confortável para os moradores.',
      },
      {
        titulo: 'Eclusa de Portões Duplos',
        texto:
          'Implantação de sistema de eclusa com portões duplos intertravados na portaria de pedestres e veículos. Os acessos são totalmente cobertos para proteção climática e integrados com sistema de interfonia, reconhecimento facial e infraestrutura por vidros blindados.',
      },
    ],
    renders: [
      {
        src: '/img/empresa-c-vista.jpg',
        alt: 'Modelo 3D da portaria — Empresa C (Samanta): concreto claro com painéis ripados de madeira.',
        legenda: 'Vista geral do conjunto',
      },
      {
        src: '/img/empresa-c-acesso.jpg',
        alt: 'Modelo 3D do acesso com eclusa de portões duplos — Empresa C (Samanta).',
        legenda: 'Acesso com eclusa de portões duplos',
      },
      {
        src: '/img/empresa-c-perspectiva.jpg',
        alt: 'Perspectiva do posto de fiscalização ampliado — Empresa C (Samanta).',
        legenda: 'Posto de fiscalização ampliado',
      },
      {
        src: '/img/empresa-c-planta.jpg',
        alt: 'Planta do layout expandido com triagem de correspondência — Empresa C (Samanta).',
        legenda: 'Planta — layout expandido',
      },
    ],
  },

  /* ── PROJETO 04 — EMPRESA D — AD LOPES ───────────────────────────────── */
  {
    id: 'empresa-d',
    numero: '04',
    empresa: 'Empresa D',
    autor: 'AD Lopes',
    titulo: 'Funcional — Retrofit de Estrutura Atual',
    tagline: 'Retrofit e Reforma Geral de Dependências',
    visivel: true,
    conceito: [
      'Não apresentou projeto. A proposta descreve um escopo executivo de retrofit e reforma geral das dependências, sem renders associados.',
    ],
    diferenciaisTitulo: 'Escopo Executivo',
    diferenciais: [
      {
        titulo: 'Atuação Dupla',
        texto:
          'Intervenção completa nas duas portarias (Av. das Américas e Av. Prefeito Dulcídio Cardoso), com foco na expansão e redimensionamento das guaritas.',
      },
      {
        titulo: 'Infraestrutura e Tecnologia',
        texto:
          'Foco no refazimento total da rede lógica de TI, infraestrutura de monitoramento por câmeras de segurança, interfonia e luminotécnica avançada.',
      },
      {
        titulo: 'Reforma Funcional Completa',
        texto:
          'Ampla reforma nas dependências de funcionários de manutenção (copa, vestiários e banheiros), otimizando o conforto térmico e ventilação.',
      },
      {
        titulo: 'Estética e Iluminação',
        texto:
          'Seleção de novas esquadrias visando a economia do uso de energia elétrica por aproveitamento de luz natural e ventilação cruzada.',
      },
    ],
    renders: [],
    notaVisualTag: 'Não apresentou projeto',
    notaVisual:
      'A Empresa D não apresentou projeto visual. O escopo executivo proposto está descrito abaixo.',
  },

  /* ── PROJETO 05 — EMPRESA E — AERA ───────────────────────────────────── */
  {
    id: 'empresa-e',
    numero: '05',
    empresa: 'Empresa E',
    autor: 'AERA',
    titulo: 'Arquitetura que acolhe',
    tagline: 'Operação e segurança eficientes',
    visivel: true,
    conceito: [
      'Arquitetura que acolhe. Operação e segurança eficientes.',
    ],
    diferenciaisTitulo: 'Conceito',
    // Faixa "Propostas em Imagem" mantém o hero original (não muda para a V2).
    heroComparativo: '/img/empresa-e-hero.jpg',
    diferenciais: [
      {
        titulo: 'Acolhimento',
        texto:
          'A entrada foi pensada para traduzir a essência do Jardim Clube da Barra: residencial, elegante e próxima da natureza. Madeira, iluminação quente e paisagismo criam uma chegada mais humana, convidativa e compatível com a identidade do condomínio.',
      },
      {
        titulo: 'Segurança',
        texto:
          'A arquitetura organiza os acessos com clareza, amplia a visibilidade da guarita e separa os fluxos de moradores, visitantes e pedestres. Tudo foi desenhado para tornar a operação mais segura, eficiente e fácil de compreender no dia a dia.',
      },
      {
        titulo: 'Natureza',
        texto:
          'A vegetação não entra como acabamento, mas como parte da arquitetura. O paisagismo tropical suaviza a estrutura, valoriza a chegada e cria uma relação mais natural entre a portaria, o jardim e o caráter do condomínio.',
      },
      {
        titulo: 'Valorização',
        texto:
          'O projeto gera impacto sem depender de soluções excessivas. A força está na combinação inteligente de cobertura, madeira, pedra, vidro e paisagismo, concentrados nos pontos de maior percepção. Assim, entrega presença, identidade e valorização mantendo a proposta dentro do orçamento previsto.',
      },
    ],
    renders: [
      {
        src: '/img/empresa-e-hero-v2.jpg',
        alt: 'Render da nova portaria — Empresa E: chegada ao entardecer com cobertura em madeira e paisagismo.',
        legenda: 'Chegada ao entardecer',
      },
      {
        src: '/img/empresa-e-dulcidio.jpg',
        alt: 'Render da guarita pelo acesso da Av. Dulcídio Cardoso — Empresa E (AERA): cobertura em madeira e letreiro no paisagismo.',
        legenda: 'Guarita — acesso Av. Dulcídio Cardoso',
      },
      {
        src: '/img/empresa-e-placa.jpg',
        alt: 'Render do letreiro "1981 Jardim Clube da Barra" integrado ao paisagismo — Empresa E (AERA).',
        legenda: 'Identidade e paisagismo na chegada',
      },
      {
        src: '/img/empresa-e-pedestre.jpg',
        alt: 'Render do acesso de pedestres em madeira com iluminação quente — Empresa E (AERA).',
        legenda: 'Acesso de pedestres — madeira e luz quente',
      },
      {
        src: '/img/empresa-e-cabine.jpg',
        alt: 'Render do interior da guarita com visibilidade ampliada sobre os acessos — Empresa E (AERA).',
        legenda: 'Guarita com visibilidade ampliada',
      },
      {
        src: '/img/empresa-e-encomendas.jpg',
        alt: 'Render da sala de encomendas e triagem interna — Empresa E (AERA).',
        legenda: 'Sala de encomendas e triagem',
      },
    ],
  },
];

/* ────────────────────── COMPARAÇÃO PLÁSTICA (resumo) ──────────────────── */

export interface CardPlastica {
  empresa: string;
  descricao: string;
  /** imagem-hero exibida no verso do card */
  imagem?: string;
  alt?: string;
  /** texto do verso quando não há imagem (ex.: "Não apresentou projeto") */
  semImagem?: string;
}

export const comparacaoPlastica = {
  rotulo: 'Avaliação Plástica Comparativa',
  titulo: 'Comparação Visual e Plástica',
  instrucao: 'Passe o mouse ou toque no card para ver a imagem.',
  cards: [
    {
      empresa: 'Empresa A',
      descricao: 'Imponente & Futurista',
      imagem: '/img/empresa-a-frente.jpg',
      alt: 'Render-hero da proposta da Empresa A (Arktetar).',
    },
    {
      empresa: 'Empresa B',
      descricao: 'Minimalista & Sóbrio',
      imagem: '/img/empresa-b-frente.jpg',
      alt: 'Render-hero da proposta da Empresa B (Nilo Sérgio).',
    },
    {
      empresa: 'Empresa C',
      descricao: 'Confortável & Painéis de Madeira',
      imagem: '/img/empresa-c-vista.jpg',
      alt: 'Render-hero da proposta da Empresa C (Samanta).',
    },
    {
      empresa: 'Empresa D',
      descricao: 'Funcional & Retrofit',
      semImagem: 'Não apresentou projeto',
    },
    {
      empresa: 'Empresa E · AERA',
      descricao: 'Arquitetura que acolhe, operação eficiente e segura',
      imagem: '/img/empresa-e-hero.jpg',
      alt: 'Render-hero da proposta da Empresa E (AERA): nova guarita ao entardecer.',
    },
  ] as CardPlastica[],
};

/* ──────────────────── MATRIZ DE DECISÃO COMPARATIVA ───────────────────── */

export const matriz = {
  rotulo: 'Matriz de Decisão Comparativa',
  titulo: 'Painel Comparativo de Conceito',
  colunas: [
    'Proposta de Projeto',
    'Linguagem Estética',
    'Controle de Clausura',
    'Blindagem de Cabine',
    'Gestão de Encomendas',
    'Segurança Geral',
  ],
  linhas: [
    {
      empresa: 'Empresa A',
      celulas: [
        'Imponente, Metal e Pele de Vidro',
        'Eclusa Dupla com Intertravamento',
        'Nível III-A (Especificação Técnica)',
        'Recepção Segura Passa-Volumes',
        'MÁXIMA',
      ],
      destaque: false,
    },
    {
      empresa: 'Empresa B',
      celulas: [
        'Minimalista, Concreto e Marquises',
        'Duplicado Independente (Fluxo Rápido)',
        'Transparência 360° (Não Espec.)',
        'Sala de Encomendas Independente',
        'ALTA',
      ],
      destaque: false,
    },
    {
      empresa: 'Empresa C',
      celulas: [
        'Residencial, Concreto e Ripas de Madeira',
        'Eclusa Completa de Portões Duplos',
        'Previsão de Infraestrutura',
        'Sala Interna na Guarita',
        'MUITO ALTA',
      ],
      destaque: false,
    },
    {
      empresa: 'Empresa D',
      celulas: [
        'Funcional, Retrofit de Estrutura Atual',
        'Adequação dos Vãos e Portões',
        'Sem Menção Balística',
        'Sala de Encomendas Américas',
        'MÉDIA-ALTA',
      ],
      destaque: false,
    },
    {
      empresa: 'Empresa E',
      celulas: [
        'Acolhedora, premium e conectada à essência do JCB',
        'Eclusa dupla com portão e cancela',
        'Preparada para blindagem conforme especificação',
        'Sala exclusiva com retirada pela retaguarda',
        'MUITO ALTA',
      ],
      destaque: false,
    },
  ],
};

/* ─────────────────────────── PLANILHA DE PROJETOS ─────────────────────── */
/* Orçamento de projetos por disciplina. A apresentação não traz valores    */
/* fechados — as colunas de valor permanecem como "Em preparação".          */

export const planilha = {
  rotulo: 'Planilha de Projetos',
  titulo: 'Orçamento de Projetos — Cond. Jardim Clube da Barra (JCB)',
  nota: 'Relação de disciplinas e entregáveis conforme a apresentação. Valores em levantamento — conteúdo em preparação.',
  grupos: [
    {
      disciplina: 'Arquitetura',
      itens: [
        { item: '1.1', entregavel: 'Projeto Arquitetônico – Estudo Preliminar', unid: '' },
        { item: '1.2', entregavel: 'Projeto Arquitetônico – Anteprojeto (AP)', unid: '' },
        { item: '1.3', entregavel: 'Projeto Executivo de Arquitetura (PE)', unid: '' },
        { item: '1.4', entregavel: 'Projeto de Fachada e Detalhamento de Guarita', unid: '' },
        { item: '1.5', entregavel: 'Projeto de Acessibilidade (NBR 9050)', unid: '' },
        { item: '1.6', entregavel: 'Compatibilização BIM (Coordenação)', unid: '' },
        { item: '1.7', entregavel: 'Memorial Descritivo e Caderno de Especificações', unid: '' },
        { item: '1.8', entregavel: 'ART / RRT Arquitetura', unid: '' },
      ],
    },
    {
      disciplina: 'Engenharia Estrutural',
      itens: [
        { item: '2.1', entregavel: 'Projeto Estrutural – Guarita em Estrutura Metálica', unid: 'vb' },
        { item: '2.2', entregavel: 'Projeto de Cobertura Metálica (marquise / pórtico)', unid: 'vb' },
        { item: '2.3', entregavel: 'Fundações e Apoios da Estrutura Metálica', unid: 'vb' },
        { item: '2.4', entregavel: 'ART Estrutural', unid: 'vb' },
      ],
    },
    {
      disciplina: 'Engenharia Elétrica (Baixa Tensão + Automação)',
      itens: [
        { item: '3.1', entregavel: 'Projeto Elétrico BT — Guaritas (iluminação, tomadas, QD)', unid: '' },
        { item: '3.2', entregavel: 'Projeto de Iluminação Cenográfica e Balizadores de Solo', unid: '' },
        { item: '3.3', entregavel: 'Projeto de CFTV / Câmeras e Sensores de Aproximação', unid: '' },
        { item: '3.4', entregavel: 'Projeto de Controle de Acesso (Totens, Cancelas, LPR, Biometria)', unid: '' },
        { item: '3.5', entregavel: 'Projeto de SPDA (Para-raios) — se exigido pela concessionária', unid: '' },
        { item: '3.6', entregavel: 'Projeto de Nobreak / UPS e Grupo Gerador', unid: '' },
        { item: '3.7', entregavel: 'ART Elétrica', unid: '' },
      ],
    },
    {
      disciplina: 'Engenharia Hidrossanitária',
      itens: [
        { item: '4.1', entregavel: 'Projeto Hidrossanitário — Guaritas (banheiro / lavatório)', unid: '' },
        { item: '4.2', entregavel: 'Projeto de Drenagem de Piso Externo / Canaleta', unid: '' },
        { item: '4.3', entregavel: 'ART Hidrossanitário', unid: '' },
      ],
    },
    {
      disciplina: 'CIP — Segurança Contra Incêndio e Pânico (CBMERJ)',
      itens: [
        { item: '5.1', entregavel: 'Projeto de PSCI / CIP — Portaria + Guarita', unid: '' },
        { item: '5.2', entregavel: 'Memorial Justificativo e Relatório Técnico CBMERJ', unid: '' },
        { item: '5.3', entregavel: 'ART CIP', unid: '' },
      ],
    },
  ],
};
