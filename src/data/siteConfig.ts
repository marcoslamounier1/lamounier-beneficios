export interface Article {
  id: string;
  title: string;
  subtitle: string;
  category: 'Reajustes' | 'Normativas ANS' | 'Auditoria & Empresas' | 'Dicas da Gabi';
  readTime: string;
  date: string;
  featured?: boolean;
  image: string;
  imageFit?: 'cover' | 'contain';
  sourceName: string;
  sourceDetail: string;
  sourceUrl: string;
  summary: string;
  keyTakeaways: string[];
  body: string[];
  ctaText: string;
  whatsappTopic: string;
}

export const SITE_CONFIG = {
  portalBrand: 'Lamounier Benefícios',
  domain: 'lamounierbeneficios.com.br',
  consultantName: 'Gabriella Lamounier',
  brandSubtitle: 'Consultoria em Planos de Saúde, Benefícios & Auditoria de Contratos',
  whatsappNumber: '5561993755020', // (61) 99375-5020
  whatsappDisplay: '(61) 99375-5020',
  email: 'gabriellalamounier1@gmail.com',
  technicalSupportEmail: 'marcospauloignowsky@gmail.com',
  instagramHandle: '@gabriellalamounierconsultora',
  instagramUrl: 'https://instagram.com/gabriellalamounierconsultora',
  linkedinUrl: 'https://www.linkedin.com/search/results/all/?keywords=Gabriella%20Lamounier', // substituir pelo link direto do perfil dela
  linkedinLabel: 'LinkedIn • Gabriella Lamounier',
  location: 'Asa Norte, Brasília/DF • Atendimento Regional e Nacional',
  experienceYears: '6 anos',
  cnpj: '69.885.334/0001-96',
  legalName: 'Gabriella Velozo Lamounier',
  cnpjPlaceholder: 'CNPJ: 69.885.334/0001-96 • Gabriella Velozo Lamounier',
  partnerBrokerage: {
    show: true,
    name: 'TOP1000 Corretora',
    description:
      'Consultora vinculada à TOP1000 Corretora — estrutura consolidada com mais de 14 anos de atuação em Brasília/DF e equipe multidisciplinar de apoio técnico e pós-venda.',
  },
};

export const PROMO_POPUP = {
  active: true,
  id: 'campanha-planos-saude-2026-12',
  badge: 'Campanha em Destaque',
  title: 'Planos de Saúde: mais cuidado hoje, mais tranquilidade sempre',
  subtitle:
    'Condições especiais para planos individuais, familiares, MEIs e empresariais com ampla rede de hospitais de referência, especialistas e atendimento personalizado.',
  highlights: [
    'Planos para todas as idades (individual, familiar, sênior 49+ e CNPJ/MEI)',
    'Consultas com especialistas, exames ágeis e hospitais de referência',
    'Análise imparcial entre as melhores operadoras regionais e nacionais',
    'Atendimento humanizado do diagnóstico ao pós-venda',
  ],
  image: '/images/promo-popup.jpeg',
  alt: 'Planos de Saúde — Mais cuidado hoje, mais tranquilidade sempre. Solicite uma cotação com Gabriella Lamounier.',
  delayMs: 250,
  ctaLabel: 'Solicitar cotação no WhatsApp',
  whatsappMessage:
    'Origem: Pop-up Destaque Portal - Ola Gabriella! Vi a campanha de Planos de Saude no portal Lamounier Beneficios e gostaria de solicitar uma cotacao.',
  articleId: 'campanha-planos-saude-destaque',
  secondaryLabel: 'Ver detalhes da campanha',
  secondaryRoute: '/noticias?artigo=campanha-planos-saude-destaque',
};

/**
 * Usa o link universal oficial wa.me:
 * - No celular abre direto na conversa no App do WhatsApp com o texto preenchido.
 * - No computador oferece App ou WhatsApp Web garantindo sempre a abertura da conversa + mensagem.
 */
export function buildWhatsAppUrl(message: string): string {
  const cleanMsg = message.replace(/•/g, '-').replace(/→/g, '->').replace(/"/g, '').trim();
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(cleanMsg)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export interface PartnerItem {
  name: string;
  logo: string;
  logoClass: string;
  scope: string;
  highlight: string;
  featuredOnHome?: boolean;
}

export const OPERATORS: PartnerItem[] = [
  {
    name: 'Amil',
    logo: '/operators/amil.png',
    logoClass: 'max-h-7',
    scope: 'Nacional e Regional',
    highlight: 'Ampla rede hospitalar própria e planos empresariais flexíveis para PMEs e indústrias.',
    featuredOnHome: true,
  },
  {
    name: 'Bradesco Saúde',
    logo: '/operators/bradesco-saude.png',
    logoClass: 'max-h-9',
    scope: 'Nacional',
    highlight: 'Alta aceitação médica em todo o Brasil, forte rede premium e política de reembolso diferenciada.',
    featuredOnHome: true,
  },
  {
    name: 'SulAmérica',
    logo: '/operators/sulamerica.png',
    logoClass: 'max-h-8',
    scope: 'Nacional',
    highlight: 'Equilíbrio entre cobertura nacional, telemedicina e gestão inteligente de saúde corporativa.',
    featuredOnHome: true,
  },
  {
    name: 'Porto Saúde',
    logo: '/operators/porto-saude.png',
    logoClass: 'max-h-8',
    scope: 'Nacional',
    highlight: 'Destaque em qualidade de atendimento e soluções corporativas sob medida.',
    featuredOnHome: true,
  },
  {
    name: 'Seguros Unimed',
    logo: '/operators/seguros-unimed.png',
    logoClass: 'max-h-9',
    scope: 'Nacional',
    highlight: 'Força do sistema cooperativo médico com abrangência nacional para empresas, planos individuais/adesão e famílias.',
    featuredOnHome: true,
  },
  {
    name: 'Unimed CNU',
    logo: '/operators/unimed-cnu.png',
    logoClass: 'max-h-8',
    scope: 'Nacional',
    highlight: 'Central Nacional Unimed com cobertura corporativa robusta em todo o território brasileiro.',
    featuredOnHome: true,
  },
  {
    name: 'MedSênior',
    logo: '/operators/medsenior.png',
    logoClass: 'max-h-9',
    scope: 'Especialista 49+',
    highlight: 'Referência em medicina preventiva e cuidado integral voltado para o público sênior.',
    featuredOnHome: true,
  },
  {
    name: 'Quallity Pró Saúde',
    logo: '/operators/quallity.png',
    logoClass: 'max-h-10',
    scope: 'Regional DF',
    highlight: 'Solução regional consolidada em Brasília e entorno com planos individuais, familiares e empresariais de excelente custo-benefício.',
    featuredOnHome: true,
  },
  {
    name: 'Unity Saúde',
    logo: '/operators/unity-saude.png',
    logoClass: 'max-h-8',
    scope: 'Regional',
    highlight: 'Alternativa ágil e personalizada com foco em eficiência de custos regionais.',
    featuredOnHome: true,
  },
  {
    name: 'Best Saúde',
    logo: '/operators/best-saude.png',
    logoClass: 'max-h-7',
    scope: 'Regional & 49+',
    highlight: 'Planos estruturados com foco em prevenção, acolhimento e linha dedicada sênior.',
    featuredOnHome: true,
  },
  {
    name: 'Hapvida',
    logo: '/operators/hapvida.png',
    logoClass: 'max-h-7',
    scope: 'Nacional e Regional',
    highlight: 'Excelente competitividade de custo para planos individuais, familiares, empresas e grandes volumes de vidas.',
    featuredOnHome: true,
  },
  {
    name: 'Ever',
    logo: '/operators/ever.png',
    logoClass: 'max-h-8',
    scope: 'Regional',
    highlight: 'Operadora moderna com soluções competitivas e gestão assistencial próxima.',
    featuredOnHome: true,
  },
  {
    name: 'Proasa Saúde',
    logo: '/operators/proasa-saude.png',
    logoClass: 'max-h-9',
    scope: 'Regional',
    highlight: 'Alternativa regional voltada para assistência médica estruturada e acessível.',
  },
  {
    name: 'Plenum Saúde',
    logo: '/operators/plenum-saude.png',
    logoClass: 'max-h-6',
    scope: 'Regional',
    highlight: 'Planos com foco em atendimento humanizado e custo-benefício equilibrado.',
  },
  {
    name: 'Evo Saúde',
    logo: '/operators/evo-saude.png',
    logoClass: 'max-h-9',
    scope: 'Regional',
    highlight: 'Solução assistencial focada em simplicidade, prevenção e eficiência.',
  },
];

export const ADMINISTRATORS: { name: string; logo: string; logoClass: string }[] = [
  { name: 'Qualicorp', logo: '/operators/qualicorp.png', logoClass: 'max-h-8' },
  { name: 'Supermed', logo: '/operators/supermed.png', logoClass: 'max-h-8' },
  { name: 'Servix', logo: '/operators/servix.png', logoClass: 'max-h-8' },
  { name: 'Easyplan', logo: '/operators/easyplan.png', logoClass: 'max-h-8' },
  { name: 'Grupo Contém', logo: '/operators/grupo-contem.png', logoClass: 'max-h-8' },
  { name: 'Extramed', logo: '/operators/extramed.png', logoClass: 'max-h-10' },
  { name: 'TecGroup', logo: '/operators/tecgroup.png', logoClass: 'max-h-8' },
  { name: 'Allcare', logo: '/operators/allcare.png', logoClass: 'max-h-8' },
  { name: 'CTESK', logo: '/operators/ctesk.png', logoClass: 'max-h-9' },
];

export const DENTAL_OPERATORS: { name: string; logo: string; logoClass: string }[] = [
  { name: 'Odontoprev', logo: '/operators/odontoprev.png', logoClass: 'max-h-6' },
  { name: 'Odontogroup', logo: '/operators/odontogroup.png', logoClass: 'max-h-6' },
];

export const SERVICES_PJ = [
  {
    tag: 'Foco Principal',
    title: 'Auditoria de Contratos & Revisão de Valores',
    description:
      'A partir do seu contrato atual, realizamos revisão técnica de valores, análise de reajustes e pesquisa de mercado completa para gerar economia real sem sacrificar a rede.',
  },
  {
    tag: 'Empresas & Indústrias',
    title: 'Consultoria Corporativa & Gestão de Benefícios',
    description:
      'Desenho sob medida para empresas e indústrias de pequeno, médio e grande porte, equilibrando cobertura regional ou nacional conforme o perfil de cada equipe.',
  },
  {
    tag: 'MEI & Pequenas Empresas',
    title: 'Planos Empresariais para MEI (a partir de 2 vidas)',
    description:
      'Acesso a tabelas empresariais muito mais competitivas, com orientação transparente sobre regras de permanência, carências e reajustes coletivos.',
  },
  {
    tag: 'Proteção Integrada',
    title: 'Odontológico, Seguro de Vida & Seguro Predial',
    description:
      'Soluções completas para proteger colaboradores, sócios e o patrimônio físico da sua empresa ou indústria com atendimento centralizado.',
  },
];

export const SERVICES_PF = [
  {
    tag: 'Para Você (1 Vida)',
    title: 'Planos Individuais & Coletivos por Adesão',
    description:
      'Opções individuais regulamentadas pela ANS e planos por adesão via nossas administradoras parceiras (Qualicorp, Allcare, Supermed, Servix e outras), desenhados para o seu perfil e orçamento.',
  },
  {
    tag: 'Família & 49+',
    title: 'Planos Familiares & Linha Sênior (49+)',
    description:
      'Curadoria personalizada considerando hospitais de referência, perfil de uso da família e operadoras dedicadas à melhor idade como MedSênior e Best Saúde.',
  },
  {
    tag: 'Troca Inteligente',
    title: 'Análise de Carências & Portabilidade ANS',
    description:
      'Verificamos regras de portabilidade, compra de carência e janelas promocionais para você migrar de plano sem ficar descoberto.',
  },
  {
    tag: 'Proteção Completa',
    title: 'Planos Odontológicos & Seguro de Vida',
    description:
      'Cobertura odontológica (Odontoprev e Odontogroup) e seguro de vida personalizado para proteção financeira e tranquilidade da sua família.',
  },
];

export const FREQUENT_QUESTIONS = [
  {
    question: 'Existe algum plano de saúde sem carência?',
    shortAnswer:
      'Em contratações novas tradicionais existem prazos regulamentados pela ANS, mas há cenários reais de redução ou isenção de carências: portabilidade de plano anterior, compra de carência por operadoras, campanhas sazonais e contratos empresariais a partir de 30 vidas (isentos de carência pela normativa da ANS).',
    topic: 'Planos com redução ou isenção de carência',
  },
  {
    question: 'Qual é o plano de saúde que você indica?',
    shortAnswer:
      'Não existe um único "melhor plano" para todo mundo — existe o plano ideal para o seu perfil. A indicação segura depende dos hospitais que você faz questão, se há viagens frequentes (cobertura nacional x regional), faixa etária, uso de terapias e orçamento mensal.',
    topic: 'Indicação personalizada de plano de saúde',
  },
  {
    question: 'Qual a diferença entre planos nacionais e regionais?',
    shortAnswer:
      'O plano regional concentra o atendimento em uma cidade/estado ou grupo de municípios, oferecendo mensalidades mais enxutas mantendo excelentes hospitais locais. Já o plano nacional garante atendimento eletivo e de urgência em todo o país — ideal para quem viaja com frequência ou empresas com equipes em vários estados.',
    topic: 'Diferença entre planos regionais e nacionais',
  },
];

export const ARTICLES: Article[] = [
  {
    id: 'campanha-planos-saude-destaque',
    title: 'Campanha em Destaque: encontre o plano de saúde ideal para você, sua família ou empresa',
    subtitle:
      'Entenda como funciona nossa consultoria especial para contratar ou trocar de plano com ampla rede de hospitais, exames ágeis e acompanhamento personalizado.',
    category: 'Dicas da Gabi',
    readTime: '2 min de leitura',
    date: 'Campanha Ativa',
    featured: true,
    image: '/images/promo-popup.jpeg',
    imageFit: 'contain',
    sourceName: 'Lamounier Benefícios',
    sourceDetail: 'Conteúdo oficial • @gabriellalamounierconsultora',
    sourceUrl: 'https://instagram.com/gabriellalamounierconsultora',
    summary:
      'Proteção para o seu hoje e o seu amanhã: mapeamos as melhores condições em operadoras regionais e nacionais para planos individuais, familiares, sênior 49+, MEIs e empresas.',
    keyTakeaways: [
      'Planos para todas as idades com diferentes opções de cobertura (regional e nacional).',
      'Acesso a consultas com especialistas, exames e diagnósticos com agilidade e hospitais de referência.',
      'Estudo comparativo gratuito entre nossas 26 operadoras, seguradoras e administradoras parceiras.',
      'Orientação completa sobre aproveitamento ou redução de carências antes da assinatura.',
    ],
    body: [
      'Escolher um plano de saúde vai muito além de comparar o valor da primeira mensalidade. É fundamental garantir que os hospitais de referência, laboratórios e especialistas que você e sua família (ou sua equipe) realmente precisam estejam cobertos — sem pagar por excessos nem cair em pegadinhas contratuais.',
      'Nesta campanha especial da Lamounier Benefícios, realizamos um estudo consultivo personalizado avaliando seu perfil completo: planos individuais, familiares, linha sênior 49+, MEIs e planos corporativos para empresas e indústrias.',
      'Para quem já possui plano ativo, também analisamos seu contrato atual, regras de portabilidade da ANS e possíveis janelas de redução de carências. Clique abaixo para solicitar sua cotação direta pelo WhatsApp ou faça nosso Diagnóstico Interativo em 1 minuto.',
    ],
    ctaText: 'Solicitar cotação desta campanha no WhatsApp',
    whatsappTopic: 'Campanha em Destaque - Cotacao de Plano de Saude',
  },
  {
    id: 'reajuste-auditoria-contrato',
    title: 'Reajuste anual acima do esperado? Como revisar valores e negociar com base no contrato atual',
    subtitle:
      'Veja como a revisão técnica da apólice somada a uma pesquisa de mercado estruturada protege o caixa de empresas, indústrias e MEIs.',
    category: 'Reajustes',
    readTime: '4 min de leitura',
    date: 'Especial Reajustes',
    featured: false,
    image: '/images/news/reajuste-auditoria.jpg',
    imageFit: 'cover',
    sourceName: 'ANS (gov.br)',
    sourceDetail: 'Agência Nacional de Saúde Suplementar — Reajuste de Mensalidade',
    sourceUrl: 'https://www.gov.br/ans/pt-br/assuntos/consumidor/reajuste-de-mensalidade',
    summary:
      'Receber a carta de reajuste anual não significa aceitar o primeiro percentual sem questionar. A partir do contrato atual, avaliamos valores, perfil de uso e alternativas de mercado para renegociar com segurança.',
    keyTakeaways: [
      'A auditoria começa pela análise detalhada do contrato atual, faturas e histórico de reajustes.',
      'Uma pesquisa de mercado comparativa dá poder real de negociação junto à operadora atual.',
      'Ajustes de categoria, coparticipação ou abrangência (regional x nacional) reduzem custos sem desassistir a equipe.',
    ],
    body: [
      'Para empresas, indústrias e MEIs, o plano de saúde costuma ser o segundo maior custo depois da folha salarial. Quando chega o reajuste anual, aceitar o índice de forma passiva pode comprometer o orçamento do ano inteiro.',
      'Na prática da nossa Auditoria de Contrato, partimos exatamente do seu contrato atual: revisamos os valores por faixa etária, a estrutura de coparticipação, a rede credenciada que a equipe realmente utiliza e o percentual de reajuste aplicado.',
      'Em paralelo, realizamos uma pesquisa de mercado completa com as principais operadoras regionais e nacionais. Com esses números na mesa, sua empresa ganha clareza para renegociar na operadora atual ou executar uma migração planejada com aproveitamento de carências.',
    ],
    ctaText: 'Solicitar revisão do meu contrato atual',
    whatsappTopic: 'Auditoria de Contrato e Revisão de Reajuste',
  },
  {
    id: 'existe-plano-sem-carencia',
    title: 'Existe plano de saúde sem carência? O que dizem as normativas da ANS e o mercado',
    subtitle:
      'Entenda quando é possível zerar ou reduzir prazos de carência de forma legítima — tanto para empresas e indústrias quanto para planos individuais, familiares e MEIs.',
    category: 'Normativas ANS',
    readTime: '3 min de leitura',
    date: 'Normativas ANS',
    image: '/images/news/carencias-ans.jpg',
    imageFit: 'cover',
    sourceName: 'ANS — RN nº 438/2018',
    sourceDetail: 'Agência Nacional de Saúde Suplementar — Portabilidade de Carências',
    sourceUrl: 'https://www.gov.br/ans/pt-br/assuntos/consumidor/portabilidade-de-carencias',
    summary:
      'Essa é a dúvida número 1 de quem busca plano de saúde. Explicamos de forma clara a diferença entre carência zero em contratos a partir de 30 vidas, portabilidade ANS e aproveitamento de carência.',
    keyTakeaways: [
      'Pelas normativas da ANS, empresas e indústrias com 30 ou mais vidas têm isenção legal de carências na contratação.',
      'Quem já possui plano ativo pode utilizar a portabilidade da ANS ou o aproveitamento comercial de carências.',
      'Para novas contratações sem plano anterior, operadoras frequentemente liberam campanhas de redução para consultas e exames simples.',
    ],
    body: [
      'Uma das perguntas que mais recebo diariamente é: "Gabriella, existe algum plano de saúde totalmente sem carência?". A resposta honesta depende do seu perfil de contratação e do que estabelecem as normativas da ANS.',
      'Em contratos empresariais com 30 ou mais vidas, a própria normativa da ANS garante isenção de carências (inclusive para parto e doenças preexistentes quando aderido no prazo regulamentar). Já em PMEs menores, MEIs, planos individuais e familiares, quem já tem um plano anterior ativo pode aproveitar as carências cumpridas via portabilidade ou compra de carência.',
      'Cuidado com promessas genéricas de "carência zero para tudo" sem analisar o contrato: sempre validamos por escrito na proposta quais prazos serão reduzidos ou isentos antes da assinatura.',
    ],
    ctaText: 'Verificar regras de carência para o meu caso',
    whatsappTopic: 'Análise de Carências e Portabilidade',
  },
  {
    id: 'plano-nacional-vs-regional',
    title: 'Plano Regional ou Nacional: qual é a diferença real e qual escolher para sua empresa?',
    subtitle:
      'Entenda o impacto na mensalidade, na rede hospitalar e no atendimento de urgência fora do seu estado antes de decidir.',
    category: 'Dicas da Gabi',
    readTime: '3 min de leitura',
    date: 'Dica da Consultora',
    image: '/images/news/regional-nacional.jpg',
    imageFit: 'cover',
    sourceName: 'ANS — Guia de Contratação',
    sourceDetail: 'Agência Nacional de Saúde Suplementar — O que saber antes de contratar',
    sourceUrl:
      'https://www.gov.br/ans/pt-br/assuntos/consumidor/o-que-voce-precisa-saber-antes-de-contratar-um-plano-de-saude',
    summary:
      'Muitas empresas pagam por abrangência nacional para 100% da equipe mesmo quando apenas a diretoria viaja. Veja como combinar categorias e economizar com inteligência.',
    keyTakeaways: [
      'Planos regionais entregam ótimo custo-benefício concentrando rede forte onde os colaboradores moram e trabalham.',
      'Planos nacionais são ideais para quem viaja com frequência, tem filiais em outros estados ou busca hospitais de referência em todo o país.',
      'Em contratos empresariais e industriais, é possível segmentar planos diferentes por cargo ou perfil de viagem.',
    ],
    body: [
      'Escolher entre cobertura regional e nacional é uma das decisões que mais impactam o valor mensal do plano de saúde — podendo representar uma diferença expressiva no orçamento anual.',
      'No plano regional, a cobertura é focada em uma área geográfica definida (como Brasília/DF e entorno ou estados específicos), mantendo hospitais de excelente padrão local por um custo bem mais enxuto. Já no plano nacional, o beneficiário tem acesso à rede credenciada em todo o território brasileiro, tanto para urgências quanto para consultas e procedimentos eletivos.',
      'Na consultoria para empresas e indústrias, costumamos estruturar planos inteligentes: cobertura regional para equipes operacionais/locais e cobertura nacional para gestores ou equipes comerciais que viajam — unindo proteção real e eficiência financeira.',
    ],
    ctaText: 'Comparar opções Regionais e Nacionais',
    whatsappTopic: 'Comparativo de Planos Regionais x Nacionais',
  },
  {
    id: 'normativas-ans-empresas-mei',
    title: 'Normativas da ANS para contratos PME e MEI: 4 regras que todo gestor precisa conhecer',
    subtitle:
      'Rescisão, agrupamento de contratos (pool de risco), prazo de permanência e regras de reajuste coletivo explicados sem juridiquês.',
    category: 'Normativas ANS',
    readTime: '4 min de leitura',
    date: 'Normativas ANS',
    image: '/images/news/normativas-mei.jpg',
    imageFit: 'cover',
    sourceName: 'ANS — RN nº 565/2022',
    sourceDetail: 'Agência Nacional de Saúde Suplementar — Reajuste de Planos Coletivos',
    sourceUrl:
      'https://www.gov.br/ans/pt-br/assuntos/consumidor/reajuste-de-mensalidade/reajuste-anual-de-planos-coletivos',
    summary:
      'Diferente dos planos individuais, contratos empresariais e MEIs seguem regras específicas da ANS para reajuste e rescisão. Conhecê-las evita surpresas na renovação.',
    keyTakeaways: [
      'Contratos com até 29 vidas entram no Agrupamento de Contratos (RN 565/ANS), recebendo índice único de reajuste por operadora.',
      'Empresas a partir de 30 vidas negociam reajuste diretamente conforme a própria sinistralidade.',
      'Acompanhar prazos de aviso prévio e regras de MEI (geralmente 6 meses de CNPJ ativo) evita multas e bloqueios.',
    ],
    body: [
      'As normativas da ANS diferenciam claramente contratos individuais/familiares dos contratos coletivos empresariais (PME, MEI e indústrias). Entender essas regras muda completamente a forma como você negocia e escolhe sua operadora.',
      'Em empresas de 2 a 29 vidas, o reajuste segue o pool de risco regulamentado pela ANS — ou seja, o histórico de reajustes da operadora nos últimos anos é um indicador fundamental antes de contratar. Já acima de 30 vidas, a gestão da sinistralidade interna passa a ser a chave para manter o contrato saudável.',
      'Nosso trabalho consultivo acompanha essas normativas de perto para orientar cada empresa antes mesmo da renovação anual, garantindo previsibilidade e segurança jurídica.',
    ],
    ctaText: 'Tirar dúvida sobre regras para meu CNPJ',
    whatsappTopic: 'Normativas ANS para Empresas, Indústrias e MEI',
  },
];
