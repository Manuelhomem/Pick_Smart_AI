import {
  DifferentiationRow,
  FaqItem,
  PricingTier,
  ProductScenario,
  ProjectNewsArticle,
  SocialProofCase,
  TeamAreaGroup,
  ValuePrinciple,
  WorkflowStep,
} from '../types/picksmart';

export const PRODUCT_SCENARIOS: ProductScenario[] = [
  {
    id: 'auscultadores-sony-xm5',
    queryLabel: 'Sony WH-1000XM5 ao melhor preço real',
    category: 'Áudio e Trabalho Híbrido',
    title: 'Auscultadores Sony WH-1000XM5 (Cancelamento Ativo de Ruído)',
    subtitle: 'Cancelamento de ruído adaptativo · Autonomia de 30 horas · Carga rápida',
    imageUrl: '/src/assets/images/product_anc_headphones_1796731441308.jpg',
    imageAlt:
      'Auscultadores sem fios com cancelamento ativo de ruído em azul-marinho mate sobre superfície de pedra clara',
    recommendedBadgeLabel: 'Melhor Compra Global (Portes Incluídos)',
    bestTotalPriceEur: 319.9,
    averageMarketPriceEur: 369.0,
    savingsEur: 49.1,
    authenticReviewSharePct: 94,
    filteredReviewsCount: 118,
    totalReviewsAnalyzed: 1840,
    sentimentSummary:
      'Sentimento fortemente positivo em isolamento de ruído, conforto prolongado e nitidez de chamadas.',
    explanationTitle: 'Onde e porquê comprar (recomendação explicada)',
    explanationBody:
      'Embora exista um anúncio com preço base de 309,00 € num vendedor externo, os portes de 18,50 € e o prazo de 9 dias úteis elevam o total para 327,50 €. Na PCDIGA paga 319,90 € finais, recebe em 24h e mantém garantia oficial em Portugal.',
    keyHighlights: [
      'Portes gratuitos incluídos para Portugal Continental com entrega em 24h',
      '118 avaliações suspeitas removidas antes do cálculo da classificação final',
      'Economia de 13% face à média histórica dos últimos 90 dias',
    ],
    pros: [
      'Cancelamento ativo de ruído referência em escritório e viagem',
      'Autonomia real de 30 horas com carregamento rápido USB-C',
    ],
    cons: [
      'Não dobra totalmente em formato compacto como a geração anterior',
    ],
    specs: [
      { label: 'Cancelamento de Ruído', value: 'Processador HD QN1 + 8 microfones' },
      { label: 'Autonomia Real', value: '30 horas com cancelamento ativo' },
      { label: 'Ligação Multiponto', value: '2 dispositivos em simultâneo' },
      { label: 'Garantia Legal', value: '3 anos em Portugal / UE' },
    ],
    offers: [
      {
        id: 'pcdiga-xm5',
        storeName: 'PCDIGA',
        basePriceEur: 319.9,
        shippingEur: 0,
        totalPriceEur: 319.9,
        deliveryEstimate: 'Entrega em 24h',
        trustLevel: 'Excelente',
        trustSummary: 'NIF validado · Apoio ao cliente em PT · Garantia 3 anos',
        isRecommended: true,
      },
      {
        id: 'worten-xm5',
        storeName: 'Worten',
        basePriceEur: 334.99,
        shippingEur: 0,
        totalPriceEur: 334.99,
        deliveryEstimate: 'Entrega em 1–2 dias',
        trustLevel: 'Excelente',
        trustSummary: 'Levantamento em loja · Devolução gratuita a 30 dias',
        isRecommended: false,
      },
      {
        id: 'marketplace-xm5',
        storeName: 'Vendedor Externo UE',
        basePriceEur: 309.0,
        shippingEur: 18.5,
        totalPriceEur: 327.5,
        deliveryEstimate: 'Entrega em 8–10 dias',
        trustLevel: 'Atenção',
        trustSummary: 'Devolução internacional paga pelo comprador',
        isRecommended: false,
      },
    ],
  },
  {
    id: 'portatil-profissional',
    queryLabel: 'Portátil leve para universidade e dados',
    category: 'Informática e Produtividade',
    title: 'Portátil Ultraleve Alumínio 14" · 16 GB RAM · 512 GB SSD',
    subtitle: 'Ecrã antirreflexo · Peso de 1,28 kg · Carregamento USB-C',
    imageUrl: '/src/assets/images/product_ultrabook_pro_1796731442880.jpg',
    imageAlt:
      'Portátil ultraleve em alumínio prateado aberto sobre secretária clara minimalista',
    recommendedBadgeLabel: 'Melhor Escolha Técnica',
    bestTotalPriceEur: 799.0,
    averageMarketPriceEur: 929.0,
    savingsEur: 130.0,
    authenticReviewSharePct: 96,
    filteredReviewsCount: 38,
    totalReviewsAnalyzed: 940,
    sentimentSummary:
      'Sentimento positivo consistente em autonomia de bateria, portabilidade e fluidez de compilação.',
    explanationTitle: 'Onde e porquê comprar (recomendação explicada)',
    explanationBody:
      'Compara 11 configurações semelhantes com teclado português (PT-PT). Este modelo evita variantes com apenas 8 GB de memória soldada e garante autonomia verificada acima de 10 horas em utilização académica.',
    keyHighlights: [
      'Teclado português (PT-PT) confirmado na ficha técnica oficial',
      'Preço mais baixo dos últimos 6 meses com IVA incluído',
      'Loja com índice de fiabilidade pós-venda de 9,4/10',
    ],
    pros: [
      '16 GB de memória e 1,28 kg ideais para trabalho e deslocação diária',
      'Ecrã antirreflexo confortável em longas sessões de estudo',
    ],
    cons: [
      'Memória soldada sem possibilidade de expansão futura',
    ],
    specs: [
      { label: 'Processador / Memória', value: '8 Núcleos · 16 GB LPDDR5' },
      { label: 'Armazenamento', value: '512 GB NVMe rápido' },
      { label: 'Peso e Espessura', value: '1,28 kg · 15,2 mm' },
      { label: 'Teclado', value: 'PT-PT retroiluminado' },
    ],
    offers: [
      {
        id: 'fnac-laptop',
        storeName: 'Fnac Portugal',
        basePriceEur: 799.0,
        shippingEur: 0,
        totalPriceEur: 799.0,
        deliveryEstimate: 'Entrega em 24–48h',
        trustLevel: 'Excelente',
        trustSummary: 'Garantia nacional · Teclado PT-PT confirmado',
        isRecommended: true,
      },
      {
        id: 'castro-laptop',
        storeName: 'Castro Eletrónica',
        basePriceEur: 814.9,
        shippingEur: 5.9,
        totalPriceEur: 820.8,
        deliveryEstimate: 'Entrega em 2 dias',
        trustLevel: 'Verificada',
        trustSummary: 'Distribuidor nacional certificado · Fatura com NIF',
        isRecommended: false,
      },
      {
        id: 'amazon-laptop',
        storeName: 'Amazon ES',
        basePriceEur: 789.0,
        shippingEur: 0,
        totalPriceEur: 789.0,
        deliveryEstimate: 'Entrega em 3 dias',
        trustLevel: 'Atenção',
        trustSummary: 'Atenção: teclado espanhol (ES) na variante listada',
        isRecommended: false,
      },
    ],
  },
  {
    id: 'maquina-expresso',
    queryLabel: 'Máquina de café expresso manual compacta',
    category: 'Casa e Cozinha',
    title: 'Máquina de Café Expresso Inox 15 Bar · Manómetro Integrado',
    subtitle: 'Aquecimento rápido em 45s · Vaporizador de leite em aço',
    imageUrl: '/src/assets/images/product_espresso_machine_1796731441990.jpg',
    imageAlt:
      'Máquina de café expresso compacta em aço inoxidável escovado com chávena branca em bancada clara',
    recommendedBadgeLabel: 'Compra Mais Segura',
    bestTotalPriceEur: 319.9,
    averageMarketPriceEur: 379.0,
    savingsEur: 59.1,
    authenticReviewSharePct: 91,
    filteredReviewsCount: 84,
    totalReviewsAnalyzed: 1180,
    sentimentSummary:
      'Sentimento positivo em estabilidade térmica e facilidade de limpeza após meses de uso.',
    explanationTitle: 'Onde e porquê comprar (recomendação explicada)',
    explanationBody:
      'Ao analisar 1.180 avaliações, o nosso filtro detetou campanhas incentivadas noutro modelo concorrente. Esta máquina mantém estabilidade térmica consistente após 12 meses de utilização real.',
    keyHighlights: [
      'Custo total inclui envio expresso segurado em Portugal',
      'Peças de substituição disponíveis em assistência técnica ibérica',
      'Avaliação ajustada de 4,7/5 após remoção de comentários duplicados',
    ],
    pros: [
      'Manómetro frontal ajuda a acertar a extração logo nas primeiras utilizações',
      'Corpo compacto em aço inoxidável fácil de limpar',
    ],
    cons: [
      'Não integra moinho de grão incorporado',
    ],
    specs: [
      { label: 'Pressão da Bomba', value: '15 Bar (manómetro frontal)' },
      { label: 'Sistema Térmico', value: 'Aquecimento rápido 45 segundos' },
      { label: 'Porta-filtro', value: '58 mm em aço inoxidável' },
      { label: 'Consumo em Espera', value: 'Desligamento automático 15 min' },
    ],
    offers: [
      {
        id: 'rp-cafe',
        storeName: 'Rádio Popular',
        basePriceEur: 319.9,
        shippingEur: 0,
        totalPriceEur: 319.9,
        deliveryEstimate: 'Entrega em 48h',
        trustLevel: 'Excelente',
        trustSummary: 'Assistência oficial em Portugal · Disponibilidade imediata',
        isRecommended: true,
      },
      {
        id: 'amazon-cafe',
        storeName: 'Amazon ES',
        basePriceEur: 329.0,
        shippingEur: 0,
        totalPriceEur: 329.0,
        deliveryEstimate: 'Entrega em 2–3 dias',
        trustLevel: 'Excelente',
        trustSummary: 'Devolução simples em 30 dias · Embalagem reforçada',
        isRecommended: false,
      },
      {
        id: 'loja-desconhecida-cafe',
        storeName: 'Outlet Electro UE',
        basePriceEur: 289.0,
        shippingEur: 24.5,
        totalPriceEur: 313.5,
        deliveryEstimate: 'Entrega em 10–14 dias',
        trustLevel: 'Atenção',
        trustSummary: 'Domínio recente · Sem suporte telefónico verificado',
        isRecommended: false,
      },
    ],
  },
  {
    id: 'smartwatch-titanio',
    queryLabel: 'Relógio desportivo GPS com autonomia longa',
    category: 'Tecnologia Pessoal e Desporto',
    title: 'Relógio Desportivo Titânio GPS Dupla Banda · Safira',
    subtitle: 'Até 12 dias de bateria · Resistência 10 ATM · Mapas sem ligação',
    imageUrl: '/src/assets/images/product_smart_watch_1796731442831.jpg',
    imageAlt:
      'Relógio desportivo minimalista em titânio escovado com bracelete em tecido cinzento sobre pedra travertino',
    recommendedBadgeLabel: 'Melhor Preço Total',
    bestTotalPriceEur: 284.5,
    averageMarketPriceEur: 349.0,
    savingsEur: 64.5,
    authenticReviewSharePct: 95,
    filteredReviewsCount: 29,
    totalReviewsAnalyzed: 780,
    sentimentSummary:
      'Sentimento positivo elevado em precisão de percurso e autonomia real superior a 10 dias.',
    explanationTitle: 'Onde e porquê comprar (recomendação explicada)',
    explanationBody:
      'Economiza 64,50 € face ao preço habitual de venda. A análise cruzada confirma precisão de GPS em percursos urbanos e sincronização nativa com iOS e Android sem subscrições ocultas.',
    keyHighlights: [
      'Zero taxas mensais obrigatórias para métricas de saúde e GPS',
      'Vidro de safira resistente a riscos verificado em testes de longa duração',
      'Envio prioritário gratuito incluído no cálculo final',
    ],
    pros: [
      'Bateria até 12 dias e precisão de GPS de dupla banda em cidade',
      'Caixa em titânio leve com resistência a água até 10 ATM',
    ],
    cons: [
      'Sem função de chamadas autónomas por cartão eSIM',
    ],
    specs: [
      { label: 'Autonomia GPS', value: 'Até 45h contínuas / 12 dias de uso' },
      { label: 'Caixa e Vidro', value: 'Titânio Grau 5 · Cristal Safira' },
      { label: 'Impermeabilidade', value: '10 ATM (natação e águas abertas)' },
      { label: 'Compatibilidade', value: 'iOS e Android completos' },
    ],
    offers: [
      {
        id: 'worten-watch',
        storeName: 'Worten',
        basePriceEur: 284.5,
        shippingEur: 0,
        totalPriceEur: 284.5,
        deliveryEstimate: 'Entrega em 24h',
        trustLevel: 'Excelente',
        trustSummary: 'Vendido e entregue por Worten · Garantia 3 anos',
        isRecommended: true,
      },
      {
        id: 'fnac-watch',
        storeName: 'Fnac Portugal',
        basePriceEur: 299.9,
        shippingEur: 0,
        totalPriceEur: 299.9,
        deliveryEstimate: 'Entrega em 24–48h',
        trustLevel: 'Excelente',
        trustSummary: 'Levantamento gratuito em loja em 2 horas',
        isRecommended: false,
      },
      {
        id: 'pcdiga-watch',
        storeName: 'PCDIGA',
        basePriceEur: 289.9,
        shippingEur: 3.9,
        totalPriceEur: 293.8,
        deliveryEstimate: 'Entrega em 24h',
        trustLevel: 'Excelente',
        trustSummary: 'Faturação particular e empresarial imediata',
        isRecommended: false,
      },
    ],
  },
];

export const SOCIAL_PROOF_INDICATORS = [
  {
    title: '100% Imparcial — Sem Posições Pagas',
    detail: 'Nenhuma marca ou loja pode comprar lugar de destaque na recomendação.',
  },
  {
    title: 'Preço Final com Portes',
    detail: 'Custo total até à porta antes de abrir o carrinho da loja.',
  },
  {
    title: 'Análise de Sentimento + Segurança da Loja',
    detail: 'Auditoria automática de avaliações reais, NIF e política de devolução.',
  },
];

export const SOCIAL_PROOF_CASES: SocialProofCase[] = [
  {
    id: 'caso-sony-xm5',
    personaTag: 'Comprador Pragmático (Compra Inteligente) · 25–45 anos',
    personName: 'Diogo Ferreira',
    personRole: 'Gestor de Operações, 34 anos · Lisboa',
    scenarioTitle: 'Caso prático: Auscultadores Sony WH-1000XM5',
    beforeProblem:
      'Um vendedor externo anunciava 309,00 €, mas escondia 18,50 € de portes e um prazo de entrega de 9 dias úteis com devolução internacional paga.',
    pickSmartSolution:
      'A PickSmart AI calculou o custo total real (327,50 € vs. 319,90 €) e recomendou a loja nacional com portes gratuitos e garantia portuguesa de 3 anos.',
    outcomeMetric: 'Poupança líquida de 7,60 € + entrega em 24h garantida',
  },
  {
    id: 'caso-tech-enthusiast',
    personaTag: 'Entusiasta Tecnológico · 18–35 anos',
    personName: 'Rafael Costa',
    personRole: 'Estudante de Engenharia, 23 anos · Porto',
    scenarioTitle: 'Portátil ultraleve 14" com teclado português',
    beforeProblem:
      'Perdia mais de uma hora entre comparadores tradicionais que misturavam modelos com teclado espanhol (ES) e promoções baseadas em preços inflacionados.',
    pickSmartSolution:
      'O filtro técnico validou o teclado PT-PT, cruzou o histórico de 6 meses e excluiu 38 avaliações duplicadas antes de sugerir a melhor oferta.',
    outcomeMetric: 'Poupança de 130,00 € face ao preço médio e zero erros de variante',
  },
  {
    id: 'caso-pouco-tempo',
    personaTag: 'Comprador com Pouco Tempo Livre',
    personName: 'Ana Sofia Mendes',
    personRole: 'Consultora Financeira, 39 anos · Coimbra',
    scenarioTitle: 'Máquina de café expresso para uso diário',
    beforeProblem:
      'Entre trabalho e família, era impossível ler mais de mil comentários para perceber quais eram genuínos e que lojas tinham assistência em Portugal.',
    pickSmartSolution:
      'A síntese explicada isolou 84 opiniões suspeitas num concorrente e apresentou em segundos o modelo mais fiável com assistência técnica ibérica.',
    outcomeMetric: 'Decisão fechada em 4 minutos com economia de 59,10 €',
  },
];

export const PROJECT_NEWS_ARTICLES: ProjectNewsArticle[] = [
  {
    id: 'piloto-iscte',
    category: 'Comunidade Académica',
    dateLabel: 'Dezembro 2026',
    readTimeLabel: '3 min de leitura',
    title: 'Lançamento da Fase Piloto no ISCTE',
    excerpt:
      'O Grupo B20 inicia os testes controlados com estudantes e docentes do ISCTE-IUL para validar a redução da paralisia de escolha em compras de tecnologia.',
    bodyParagraphs: [
      'A fase piloto da PickSmart AI arranca em ambiente académico no ISCTE — Instituto Universitário de Lisboa, envolvendo participantes reais na comparação de equipamentos informáticos, áudio e pequenos eletrodomésticos.',
      'Durante este período, a equipa MATD mede o tempo médio de decisão e a taxa de poupança efetiva face à pesquisa tradicional em múltiplos separadores, enquanto as equipas DSA e TDA monitorizam a estabilidade da recolha de preços e portes.',
      'Os resultados recolhidos nesta validação servirão de base quantitativa para a apresentação final de Empreendedorismo e Inovação I e para a abertura gradual da lista de acesso antecipado.',
    ],
    keyTakeaway:
      'Objetivo do piloto: validar uma redução superior a 60% no tempo de pesquisa com transparência total de custo final.',
  },
  {
    id: 'indice-seguranca-lojas',
    category: 'Engenharia & Segurança',
    dateLabel: 'Novembro 2026',
    readTimeLabel: '4 min de leitura',
    title: 'Novo Índice de Confiabilidade e Segurança de Lojas',
    excerpt:
      'Passámos a combinar validação automática de NIF, antiguidade de domínio e condições de devolução num único indicador legível ao comprador.',
    bodyParagraphs: [
      'Um preço baixo deixa de ser vantajoso quando o comerciante impõe barreiras à devolução ou não oferece suporte pós-venda em território nacional. Para resolver este risco, desenhámos um índice objetivo de segurança.',
      'Antes de apresentar qualquer oferta no topo da recomendação, o sistema verifica a validade do certificado SSL/TLS, a identificação fiscal na União Europeia, a clareza da política de livre resolução a 14 dias e eventuais alertas sobre custos ocultos de retorno.',
      'Sempre que uma loja apresenta critérios incompletos, o utilizador vê o aviso "Atenção" acompanhado da explicação concreta do risco identificado.',
    ],
    keyTakeaway:
      'Cada oferta inclui verificação técnica e legal visível para proteger o comprador antes do pagamento.',
  },
  {
    id: 'filtro-anti-avaliacao-falsa',
    category: 'Ciência de Dados',
    dateLabel: 'Outubro 2026',
    readTimeLabel: '3 min de leitura',
    title: 'Filtro Anti-Avaliação Falsa em Testes',
    excerpt:
      'Os modelos desenvolvidos pelas equipas MATD e DSA já isolam padrões de comentários repetitivos e picos artificiais de classificação em lojas digitais.',
    bodyParagraphs: [
      'Grande parte dos consumidores desconfia de produtos com classificações quase perfeitas, mas não tem ferramentas para distinguir opiniões reais de campanhas incentivadas.',
      'O nosso protótipo de auditoria analisa séries temporais de comentários, similaridade textual e inconsistências entre variantes de produto, removendo entradas anómalas antes de calcular a pontuação ajustada.',
      'Em vez de esconder os números, a interface apresenta exatamente quantas avaliações foram analisadas e quantas foram descartadas por baixa fiabilidade.',
    ],
    keyTakeaway:
      'A nota apresentada ao comprador reflete apenas opiniões consistentes, acompanhadas de resumo de prós e limitações.',
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '01.',
    title: 'Pesquisa por intenção real',
    shortLabel: 'Pesquisa',
    summary:
      'Escreva o que procura em linguagem natural, indicando orçamento ou caso de uso — sem precisar de saber códigos de modelo.',
    detail:
      'O motor interpreta restrições práticas como orçamento máximo, necessidade de entrega rápida em Portugal, idioma do teclado ou durabilidade, estruturando os critérios antes de consultar as lojas.',
    sampleInput:
      '"Quero uns auscultadores Sony WH-1000XM5 ao melhor preço real com entrega rápida"',
    sampleOutput:
      'Critérios extraídos: Modelo WH-1000XM5 · Portes para PT incluídos · Garantia nacional',
  },
  {
    number: '02.',
    title: 'Agregação, auditoria de avaliações e segurança',
    shortLabel: 'Agregação & Auditoria IA',
    summary:
      'Cruzamos preços com portes incluídos, detetamos padrões de avaliações falsas e validamos a fiabilidade de cada loja online.',
    detail:
      'Modelos de Ciência de Dados analisam picos anómalos de comentários, texto repetitivo e histórico de preços inflacionados antes de promoções, enquanto verificamos o NIF, protocolo SSL e políticas de devolução do comerciante.',
    sampleInput:
      '1.840 avaliações recolhidas em 6 lojas · Portes entre 0 € e 18,50 €',
    sampleOutput:
      '118 avaliações suspeitas isoladas · 1 vendedor externo sinalizado por portes elevados',
  },
  {
    number: '03.',
    title: 'Recomendação explicada e transparente',
    shortLabel: 'Recomendação Explicada',
    summary:
      'Recebe a melhor opção global e alternativas claras lado a lado, com justificação legível de cada euro poupado.',
    detail:
      'Sem listas intermináveis de ligações patrocinadas. Apresentamos o custo total real até à sua porta, os compromissos técnicos entre modelos e os motivos concretos pelos quais a escolha recomendada vence.',
    sampleInput: '3 finalistas normalizados por preço final + garantia nacional',
    sampleOutput:
      'Recomendação n.º 1: 319,90 € tudo incluído (entrega em 24h em Portugal)',
  },
];

export const DIFFERENTIATION_MATRIX: DifferentiationRow[] = [
  {
    criterion: 'Cálculo de custo total',
    staticComparators: 'Mostram preço base sem portes nem taxas de envio',
    marketplaces: 'Portes variam consoante o vendedor no carrinho',
    genericAi: 'Sem acesso a preços ao vivo nem custos de envio para PT',
    pickSmart: 'Preço final normalizado com IVA e portes em Portugal',
  },
  {
    criterion: 'Qualidade das avaliações',
    staticComparators: 'Sem síntese ou filtro de avaliações manipuladas',
    marketplaces: 'Misturam opiniões de variantes antigas e campanhas pagas',
    genericAi: 'Baseado em conhecimento antigo sem auditoria atualizada',
    pickSmart: 'Filtro IA anti-avaliação falsa com resumo de prós e contras reais',
  },
  {
    criterion: 'Segurança da loja',
    staticComparators: 'Listagem aberta a lojas com diferentes níveis de apoio',
    marketplaces: 'Difícil distinguir vendedor oficial de revendedor recente',
    genericAi: 'Não verifica NIF, SSL nem política real de devolução',
    pickSmart: 'Indicador objetivo de confiança, garantia UE e prazo real',
  },
  {
    criterion: 'Combate à paralisia de escolha',
    staticComparators: 'Dezenas de linhas repetidas sem explicação técnica',
    marketplaces: 'Excesso de resultados patrocinados e anúncios',
    genericAi: 'Respostas genéricas que obrigam a validar tudo à mão',
    pickSmart: '1 recomendação principal + alternativas claras explicadas',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'freemium',
    name: 'PickSmart Essencial',
    tagline:
      'Para decisões rápidas e compras ocasionais com total transparência.',
    monthlyPriceEur: 0,
    annualMonthlyEquivalentEur: 0,
    ctaLabel: 'Começar Gratuitamente',
    highlighted: false,
    features: [
      {
        label: 'Pesquisas inteligentes diárias',
        included: true,
        note: 'Até 10 por dia',
      },
      { label: 'Cálculo automático de preço + portes em PT', included: true },
      { label: 'Indicador básico de segurança da loja', included: true },
      { label: 'Comparação lado a lado (até 2 produtos)', included: true },
      {
        label: 'Auditoria profunda anti-avaliação falsa',
        included: false,
        note: 'Resumo básico',
      },
      {
        label: 'Alertas de queda de preço em tempo real',
        included: false,
        note: 'Máx. 1 alerta ativo',
      },
      { label: 'Monitorização contínua e histórico (12 meses)', included: false },
    ],
  },
  {
    id: 'premium',
    name: 'PickSmart Premium',
    tagline:
      'Controlo completo para quem compra online com frequência e exige rigor.',
    monthlyPriceEur: 2.99,
    annualMonthlyEquivalentEur: 2.39,
    ctaLabel: 'Aderir à Lista Premium',
    highlighted: true,
    features: [
      { label: 'Pesquisas inteligentes ilimitadas', included: true },
      { label: 'Cálculo completo de portes, taxas e prazos', included: true },
      { label: 'Auditoria detalhada de fiabilidade e devoluções', included: true },
      { label: 'Comparação avançada lado a lado (até 5 produtos)', included: true },
      {
        label: 'Filtro IA anti-avaliação falsa com relatório de confiança',
        included: true,
      },
      { label: 'Alertas ilimitados de preço-alvo por e-mail', included: true },
      {
        label: 'Monitorização avançada (12 meses) e deteção de falsas promoções',
        included: true,
      },
    ],
  },
];

export const CORE_VALUES: ValuePrinciple[] = [
  {
    title: 'Transparência',
    description:
      'Explicamos sempre porque um produto é recomendado, revelando preços sem cortes, portes reais e eventuais ligações de afiliação sem alterar a ordenação.',
  },
  {
    title: 'Inovação Útil',
    description:
      'Aplicamos inteligência artificial apenas onde reduz ruído e tempo de decisão — nunca como adorno complexo ou promessa vaga.',
  },
  {
    title: 'Eficiência',
    description:
      'Substituímos dezenas de separadores abertos e horas de leitura repetitiva por uma síntese estruturada em segundos.',
  },
  {
    title: 'Confiabilidade',
    description:
      'Validamos a legitimidade das lojas e isolamos avaliações manipuladas para proteger o orçamento e os dados de cada comprador.',
  },
];

export const TEAM_AREA_GROUPS: TeamAreaGroup[] = [
  {
    trackCode: 'MATD',
    trackFullName: 'Matemática Aplicada às Tecnologias Digitais',
    areaResponsibility:
      'Análise de dados, modelação matemática de suporte aos algoritmos e indicadores de desempenho e viabilidade.',
    members: [
      {
        id: 'tiago-perico',
        name: 'Tiago Perico',
        studentNumber: 'n.º 139877',
        initials: 'TP',
        trackCode: 'MATD',
        role: 'Modelação Matemática & Métricas de Viabilidade',
      },
      {
        id: 'filipe-oliveira',
        name: 'Filipe Oliveira',
        studentNumber: 'n.º 140491',
        initials: 'FO',
        trackCode: 'MATD',
        role: 'Análise de Dados & Algoritmos Multicritério',
      },
    ],
  },
  {
    trackCode: 'DSA',
    trackFullName: 'Desenvolvimento de Software e Aplicações',
    areaResponsibility:
      'Arquitetura da solução, servidor, interface web e integração com APIs de IA e motores de recolha automatizada.',
    members: [
      {
        id: 'manuel-homem',
        name: 'Manuel Homem',
        studentNumber: 'n.º 139736',
        initials: 'MH',
        trackCode: 'DSA',
        role: 'Arquitetura da Solução & Integração IA',
      },
      {
        id: 'joao-sarreira',
        name: 'João Sarreira',
        studentNumber: 'n.º 139735',
        initials: 'JS',
        trackCode: 'DSA',
        role: 'Engenharia de Servidor & APIs de Dados',
      },
      {
        id: 'tomas-bessa',
        name: 'Tomás Bessa',
        studentNumber: 'n.º 139730',
        initials: 'TB',
        trackCode: 'DSA',
        role: 'Desenvolvimento de Interface & Experiência Web',
      },
    ],
  },
  {
    trackCode: 'TDA',
    trackFullName: 'Tecnologias Digitais e Aplicações',
    areaResponsibility:
      'Integração de sistemas, automação da recolha de dados em tempo real, infraestrutura de extração, prototipagem e testes.',
    members: [
      {
        id: 'pedro-fernandes',
        name: 'Pedro Fernandes',
        studentNumber: 'n.º 139633',
        initials: 'PF',
        trackCode: 'TDA',
        role: 'Infraestrutura de Extração & Recolha em Tempo Real',
      },
      {
        id: 'simao-oliveira',
        name: 'Simão Oliveira',
        studentNumber: 'n.º 139635',
        initials: 'SO',
        trackCode: 'TDA',
        role: 'Integração de Sistemas, Prototipagem & Testes',
      },
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'comparacao-portes',
    category: 'Preços & Portes',
    question: 'Como funciona a comparação de preços com portes incluídos?',
    answer:
      'Em vez de ordenar apenas pelo preço base anunciado na página do produto, a PickSmart AI consulta as regras de envio de cada loja para Portugal Continental (portes padrão, limiares de envio gratuito e taxas de pagamento) e soma esses custos automaticamente. Assim, sabe exatamente quanto vai pagar na finalização da compra antes de clicar.',
  },
  {
    id: 'indicador-seguranca',
    category: 'Segurança de Lojas',
    question: 'O que significa o indicador de segurança de uma loja?',
    answer:
      'O indicador de segurança resume uma verificação técnica e legal do comerciante: validade do certificado SSL/TLS, antiguidade do domínio, identificação fiscal (NIF e sede na UE), transparência nos prazos de entrega e cumprimento do direito legal de devolução a 14 dias. Lojas classificadas com "Atenção" apresentam custos de devolução elevados ou histórico recente não verificado.',
  },
  {
    id: 'resumo-avaliacoes',
    category: 'Auditoria IA',
    question: 'Como a IA resume as avaliações e filtra comentários falsos?',
    answer:
      'Os nossos modelos analisam centenas ou milhares de comentários de múltiplas lojas, identificam picos anómalos de classificações de 5 estrelas, comentários duplicados ou traduzidos em massa e isolam essas entradas antes de calcular a pontuação real. Em seguida, geram uma síntese objetiva dos pontos fortes, limitações recorrentes e motivos da recomendação.',
  },
  {
    id: 'modelo-negocio-transparencia',
    category: 'Modelo de Negócio & Transparência',
    question: 'Como funciona o modelo de negócio e como garantem a imparcialidade?',
    answer:
      'A PickSmart AI opera num modelo híbrido transparente: acesso gratuito (Freemium) para pesquisas essenciais e plano Premium indicativo de 2,99 €/mês para utilizadores frequentes que pretendem alertas ilimitados, filtro profundo anti-avaliação falsa e monitorização contínua. Nenhuma loja pode pagar para melhorar a sua posição no algoritmo; eventuais ligações de afiliação são sempre identificadas e nunca alteram a ordenação.',
  },
];
