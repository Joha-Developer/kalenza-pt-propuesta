export interface Category {
  slug: string;
  name: string;
  description: string;
  featuredProductSlug: string;
  image: string;
}

export interface ProductPack {
  id: string;
  label: string;
  price: number;
  regularPrice: number;
  badge?: string;
}

export interface ColorOption {
  name: string;
  hex: string;
}

export interface ProductVariants {
  colorsLabel?: string;
  colors?: ColorOption[];
  sizes?: string[];
}

export interface EditorialMoment {
  eyebrow: string;
  title: string;
  body: string;
  imageIndex: number;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductReview {
  author: string;
  city: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  categorySlug: string;
  categoryName: string;
  price: number;
  regularPrice: number;
  rating: number;
  reviewsCount: number;
  images: string[];
  bullets: string[];
  variants?: ProductVariants;
  packsTitle?: string;
  packs?: ProductPack[];
  editorialMoments: [EditorialMoment, EditorialMoment, EditorialMoment];
  stepsTitle: string;
  steps: string[];
  specs: ProductSpec[];
  reviews: ProductReview[];
  faqs: ProductFaq[];
}

export interface CuratorialStory {
  id: string;
  indexLabel: string;
  eyebrow: string;
  title: string;
  summary: string;
  productSlug: string;
  productName: string;
  price: number;
  image: string;
  caption: string;
}

export const CATEGORIES: Category[] = [
  {
    slug: 'casa-e-limpeza',
    name: 'Casa e Limpeza',
    description: 'Soluções eficazes para juntas, humidade, grelhados ao ar livre e organização doméstica.',
    featuredProductSlug: 'byemold',
    image: '/images/products/byemold/byemold-1.webp',
  },
  {
    slug: 'calcado-ortopedico',
    name: 'Calçado Ortopédico',
    description: 'Apoio plantar anatómico e leveza estrutural para caminhar com mais conforto.',
    featuredProductSlug: 'amparo',
    image: '/images/products/amparo/amparo-1.webp',
  },
  {
    slug: 'para-ela',
    name: 'Para ela',
    description: 'Acessórios práticos, precisão diária e cuidado pensado ao detalhe.',
    featuredProductSlug: 'eyeprint',
    image: '/images/products/eyeprint/eyeprint-1.webp',
  },
  {
    slug: 'sementes',
    name: 'Sementes',
    description: 'Variedades selecionadas de ciclo perene para muros, taludes e jardim.',
    featuredProductSlug: 'aubry',
    image: '/images/products/aubry/aubry-1.webp',
  },
  {
    slug: 'jardinagem',
    name: 'Jardinagem',
    description: 'Iluminação solar autónoma e soluções resistentes para o exterior.',
    featuredProductSlug: 'mandaled',
    image: '/images/products/mandaled/mandaled-1.jpg',
  },
  {
    slug: 'cuidados-pessoais',
    name: 'Cuidados Pessoais',
    description: 'Ergonomia, alívio postural e bem-estar no trabalho ou em viagem.',
    featuredProductSlug: 'core',
    image: '/images/products/core/core-1.jpg',
  },
  {
    slug: 'tecnologia',
    name: 'Tecnologia',
    description: 'Objetos luminosos e acessórios sem fios concebidos para o uso diário.',
    featuredProductSlug: 'loom',
    image: '/images/products/loom/loom-1.jpg',
  },
  {
    slug: 'para-o-seu-veiculo',
    name: 'Para o seu veículo',
    description: 'Proteção nanocerâmica hidrofóbica e cuidado duradouro da pintura.',
    featuredProductSlug: 'crystalserum',
    image: '/images/products/crystalserum/crystalserum-1.jpg',
  },
  {
    slug: 'para-o-seu-animal',
    name: 'Para o seu animal',
    description: 'Treino gentil, higiene e acessórios práticos para o dia a dia com cães.',
    featuredProductSlug: 'barkstop',
    image: '/images/products/barkstop/barkstop-1.webp',
  },
  {
    slug: 'infantil',
    name: 'Infantil',
    description: 'Materiais criativos certificados, seguros e resistentes para os mais novos.',
    featuredProductSlug: 'artbundle',
    image: '/images/products/artbundle/artbundle-1.jpg',
  },
];

export const PRODUCTS: Product[] = [
  {
    slug: 'byemold',
    title: 'Gel ByeMold 100 ml — Removedor de Bolor e Fungos',
    shortTitle: 'Gel ByeMold 100 ml',
    subtitle: 'Fórmula em gel concentrado para juntas, silicone, azulejos e cantos húmidos.',
    categorySlug: 'casa-e-limpeza',
    categoryName: 'Casa e Limpeza',
    price: 29.99,
    regularPrice: 39.99,
    rating: 4.9,
    reviewsCount: 148,
    images: [
      '/images/products/byemold/byemold-1.webp',
      '/images/products/byemold/byemold-2.webp',
      '/images/products/byemold/byemold-3.webp',
      '/images/products/byemold/byemold-4.webp',
      '/images/products/byemold/byemold-5.webp',
      '/images/products/byemold/byemold-6.webp',
    ],
    bullets: [
      'Gel espesso de alta aderência que não escorre em paredes nem juntas verticais.',
      'Bico aplicador fino para silicone, borrachas e cantos difíceis sem salpicos.',
      'Frasco concentrado de 100 ml (3.38 fl.oz) de elevado rendimento.',
      'Adequado para casa de banho, cozinha, caixilhos de janelas e máquina de lavar roupa.',
    ],
    packsTitle: 'Escolha o seu pack',
    packs: [
      {
        id: '1-unidade',
        label: '1 Unidade · 100 ml',
        price: 29.99,
        regularPrice: 39.99,
      },
      {
        id: '2-unidades',
        label: '2 Unidades · 200 ml no total',
        price: 39.99,
        regularPrice: 79.98,
        badge: 'Melhor valor',
      },
    ],
    editorialMoments: [
      {
        eyebrow: '01 · AÇÃO PROFUNDA',
        title: 'Limpeza profunda visível desde a primeira aplicação.',
        body: 'As manchas escuras de humidade incrustam-se nos poros do silicone e nas juntas dos azulejos, onde os produtos comuns apenas clareiam à superfície. A textura concentrada do Gel ByeMold mantém o princípio ativo em contacto contínuo sem esfregar com força.',
        imageIndex: 1,
      },
      {
        eyebrow: '02 · PRECISÃO SEM DESPERDÍCIO',
        title: 'Adere às juntas verticais sem escorrer nem pulverizar névoa.',
        body: 'O bico dosador fino desenha um cordão uniforme exatamente sobre o silicone, rodapés ou borrachas. Cada gota permanece no sítio certo durante horas, aumentando o rendimento de cada frasco.',
        imageIndex: 2,
      },
      {
        eyebrow: '03 · VERSATILIDADE EM CASA',
        title: 'Indicado para casa de banho, cozinha e caixilhos.',
        body: 'Prático para cabines de duche, banheiras, juntas de azulejo, bancadas, borracha da máquina de lavar roupa e janelas com condensação.',
        imageIndex: 3,
      },
    ],
    stepsTitle: 'Três passos simples para juntas impecáveis',
    steps: [
      'Passe um pano seco sobre o silicone ou junta para retirar a humidade superficial e aplique uma linha contínua de Gel ByeMold.',
      'Deixe o gel atuar entre 3 a 5 horas (ou durante a noite em manchas antigas) sem enxaguar.',
      'Retire os resíduos com água corrente ou um pano húmido e areje bem a divisão.',
    ],
    specs: [
      { label: 'Conteúdo líquido', value: '100 ml (3.38 fl.oz)' },
      { label: 'Formato', value: 'Gel concentrado de alta aderência' },
      { label: 'Aplicador', value: 'Bico de precisão com tampa de segurança' },
      { label: 'Superfícies indicadas', value: 'Silicone, juntas de azulejo, cerâmica, vidro e borrachas' },
      { label: 'Tempo de atuação', value: '3 a 5 horas (até 8 h em manchas antigas)' },
    ],
    reviews: [
      {
        author: 'Rita Carvalho',
        city: 'Lisboa',
        rating: 5,
        date: 'Há 4 dias',
        comment: 'O silicone da cabine já tinha manchas que nem com lixívia saíam. Deixei o gel durante a noite e de manhã estava praticamente novo.',
        verified: true,
      },
      {
        author: 'Nuno Almeida',
        city: 'Porto',
        rating: 5,
        date: 'Há 1 semana',
        comment: 'O melhor é mesmo não escorrer pelos azulejos abaixo. Apliquei nas janelas do quarto e na borracha da máquina de lavar roupa.',
        verified: true,
      },
      {
        author: 'Mariana Lopes',
        city: 'Braga',
        rating: 5,
        date: 'Há 2 semanas',
        comment: 'Encomendei o pack de dois frascos com pagamento na entrega. Chegou em 48 horas e funcionou logo à primeira.',
        verified: true,
      },
    ],
    faqs: [
      {
        question: 'Qual é a capacidade real de cada frasco de ByeMold?',
        answer: 'Cada frasco contém 100 ml (3.38 fl.oz) de gel concentrado. Como é aplicado em fio fino apenas sobre as juntas afetadas, rende para várias aplicações.',
      },
      {
        question: 'Posso usar na borracha da máquina de lavar roupa e nas janelas?',
        answer: 'Sim. É adequado para borrachas de vedação de máquinas de lavar, caixilhos em alumínio ou PVC, silicone de banheiras e juntas de azulejos.',
      },
      {
        question: 'Que cuidados devo ter durante a aplicação?',
        answer: 'Recomendamos arejar a divisão durante e após a aplicação e usar luvas se tiver pele sensível. Evite o contacto com tecidos ou madeiras não seladas.',
      },
    ],
  },
  {
    slug: 'amparo',
    title: 'Amparo™ — Ténis Ortopédicos com Velcro',
    shortTitle: 'Amparo™ Ténis Ortopédicos',
    subtitle: 'Camurça macia, biqueira larga e fecho prático em velcro com apoio ortopédico (36–41).',
    categorySlug: 'calcado-ortopedico',
    categoryName: 'Calçado Ortopédico',
    price: 36.99,
    regularPrice: 49.99,
    rating: 4.9,
    reviewsCount: 312,
    images: [
      '/images/products/amparo/amparo-1.webp',
      '/images/products/amparo/amparo-2.webp',
      '/images/products/amparo/amparo-3.webp',
      '/images/products/amparo/amparo-4.webp',
      '/images/products/amparo/amparo-5.avif',
    ],
    bullets: [
      'Sola com cunha ortopédica estável que distribui o peso uniformemente.',
      'Biqueira larga e fecho em velcro adaptável a pés largos ou com tendência a inchar.',
      'Palmilha ortopédica incluída com tecido respirável e costuras reforçadas.',
      'Disponível em Preto, Cinzento e Castanho nos tamanhos europeus 36 a 41.',
    ],
    variants: {
      colorsLabel: 'Cor',
      colors: [
        { name: 'Preto', hex: '#18181B' },
        { name: 'Cinzento', hex: '#71717A' },
        { name: 'Castanho', hex: '#6F4E37' },
      ],
      sizes: ['36', '37', '38', '39', '40', '41'],
    },
    editorialMoments: [
      {
        eyebrow: '01 · TECNOLOGIA ORTOPÉDICA',
        title: 'Apoio anatómico pensado para quem passa horas de pé.',
        body: 'A sola dos Amparo™ integra um suporte anatómico que estabiliza o calcanhar e distribui a carga plantar a cada passada, ajudando a reduzir a sobrecarga nos joelhos e tornozelos.',
        imageIndex: 1,
      },
      {
        eyebrow: '02 · AJUSTE AMPLO SEM APERTOS',
        title: 'Camurça macia e velcro regulável em segundos.',
        body: 'Os pés tendem a dilatar ao final da tarde. O corte amplo na zona dos dedos evita atritos, enquanto a tira de velcro permite ajustar a abertura com um só gesto sem atacadores.',
        imageIndex: 2,
      },
      {
        eyebrow: '03 · SEGURANÇA E RESPIRABILIDADE',
        title: 'Passada firme, leveza diária e interior arejado.',
        body: 'Com sola de tração antiderrapante para calçada portuguesa ou piso húmido e materiais respiráveis, oferecem estabilidade discreta para trabalhar, passear ou viajar.',
        imageIndex: 3,
      },
    ],
    stepsTitle: 'Calçar e ajustar em três gestos simples',
    steps: [
      'Abra totalmente a tira de velcro para facilitar a entrada do pé sem dobrar o calcanhar.',
      'Apoie o pé na palmilha ortopédica sentindo o suporte suave do arco plantar e a biqueira livre.',
      'Regule a tensão do velcro à medida do seu conforto ao longo do dia.',
    ],
    specs: [
      { label: 'Exterior', value: 'Camurça macia respirável com costuras reforçadas' },
      { label: 'Fecho', value: 'Tira única em velcro de fixação segura' },
      { label: 'Palmilha', value: 'Ortopédica anatómica com suporte do arco plantar' },
      { label: 'Sola', value: 'Cunha estabilizadora com base antiderrapante' },
      { label: 'Cores e tamanhos', value: 'Preto, Cinzento e Castanho · Tamanhos 36 a 41' },
    ],
    reviews: [
      {
        author: 'Maria João Ferreira',
        city: 'Porto',
        rating: 5,
        date: 'Há 3 dias',
        comment: 'Trabalho muitas horas de pé e no final do dia mal conseguia andar. Desde que uso os Amparo™ sinto o pé apoiado e sem apertar.',
        verified: true,
      },
      {
        author: 'Helena Marques',
        city: 'Lisboa',
        rating: 5,
        date: 'Há 1 semana',
        comment: 'Quando os pés incham ao fim da tarde, basta alargar um pouco a tira de velcro. Muito leves e fáceis de calçar.',
        verified: true,
      },
      {
        author: 'Conceição Almeida',
        city: 'Coimbra',
        rating: 5,
        date: 'Há 2 semanas',
        comment: 'Comprei para a minha mãe e adorou. A biqueira é mesmo larga e a sola dá muita segurança na calçada.',
        verified: true,
      },
    ],
    faqs: [
      {
        question: 'Servem para pés largos ou que costumam inchar?',
        answer: 'Sim. A forma tem biqueira larga, camurça flexível sem pontos rígidos e fecho em velcro facilmente regulável ao longo do dia.',
      },
      {
        question: 'Que tamanho devo escolher?',
        answer: 'Recomendamos escolher o seu número habitual europeu entre o 36 e o 41. Em caso de dúvida entre dois números, opte pelo tamanho acima.',
      },
      {
        question: 'Posso trocar de número caso não sirva?',
        answer: 'Sim. Dispomos de 14 dias após a receção para solicitar troca direta de tamanho ou devolução através do Apoio ao Cliente.',
      },
    ],
  },
  {
    slug: 'brasa',
    title: 'Brasa · Churrasqueira portátil a carvão',
    shortTitle: 'Brasa Churrasqueira',
    subtitle: 'Grelhador portátil a carvão para uso exclusivo ao ar livre — terraço, jardim, varanda ventilada ou campismo.',
    categorySlug: 'casa-e-limpeza',
    categoryName: 'Casa e Limpeza',
    price: 39.99,
    regularPrice: 59.99,
    rating: 4.8,
    reviewsCount: 1210,
    images: [
      '/images/products/brasa/brasa-1.webp',
      '/images/products/brasa/brasa-2.jpg',
      '/images/products/brasa/brasa-3.webp',
      '/images/products/brasa/brasa-4.jpg',
      '/images/products/brasa/brasa-5.webp',
    ],
    bullets: [
      'Grelhador portátil a carvão concebido exclusivamente para utilização ao ar livre.',
      'Ideal para 2 a 5 pessoas em terraços, jardins, varandas abertas bem ventiladas ou campismo.',
      'Corpo em aço com revestimento cerâmico, grelha em inox alimentar e pegas termoisolantes em madeira.',
      'Peças internas totalmente desmontáveis para limpeza simples após arrefecimento completo.',
    ],
    packsTitle: 'Escolha a sua oferta',
    packs: [
      {
        id: '1-unidade',
        label: '1 Unidade',
        price: 39.99,
        regularPrice: 59.99,
      },
      {
        id: '2-unidades',
        label: '2 Unidades · Pack família',
        price: 59.99,
        regularPrice: 89.99,
        badge: 'Pack família',
      },
    ],
    editorialMoments: [
      {
        eyebrow: '01 · GRELHAR AO AR LIVRE',
        title: 'Sabor autêntico a carvão no terraço, jardim ou campismo.',
        body: 'A arquitetura cilíndrica da Brasa com entradas de ar inferiores otimiza a combustão do carvão, permitindo grelhar carne, peixe e legumes para 2 a 5 pessoas ao ar livre com excelente controlo das brasas.',
        imageIndex: 1,
      },
      {
        eyebrow: '02 · MATERIAIS RESISTENTES',
        title: 'Inox alimentar, aço cerâmico e pegas frias em madeira.',
        body: 'O corpo exterior em aço com revestimento cerâmico suporta temperaturas elevadas, enquanto a grelha em aço inoxidável distribui o calor de forma uniforme e as pegas em madeira maciça facilitam o manuseamento.',
        imageIndex: 3,
      },
      {
        eyebrow: '03 · LIMPEZA E TRANSPORTE',
        title: 'Desmonta-se por completo para lavar e arrumar sem esforço.',
        body: 'Depois de as brasas apagarem e o conjunto arrefecer totalmente, a grelha e os compartimentos internos separam-se para lavagem rápida com água e detergente.',
        imageIndex: 4,
      },
    ],
    stepsTitle: 'Preparação segura ao ar livre',
    steps: [
      'Coloque a Brasa exclusivamente no exterior (terraço, jardim, varanda aberta ou campismo), sobre uma superfície plana, estável e afastada de materiais inflamáveis.',
      'Acenda o carvão na câmara central com o fluxo de ar inferior desobstruído e aguarde até formar brasa uniforme antes de colocar a grelha de inox.',
      'Após terminar, aguarde a extinção completa das brasas e o arrefecimento total antes de desmontar e lavar as peças.',
    ],
    specs: [
      { label: 'Tipo e combustível', value: 'Churrasqueira portátil a carvão (uso exclusivo ao ar livre)' },
      { label: 'Capacidade ideal', value: 'Refeições ao ar livre de 2 a 5 pessoas' },
      { label: 'Corpo exterior', value: 'Aço com revestimento cerâmico resistente ao calor' },
      { label: 'Grelha', value: 'Aço inoxidável de qualidade alimentar' },
      { label: 'Pegas e limpeza', value: 'Madeira maciça termoisolante · Peças desmontáveis' },
    ],
    reviews: [
      {
        author: 'Tiago Magalhães',
        city: 'Lisboa',
        rating: 5,
        date: 'Há 3 dias',
        comment: 'Usamos todos os fins de semana no terraço aberto. Aquece depressa, assa uniformemente e desmonta-se num instante para limpar.',
        verified: true,
      },
      {
        author: 'Margarida Lopes',
        city: 'Faro',
        rating: 5,
        date: 'Há 1 semana',
        comment: 'Levámos para o parque de campismo e foi um sucesso. Compacta na bagageira e muito estável na mesa exterior.',
        verified: true,
      },
      {
        author: 'Duarte Pinto',
        city: 'Porto',
        rating: 5,
        date: 'Há 2 semanas',
        comment: 'Excelente construção da grelha em inox e pegas de madeira muito seguras para movimentar após arrefecer.',
        verified: true,
      },
    ],
    faqs: [
      {
        question: 'Posso utilizar a churrasqueira Brasa dentro de casa ou em espaços fechados?',
        answer: 'Não. Por funcionar a carvão, a Brasa destina-se EXCLUSIVAMENTE a utilização ao ar livre (terraço, jardim, varanda aberta bem ventilada ou campismo). A queima de carvão liberta monóxido de carbono, um gás inodoro e potencialmente fatal em divisões interiores, garagens, marquises fechadas ou tendas.',
      },
      {
        question: 'Para quantas pessoas é indicada?',
        answer: 'Foi dimensionada para refeições ao ar livre de 2 a 5 pessoas, mantendo formato compacto para transportar na mala do automóvel.',
      },
      {
        question: 'Como devo limpar depois de grelhar?',
        answer: 'Aguarde sempre que as cinzas se extingam por completo e a estrutura arrefeça totalmente. Em seguida, retire a grelha e os compartimentos interiores para lavar com água morna e detergente.',
      },
    ],
  },
  {
    slug: 'mandaled',
    title: 'MandaLed — Lâmpada Solar com Efeito Mandala',
    shortTitle: 'MandaLed Lâmpada Solar',
    subtitle: 'Projeção geométrica automática ao anoitecer com carregamento 100% solar e proteção IP65.',
    categorySlug: 'jardinagem',
    categoryName: 'Jardinagem',
    price: 29.99,
    regularPrice: 39.99,
    rating: 4.8,
    reviewsCount: 1210,
    images: [
      '/images/products/mandaled/mandaled-1.jpg',
      '/images/products/mandaled/mandaled-2.jpg',
      '/images/products/mandaled/mandaled-3.jpg',
      '/images/products/mandaled/mandaled-4.jpg',
      '/images/products/mandaled/mandaled-5.jpg',
    ],
    bullets: [
      'Sensor crepuscular inteligente: carrega com luz solar de dia e acende ao anoitecer.',
      'Certificação IP65 totalmente resistente à chuva, poeira e humidade exterior.',
      'Instalação em segundos sem cabos nem obras — até 12 horas de autonomia noturna.',
      'Inclui fita dupla-face resistente e parafusos para muros, varandins ou mesas.',
    ],
    packsTitle: 'Escolha a sua oferta',
    packs: [
      {
        id: '1-unidade',
        label: '1 Unidade',
        price: 29.99,
        regularPrice: 39.99,
      },
      {
        id: '2-unidades',
        label: '2 Unidades',
        price: 36.99,
        regularPrice: 56.99,
      },
      {
        id: '4-unidades',
        label: '4 Unidades',
        price: 44.99,
        regularPrice: 74.99,
        badge: 'Mais escolhido',
      },
      {
        id: '8-unidades',
        label: '8 Unidades',
        price: 59.99,
        regularPrice: 99.99,
        badge: 'Melhor valor',
      },
    ],
    editorialMoments: [
      {
        eyebrow: '01 · ZERO CABOS NEM OBRAS',
        title: 'Instale em segundos em muros, varandins ou mesas de jardim.',
        body: 'Sem fios à vista nem necessidade de puxar tomadas para o exterior. A MandaLed funciona de forma autónoma a energia solar e inclui fita dupla-face e parafusos de fixação.',
        imageIndex: 4,
      },
      {
        eyebrow: '02 · SENSOR CREPUSCULAR AUTOMÁTICO',
        title: 'Carrega com o sol durante o dia e brilha até 12 horas à noite.',
        body: 'O painel solar capta energia em 4 a 8 horas de luz natural. Ao escurecer, o sensor ativa automaticamente a projeção geométrica em mandala até ao amanhecer.',
        imageIndex: 2,
      },
      {
        eyebrow: '03 · RESISTÊNCIA EXTERIOR IP65',
        title: 'Preparada para chuva, humidade e intempéries todo o ano.',
        body: 'Fabricada com materiais resistentes aos raios UV e vedação certificada IP65, suporta chuva forte e humidade para iluminar caminhos e terraços sem preocupações.',
        imageIndex: 3,
      },
    ],
    stepsTitle: 'Três passos únicos de instalação',
    steps: [
      'Retire momentaneamente a tampa do painel solar e coloque o interruptor interno na posição ON.',
      'Posicione a lâmpada num muro, corrimão ou mesa onde receba luz solar direta durante 4 a 8 horas.',
      'Deixe o sensor crepuscular acender automaticamente ao anoitecer durante 8 a 12 horas contínuas.',
    ],
    specs: [
      { label: 'Dimensões', value: '8,4 cm de diâmetro × 8,6 cm de altura' },
      { label: 'Grau de proteção', value: 'IP65 (à prova de chuva, humidade e poeira)' },
      { label: 'Alimentação', value: 'Painel solar integrado 100% autónomo' },
      { label: 'Tempo de carga', value: '4 a 8 horas de exposição solar diurna' },
      { label: 'Autonomia noturna', value: '8 a 12 horas de iluminação contínua' },
    ],
    reviews: [
      {
        author: 'Ricardo Tavares',
        city: 'Faro',
        rating: 5,
        date: 'Há 3 dias',
        comment: 'Instalei quatro no muro do terraço sem furar nada, apenas com a fita incluída. À noite ficam acesas até de madrugada.',
        verified: true,
      },
      {
        author: 'Carla Fonseca',
        city: 'Sintra',
        rating: 5,
        date: 'Há 1 semana',
        comment: 'Estava receosa por causa da humidade aqui da serra, mas já passaram várias chuvadas e acendem todas as noites.',
        verified: true,
      },
      {
        author: 'Vasco Monteiro',
        city: 'Porto',
        rating: 5,
        date: 'Há 2 semanas',
        comment: 'Ficaram ótimas na varanda. Luz suave e muito decorativa sem gastar eletricidade.',
        verified: true,
      },
    ],
    faqs: [
      {
        question: 'Suporta chuva forte e humidade no exterior?',
        answer: 'Sim. Conta com certificação IP65 e corpo resistente à corrosão, preparado para permanecer no exterior durante todo o ano.',
      },
      {
        question: 'Carrega mesmo em dias parcialmente nublados?',
        answer: 'Sim, o painel solar capta energia mesmo sem sol pleno, embora a exposição direta garanta máxima autonomia noturna.',
      },
      {
        question: 'Tenho de ligar e desligar todos os dias?',
        answer: 'Não. Basta colocar o interruptor interno em ON uma única vez; o sensor acende ao anoitecer e desliga de manhã.',
      },
    ],
  },
  {
    slug: 'comfybots',
    title: 'ComfyBots — Botas de Pele com Forro Polar',
    shortTitle: 'ComfyBots Botas Polares',
    subtitle: 'Pele impermeável, forro térmico polar e palmilha ortopédica removível para o inverno (36–41).',
    categorySlug: 'calcado-ortopedico',
    categoryName: 'Calçado Ortopédico',
    price: 39.99,
    regularPrice: 69.99,
    rating: 4.8,
    reviewsCount: 1243,
    images: [
      '/images/products/comfybots/comfybots-1.webp',
      '/images/products/comfybots/comfybots-2.webp',
      '/images/products/comfybots/comfybots-3.webp',
      '/images/products/comfybots/comfybots-4.webp',
      '/images/products/comfybots/comfybots-5.webp',
    ],
    bullets: [
      'Exterior em pele tratada impermeável com costuras reforçadas contra chuva.',
      'Forro interior polar macio que mantém os pés quentes sem meias espessas.',
      'Palmilha ortopédica amovível com absorção de impacto e sola antiderrapante.',
      'Fecho lateral prático e forma larga disponível em Preto e Vermelho (36–41).',
    ],
    variants: {
      colorsLabel: 'Cor',
      colors: [
        { name: 'Preto', hex: '#18181B' },
        { name: 'Vermelho', hex: '#7A1C24' },
      ],
      sizes: ['36', '37', '38', '39', '40', '41'],
    },
    editorialMoments: [
      {
        eyebrow: '01 · CONFORTO E POSTURA',
        title: 'Apoio ortopédico que alivia o cansaço ao fim do dia.',
        body: 'A palmilha ortopédica das ComfyBots distribui a pressão plantar de forma equilibrada e amortece o impacto no calcanhar, com corte largo que evita atritos no tornozelo e nos dedos.',
        imageIndex: 2,
      },
      {
        eyebrow: '02 · ISOLAMENTO TÉRMICO',
        title: 'Forro polar aconchegante sem volume excessivo.',
        body: 'O interior revestido a forro polar térmico retém o calor natural desde o primeiro momento, mantendo os pés confortáveis mesmo nas manhãs mais frias de inverno.',
        imageIndex: 1,
      },
      {
        eyebrow: '03 · CHUVA E PISO MOLHADO',
        title: 'Pele impermeável e sola aderente para o dia a dia urbano.',
        body: 'Com pele exterior impermeável e sola com relevo antiderrapante, garantem tração segura em passeios molhados mantendo um visual discreto para trabalho ou lazer.',
        imageIndex: 3,
      },
    ],
    stepsTitle: 'Como escolher o tamanho ideal em 3 passos',
    steps: [
      'Calce as meias habituais de inverno e encoste o calcanhar suavemente a uma parede sobre uma folha de papel.',
      'Marque a extremidade do dedo mais comprido em ambos os pés utilizando como referência o pé maior.',
      'Escolha o seu número habitual entre o 36 e o 41; se usar palmilhas próprias mais espessas, opte pelo tamanho acima.',
    ],
    specs: [
      { label: 'Material exterior', value: 'Pele tratada impermeável com costuras reforçadas' },
      { label: 'Interior', value: 'Forro polar térmico de toque macio' },
      { label: 'Palmilha', value: 'Ortopédica anatómica amovível' },
      { label: 'Sola e fecho', value: 'Borracha antiderrapante · Fecho lateral prático' },
      { label: 'Cores e tamanhos', value: 'Preto e Vermelho · Tamanhos 36 a 41' },
    ],
    reviews: [
      {
        author: 'Camila Correia',
        city: 'Lisboa',
        rating: 5,
        date: 'Há 2 dias',
        comment: 'Muito confortáveis graças ao forro polar interior, leves ao caminhar e o fecho lateral torna tudo muito prático.',
        verified: true,
      },
      {
        author: 'Beatriz Costa',
        city: 'Braga',
        rating: 5,
        date: 'Há 6 dias',
        comment: 'Tenho usado todos os dias com chuva no Minho e os pés ficam completamente secos e quentes. A sola agarra muito bem.',
        verified: true,
      },
      {
        author: 'Isabel Tavares',
        city: 'Guarda',
        rating: 5,
        date: 'Há 1 semana',
        comment: 'Têm espaço suficiente para os dedos e a palmilha ajuda imenso nas dores lombares quando caminho muito.',
        verified: true,
      },
    ],
    faqs: [
      {
        question: 'Aquecem e isolam mesmo em dias de chuva?',
        answer: 'Sim. O exterior em pele é impermeável com costuras reforçadas e o forro polar interior retém o calor sem necessitar de meias grossas.',
      },
      {
        question: 'É possível retirar a palmilha ortopédica?',
        answer: 'Sim, a palmilha é totalmente amovível para poder arejar ou substituir pela sua palmilha ortopédica personalizada.',
      },
      {
        question: 'O corte aperta no peito do pé?',
        answer: 'Não. A forma é larga e o fecho lateral facilita a entrada e a saída do pé sem esforço.',
      },
    ],
  },
  {
    slug: 'freshsofa',
    title: 'FreshSofa — Capa Refrescante Premium para Sofá',
    shortTitle: 'FreshSofa Capa Sofá',
    subtitle: 'Microfibra acolchoada de 3 camadas resistente a líquidos, pelos e arranhões (2, 3 e 4 lugares).',
    categorySlug: 'casa-e-limpeza',
    categoryName: 'Casa e Limpeza',
    price: 39.99,
    regularPrice: 59.99,
    rating: 4.8,
    reviewsCount: 1267,
    images: [
      '/images/products/freshsofa/freshsofa-1.webp',
      '/images/products/freshsofa/freshsofa-2.webp',
      '/images/products/freshsofa/freshsofa-3.webp',
      '/images/products/freshsofa/freshsofa-4.webp',
      '/images/products/freshsofa/freshsofa-5.webp',
    ],
    bullets: [
      'Tecido altamente resistente a líquidos que dá tempo de limpar antes de manchar.',
      'Microfibra acolchoada de 3 camadas fresca ao toque e resistente a pelos e garras.',
      'Tiras elásticas traseiras de fixação firme que evitam que a capa deslize.',
      'Lavável à máquina a 30 °C, disponível em Bege e Castanho para 2, 3 ou 4 lugares.',
    ],
    variants: {
      colorsLabel: 'Cor',
      colors: [
        { name: 'Bege', hex: '#D8C7B2' },
        { name: 'Castanho', hex: '#7C5C43' },
      ],
    },
    packsTitle: 'Escolha a medida',
    packs: [
      {
        id: '2-lugares',
        label: '2 Lugares (140–160 cm)',
        price: 39.99,
        regularPrice: 59.99,
      },
      {
        id: '3-lugares',
        label: '3 Lugares (180–210 cm)',
        price: 44.99,
        regularPrice: 64.99,
        badge: 'Mais escolhido',
      },
      {
        id: '4-lugares',
        label: '4 Lugares (230–270 cm)',
        price: 49.99,
        regularPrice: 69.99,
      },
    ],
    editorialMoments: [
      {
        eyebrow: '01 · ESCUDO ANTI-ANIMAIS',
        title: 'Proteção diária contra pelos, unhas e sujidade.',
        body: 'A estrutura acolchoada de 3 camadas da FreshSofa protege os estofos originais contra arranhões, patinhas e acumulação de pelos. Os pelos saem facilmente com uma sacudidela.',
        imageIndex: 1,
      },
      {
        eyebrow: '02 · REPELÊNCIA A LÍQUIDOS',
        title: 'Retarda pequenos derrames antes que atinjam o estofo.',
        body: 'Com tratamento resistente à água, os salpicos formam gotas à superfície durante tempo suficiente para passar um pano seco antes de penetrar nas almofadas.',
        imageIndex: 2,
      },
      {
        eyebrow: '03 · FRESCURA E HIGIENE',
        title: 'Microfibra respirável lavável na máquina a 30 °C.',
        body: 'Ao contrário de capas plásticas que aquecem no verão, a microfibra FreshSofa mantém um toque fresco todo o ano e lava-se facilmente na máquina.',
        imageIndex: 3,
      },
    ],
    stepsTitle: 'Coloque no sofá em menos de 2 minutos',
    steps: [
      'Estenda a capa sobre o sofá alinhando a secção maior com o encosto e o assento.',
      'Passe as tiras elásticas resistentes pela traseira do encosto para evitar deslizes.',
      'Acomode as abas laterais sobre os braços do sofá e alise os cantos.',
    ],
    specs: [
      { label: 'Material', value: 'Microfibra refrescante acolchoada de 3 camadas' },
      { label: 'Medida 2 Lugares', value: 'Largura total 140–160 cm (inclui braços)' },
      { label: 'Medida 3 Lugares', value: 'Largura total 180–210 cm (inclui braços)' },
      { label: 'Medida 4 Lugares', value: 'Largura total 230–270 cm (inclui braços)' },
      { label: 'Lavagem', value: 'Máquina até 30 °C com detergente suave' },
    ],
    reviews: [
      {
        author: 'Inês Carvalho',
        city: 'Setúbal',
        rating: 5,
        date: 'Há 3 dias',
        comment: 'Antes passava o aspirador todos os dias no sofá por causa do meu labrador. Agora sacudo a capa em segundos e o tecido não aquece nada.',
        verified: true,
      },
      {
        author: 'Diogo Oliveira',
        city: 'Porto',
        rating: 5,
        date: 'Há 1 semana',
        comment: 'O nosso sofá é em pele e todas as mantas escorregavam. Com as tiras elásticas atrás esta capa mantém-se sempre direita.',
        verified: true,
      },
      {
        author: 'Catarina Almeida',
        city: 'Lisboa',
        rating: 5,
        date: 'Há 2 semanas',
        comment: 'Já lavei duas vezes a 30 graus e secou num instante. Salvou o estofo de um derrame de sumo.',
        verified: true,
      },
    ],
    faqs: [
      {
        question: 'Como sei qual a medida certa para o meu sofá?',
        answer: 'Meça a largura total de ponta a ponta incluindo os braços: 140–160 cm corresponde a 2 lugares; 180–210 cm a 3 lugares; 230–270 cm a 4 lugares.',
      },
      {
        question: 'A capa escorrega em sofás de pele?',
        answer: 'Não. As tiras elásticas traseiras prendem-se por trás do encosto para manter a capa fixa mesmo ao levantar-se.',
      },
      {
        question: 'Posso lavar na máquina?',
        answer: 'Sim, até 30 °C com detergente suave e secagem ao ar livre. Não utilize lixívia nem passe a ferro.',
      },
    ],
  },
  {
    slug: 'noel',
    title: 'Noel — Árvore de Natal Dobrável Pré-Decorada',
    shortTitle: 'Noel Árvore Dobrável',
    subtitle: 'Sistema pop-up montado em menos de 2 minutos com 30 bolas incluídas e dobragem plana (150 cm / 180 cm).',
    categorySlug: 'casa-e-limpeza',
    categoryName: 'Casa e Limpeza',
    price: 69.99,
    regularPrice: 139.99,
    rating: 4.8,
    reviewsCount: 1118,
    images: [
      '/images/products/noel/noel-1.webp',
      '/images/products/noel/noel-2.webp',
      '/images/products/noel/noel-3.webp',
      '/images/products/noel/noel-4.webp',
      '/images/products/noel/noel-5.webp',
    ],
    bullets: [
      'Mecanismo pop-up pronto em menos de 2 minutos sem ferramentas.',
      'Inclui 30 bolas e estrela de topo coordenadas com o modelo escolhido.',
      'Dobra-se num disco plano compacto para guardar debaixo da cama ou num armário.',
      '3 modelos disponíveis: Milão Dourado, Paris Vermelho e Viena Cor-de-rosa.',
    ],
    variants: {
      colorsLabel: 'Modelo',
      colors: [
        { name: 'Milão Dourado', hex: '#C9A23F' },
        { name: 'Paris Vermelho', hex: '#991B1B' },
        { name: 'Viena Cor-de-rosa', hex: '#D9779B' },
      ],
    },
    packsTitle: 'Escolha a altura',
    packs: [
      {
        id: '150-cm',
        label: '150 cm · Apartamento',
        price: 69.99,
        regularPrice: 139.99,
      },
      {
        id: '180-cm',
        label: '180 cm · Sala ampla',
        price: 79.99,
        regularPrice: 159.99,
        badge: 'Mais escolhido',
      },
    ],
    editorialMoments: [
      {
        eyebrow: '01 · MONTAGEM SEM ESFORÇO',
        title: 'Pronta em menos de 2 minutos com sistema pop-up.',
        body: 'Basta encaixar os tubos centrais na base metálica e deixar a espiral cair naturalmente até ao chão. Sem ramos espetados nem instruções complexas.',
        imageIndex: 1,
      },
      {
        eyebrow: '02 · JÁ VEM DECORADA',
        title: '30 bolas e estrela incluídas em 3 estilos coordenados.',
        body: 'Cada árvore Noel chega pré-decorada com bolas, adornos e estrela de topo no estilo escolhido: Milão Dourado, Paris Vermelho ou Viena Cor-de-rosa.',
        imageIndex: 2,
      },
      {
        eyebrow: '03 · ARRUMAÇÃO COMPACTA',
        title: 'Quando termina a época, dobra-se em disco plano.',
        body: 'Em janeiro basta levantar a base inferior acompanhando a espiral para comprimir toda a árvore num formato fino que cabe debaixo da cama ou num roupeiro.',
        imageIndex: 3,
      },
    ],
    stepsTitle: 'Montagem e arrumação em três gestos',
    steps: [
      'Abra a base metálica antiderrapante numa zona plana da sala e encaixe o mastro central.',
      'Coloque a ponteira no topo do mastro e solte a estrutura em espiral até assentar.',
      'No fim das festas, recolha de baixo para cima em disco plano e guarde na caixa fina.',
    ],
    specs: [
      { label: 'Tipo', value: 'Árvore de Natal artificial dobrável tipo pop-up' },
      { label: 'Modelos', value: 'Milão Dourado, Paris Vermelho e Viena Cor-de-rosa' },
      { label: 'Alturas disponíveis', value: '150 cm ou 180 cm' },
      { label: 'Decoração incluída', value: '30 bolas temáticas e estrela de topo' },
      { label: 'Base e arrumação', value: 'Suporte metálico antiderrapante · Dobragem plana' },
    ],
    reviews: [
      {
        author: 'Sofia Martins',
        city: 'Lisboa',
        rating: 5,
        date: 'Há 4 dias',
        comment: 'Vivo num T1 em Lisboa e nunca tinha onde guardar uma árvore tradicional. Esta abre num segundo e depois cabe debaixo da cama.',
        verified: true,
      },
      {
        author: 'Ana Rita Mendes',
        city: 'Porto',
        rating: 5,
        date: 'Há 1 semana',
        comment: 'O modelo Milão Dourado já vem com as bolas e estrela, não tive de comprar mais nada.',
        verified: true,
      },
      {
        author: 'Margarida Cunha',
        city: 'Aveiro',
        rating: 5,
        date: 'Há 2 semanas',
        comment: 'Adorei o modelo Viena em cor-de-rosa, ficou perfeito no escritório e não sujou nada ao montar.',
        verified: true,
      },
    ],
    faqs: [
      {
        question: 'Inclui mesmo as bolas e os enfeites?',
        answer: 'Sim, chega pré-decorada com 30 bolas e detalhes coordenados consoante o modelo escolhido (Milão, Paris ou Viena) além da estrela de topo.',
      },
      {
        question: 'Quanto espaço ocupa depois de dobrada?',
        answer: 'Comprime-se num disco plano fino dentro da caixa original, cabendo facilmente debaixo da cama ou num armário estreito.',
      },
      {
        question: 'Qual a altura devo escolher: 150 cm ou 180 cm?',
        answer: 'A versão de 150 cm adapta-se melhor a apartamentos compactos ou escritórios; a de 180 cm oferece presença clássica em salas amplas.',
      },
    ],
  },
  {
    slug: 'artbundle',
    title: 'ArtBundle — Marcadores Pincel de Tinta Acrílica',
    shortTitle: 'ArtBundle Marcadores Acrílicos',
    subtitle: 'Sistema Free-Ink com ponta pincel flexível (0,5–4 mm), tinta à base de água EN71 e secagem rápida.',
    categorySlug: 'infantil',
    categoryName: 'Infantil',
    price: 32.99,
    regularPrice: 42.99,
    rating: 4.8,
    reviewsCount: 1267,
    images: [
      '/images/products/artbundle/artbundle-1.jpg',
      '/images/products/artbundle/artbundle-2.webp',
      '/images/products/artbundle/artbundle-3.webp',
      '/images/products/artbundle/artbundle-4.webp',
      '/images/products/artbundle/artbundle-5.jpg',
    ],
    bullets: [
      'Sistema de fluxo contínuo Free-Ink: pinta logo sem agitar nem bombear.',
      'Ponta pincel flexível para contornos de 0,5 mm ou preenchimentos até 4 mm.',
      'Tinta acrílica à base de água, inodora e certificada não tóxica (EN71).',
      'Pinta sobre papel, pedra, madeira, vidro, cerâmica, lona e plástico.',
    ],
    packsTitle: 'Escolha o estojo',
    packs: [
      {
        id: 'pack-12',
        label: 'Estojo 12 Marcadores',
        price: 32.99,
        regularPrice: 42.99,
      },
      {
        id: 'pack-36',
        label: 'Estojo 36 Marcadores',
        price: 39.99,
        regularPrice: 54.99,
      },
      {
        id: 'pack-48',
        label: 'Estojo 48 Marcadores',
        price: 44.99,
        regularPrice: 64.99,
        badge: 'Mais escolhido',
      },
      {
        id: 'pack-72',
        label: 'Estojo 72 Marcadores',
        price: 49.99,
        regularPrice: 79.99,
        badge: 'Melhor valor',
      },
    ],
    editorialMoments: [
      {
        eyebrow: '01 · PONTA PINCEL ELÁSTICA',
        title: 'De detalhes finos de 0,5 mm a preenchimentos suaves sem falhas.',
        body: 'A ponta cónica flexível adapta-se ao ângulo da mão: na vertical desenha contornos precisos de 0,5 mm e a 45° preenche áreas amplas até 4 mm sem obstruir.',
        imageIndex: 1,
      },
      {
        eyebrow: '02 · TINTA ULTRAOPACA',
        title: 'Cobre sobre fundos escuros e múltiplos materiais.',
        body: 'Pedra, madeira, cerâmica, vidro, lona ou cartão: a tinta acrílica de elevada pigmentação fixa-se em 90 a 120 segundos, permitindo sobrepor cores claras sobre escuras.',
        imageIndex: 3,
      },
      {
        eyebrow: '03 · SEGURANÇA ESCOLAR EN71',
        title: 'À base de água, inodoros e seguros para trabalhar em família.',
        body: 'Isentos de solventes voláteis e certificados segundo as normas EN71 e ASTM D-4236, garantem tardes criativas limpas e sem odores fortes.',
        imageIndex: 2,
      },
    ],
    stepsTitle: 'Três passos simples para resultados de artista',
    steps: [
      'Destape e pinte de imediato graças ao sistema direto Free-Ink sem bombear.',
      'Varie a inclinação entre 90° e 45° para alternar entre traços finos e sombreados.',
      'Feche bem até ao clique após utilizar e guarde o estojo na horizontal.',
    ],
    specs: [
      { label: 'Ponta', value: 'Pincel cónica flexível (0,5 mm a 4 mm)' },
      { label: 'Sistema de tinta', value: 'Fluxo contínuo direto Free-Ink' },
      { label: 'Fórmula', value: 'Tinta acrílica à base de água, ultraopaca e inodora' },
      { label: 'Secagem', value: '90 a 120 segundos (resistente à água depois de seca)' },
      { label: 'Certificação', value: 'Não tóxico, certificado EN71 / ASTM D-4236' },
    ],
    reviews: [
      {
        author: 'Mariana Rodrigues',
        city: 'Lisboa',
        rating: 5,
        date: 'Há 2 dias',
        comment: 'Ofereci à minha filha de 8 anos e passámos o fim de semana a pintar seixos e canecas. As cores cobrem mesmo por cima do preto.',
        verified: true,
      },
      {
        author: 'Tiago Santos',
        city: 'Coimbra',
        rating: 5,
        date: 'Há 5 dias',
        comment: 'Não precisam de bombear e não deixam cheiro nenhum na sala. Fluxo muito uniforme.',
        verified: true,
      },
      {
        author: 'Leonor Correia',
        city: 'Porto',
        rating: 5,
        date: 'Há 1 semana',
        comment: 'O estojo mantém tudo organizado e numerado. Muito práticos para trabalhos escolares em madeira e cartolina.',
        verified: true,
      },
    ],
    faqs: [
      {
        question: 'Em que superfícies funcionam estes marcadores?',
        answer: 'Funcionam em papel, cartolina, pedra, madeira, cerâmica, vidro, lona, metal e plástico com alta opacidade.',
      },
      {
        question: 'São seguros para crianças e saem da pele?',
        answer: 'Sim. São à base de água, sem solventes e certificados EN71 (recomendado a partir dos 3 anos). Saem das mãos com água morna e sabão.',
      },
      {
        question: 'É necessário agitar ou bombear antes de pintar?',
        answer: 'Não. O sistema Free-Ink alimenta a ponta de forma contínua logo ao retirar a tampa.',
      },
    ],
  },
  {
    slug: 'crystalserum',
    title: 'CrystalSerum — Revestimento Cerâmico Avançado 9H',
    shortTitle: 'CrystalSerum Cerâmico 9H',
    subtitle: 'Nanocerâmica SiO₂ de 100 ml com brilho espelhado, efeito hidrofóbico e proteção até 12 meses.',
    categorySlug: 'para-o-seu-veiculo',
    categoryName: 'Para o seu veículo',
    price: 29.99,
    regularPrice: 39.99,
    rating: 4.8,
    reviewsCount: 1180,
    images: [
      '/images/products/crystalserum/crystalserum-1.jpg',
      '/images/products/crystalserum/crystalserum-2.webp',
      '/images/products/crystalserum/crystalserum-3.jpg',
      '/images/products/crystalserum/crystalserum-4.jpg',
      '/images/products/crystalserum/crystalserum-5.jpg',
    ],
    bullets: [
      'Película hidrofóbica com partículas de SiO₂ que repele água, pó e lama.',
      'Ajuda a travar oxidação superficial e a selar micro-arranhões do verniz.',
      'Proteção cerâmica 9H com duração estimada até 12 meses por aplicação.',
      'Frasco concentrado de 100 ml adequado para carroçaria, metais e jantes.',
    ],
    packsTitle: 'Escolha a sua oferta',
    packs: [
      {
        id: '1-unidade',
        label: '1 Unidade · 100 ml',
        price: 29.99,
        regularPrice: 39.99,
      },
      {
        id: '2-unidades',
        label: '2 Unidades · 200 ml',
        price: 36.99,
        regularPrice: 56.99,
        badge: 'Mais escolhido',
      },
      {
        id: '3-mais-1',
        label: '3 Unidades + 1 Grátis (400 ml)',
        price: 43.99,
        regularPrice: 73.99,
        badge: 'Melhor valor',
      },
    ],
    editorialMoments: [
      {
        eyebrow: '01 · ESCUDO CERÂMICO 9H',
        title: 'Brilho profundo de exposição e menor aderência de sujidade.',
        body: 'A fórmula nanocerâmica líquida à base de SiO₂ forma uma película transparente protetora sobre o verniz original, intensificando o reflexo da pintura e reduzindo a fixação de pó e resina.',
        imageIndex: 1,
      },
      {
        eyebrow: '02 · EFEITO HIDROFÓBICO',
        title: 'A água escorre de imediato sem deixar marcas calcárias.',
        body: 'Ao contactar com a chuva ou durante a lavagem, as gotas formam pérolas e deslizam pela carroçaria, vidros e jantes, facilitando futuras lavagens.',
        imageIndex: 2,
      },
      {
        eyebrow: '03 · APLICAÇÃO CASEIRA',
        title: 'Resultados de detalhe automóvel aplicados à sombra em minutos.',
        body: 'Basta aplicar algumas gotas por secção e lustrar com um pano de microfibra limpo para conseguir um acabamento suave e protegido sem custos de oficina.',
        imageIndex: 4,
      },
    ],
    stepsTitle: 'Três passos simples para selar a pintura',
    steps: [
      'Lave e seque completamente a carroçaria trabalhando sempre à sombra e com a chapa fria.',
      'Aplique algumas gotas de CrystalSerum por secção em movimentos cruzados uniformes.',
      'Lustre antes de secar por completo com um pano de microfibra seco e macio.',
    ],
    specs: [
      { label: 'Tipo', value: 'Nanocerâmica líquida de alta densidade (9H)' },
      { label: 'Conteúdo', value: '100 ml por frasco concentrado' },
      { label: 'Composição ativa', value: 'Partículas de SiO₂ e inibidores de corrosão ligeira' },
      { label: 'Compatibilidade', value: 'Carroçarias (verniz claro, metalizadas, peroladas), metais e jantes' },
      { label: 'Duração estimada', value: 'Até 12 meses de proteção e repelência hidrofóbica' },
    ],
    reviews: [
      {
        author: 'Filipe Ribeiro',
        city: 'Matosinhos',
        rating: 5,
        date: 'Há 3 dias',
        comment: 'Apliquei no meu carro preto e ficou com um brilho impressionante. Quando chove parece que a água foge da pintura.',
        verified: true,
      },
      {
        author: 'Bruno Magalhães',
        city: 'Lisboa',
        rating: 5,
        date: 'Há 1 semana',
        comment: 'Usei nos dois carros cá de casa e na mota. As jantes agora lavam-se muito mais depressa.',
        verified: true,
      },
      {
        author: 'Henrique Gomes',
        city: 'Aveiro',
        rating: 5,
        date: 'Há 2 semanas',
        comment: 'O verniz parecia baço ao sol e ganhou logo profundidade. Muito superior às ceras comuns.',
        verified: true,
      },
    ],
    faqs: [
      {
        question: 'É seguro para qualquer cor de pintura automóvel?',
        answer: 'Sim, é compatível com verniz transparente, pinturas brilhantes, metalizadas e peroladas. Em pinturas mate recomenda-se testar previamente numa zona discreta.',
      },
      {
        question: 'O que inclui cada embalagem?',
        answer: 'Recebe 1, 2 ou 4 frascos concentrados de 100 ml conforme o pack selecionado, permitindo utilizar os seus panos de microfibra preferidos.',
      },
      {
        question: 'Quanto tempo dura a proteção 9H?',
        answer: 'A camada hidrofóbica protetora mantém-se ativa até 12 meses consoante a frequência e produtos de lavagem.',
      },
    ],
  },
  {
    slug: 'eyeprint',
    title: 'EyePrint™ — Eyeliner Carimbo Perfeito Instantâneo',
    shortTitle: 'EyePrint™ Eyeliner',
    subtitle: 'Caneta dupla com carimbo simétrico esquerdo e direito e ponta delineadora à prova de água.',
    categorySlug: 'para-ela',
    categoryName: 'Para ela',
    price: 29.99,
    regularPrice: 39.99,
    rating: 4.8,
    reviewsCount: 1236,
    images: [
      '/images/products/eyeprint/eyeprint-1.webp',
      '/images/products/eyeprint/eyeprint-2.webp',
      '/images/products/eyeprint/eyeprint-3.webp',
      '/images/products/eyeprint/eyeprint-4.webp',
      '/images/products/eyeprint/eyeprint-5.webp',
    ],
    bullets: [
      'Design duplo com carimbo específico para olho esquerdo e direito.',
      'Fórmula preta pigmentada 100% resistente à água, suor e humidade.',
      'Secagem rápida em segundos sem borrar nem transferir para a pálpebra.',
      'Formato compacto portátil com rendimento para 2 a 3 meses de uso frequente.',
    ],
    packsTitle: 'Escolha a sua oferta',
    packs: [
      {
        id: '1-unidade',
        label: '1 Unidade',
        price: 29.99,
        regularPrice: 39.99,
      },
      {
        id: '2-unidades',
        label: '2 Unidades',
        price: 36.99,
        regularPrice: 56.99,
      },
      {
        id: '3-mais-softglow',
        label: '3 + 1 Base SoftGlow oferta',
        price: 43.99,
        regularPrice: 73.99,
        badge: 'Oferta especial',
      },
    ],
    editorialMoments: [
      {
        eyebrow: '01 · DELINEADO SEM ESFORÇO',
        title: 'O fim dos olhos desiguais e das tentativas repetidas ao espelho.',
        body: 'Com uma ponta carimbo desenhada para o olho esquerdo e outra para o direito, o EyePrint™ garante o ângulo exato em segundos mesmo sem prática prévia.',
        imageIndex: 1,
      },
      {
        eyebrow: '02 · LONGA DURAÇÃO',
        title: 'Preto intenso à prova de água e suor todo o dia.',
        body: 'A tinta pigmentada fixa-se rapidamente sem transferir ao piscar os olhos, mantendo o traço limpo e definido durante horas.',
        imageIndex: 3,
      },
      {
        eyebrow: '03 · PORTÁTIL E PRECISO',
        title: 'Ponta delineadora oposta para unir o traço com naturalidade.',
        body: 'Depois de carimbar o canto externo, utilize a ponta fina para prolongar a linha junto às pestanas. Fácil de remover com água micelar.',
        imageIndex: 4,
      },
    ],
    stepsTitle: 'Três passos para um olhar definido em segundos',
    steps: [
      'Retire a oleosidade da pálpebra com um disco de algodão (ou um toque de pó fixador) antes de aplicar.',
      'Pressione suavemente o carimbo correspondente ao olho no canto externo durante 1 a 2 segundos e levante na vertical.',
      'Una a cauda à linha das pestanas com a ponta fina e guarde na horizontal bem tapado.',
    ],
    specs: [
      { label: 'Formato', value: 'Caneta dupla: carimbo esquerdo/direito + ponta fina' },
      { label: 'Cor', value: 'Preto intenso de alta pigmentação' },
      { label: 'Resistência', value: 'À prova de água, suor e humidade' },
      { label: 'Tipo de pele', value: 'Adequado a todos os tipos de pele, incluindo sensível' },
      { label: 'Durabilidade', value: '2 a 3 meses por unidade com utilização frequente' },
    ],
    reviews: [
      {
        author: 'Cláudia Teixeira',
        city: 'Lisboa',
        rating: 5,
        date: 'Há 2 dias',
        comment: 'Demorava dez minutos todas as manhãs e acabava sempre por limpar um olho. Agora carimbo em três segundos e fica simétrico.',
        verified: true,
      },
      {
        author: 'Raquel Pires',
        city: 'Porto',
        rating: 5,
        date: 'Há 6 dias',
        comment: 'Não borra nada mesmo em dias húmidos. A base SoftGlow do pack também tem um acabamento muito natural.',
        verified: true,
      },
      {
        author: 'Catarina Vieira',
        city: 'Braga',
        rating: 5,
        date: 'Há 1 semana',
        comment: 'Nunca tive jeito para eyeliner e com este acerto à primeira. Chegou muito bem embalado.',
        verified: true,
      },
    ],
    faqs: [
      {
        question: 'Borra com calor, suor ou humidade?',
        answer: 'Não. A fórmula é resistente à água e de secagem rápida. Em pálpebras mais oleosas recomenda-se aplicar um pouco de pó fixador antes.',
      },
      {
        question: 'É adequado para olhos sensíveis?',
        answer: 'Sim, a fórmula é confortável e sai facilmente no final do dia com água micelar ou desmaquilhante bifásico.',
      },
      {
        question: 'Como conservar para não secar a ponta?',
        answer: 'Feche firmemente ambas as tampas após cada utilização e guarde na posição horizontal.',
      },
    ],
  },
  {
    slug: 'buzzoff',
    title: 'BuzzOff™ — Repelente Elétrico de Pragas Domésticas',
    shortTitle: 'BuzzOff™ Repelente',
    subtitle: 'Ondas ultrassónicas silenciosas (22–65 kHz) até 120 m², sem químicos nem recargas.',
    categorySlug: 'casa-e-limpeza',
    categoryName: 'Casa e Limpeza',
    price: 27.99,
    regularPrice: 39.99,
    rating: 4.8,
    reviewsCount: 1178,
    images: [
      '/images/products/buzzoff/buzzoff-1.webp',
      '/images/products/buzzoff/buzzoff-2.jpg',
      '/images/products/buzzoff/buzzoff-3.jpg',
      '/images/products/buzzoff/buzzoff-4.webp',
      '/images/products/buzzoff/buzzoff-5.webp',
    ],
    bullets: [
      '100% isento de pesticidas, cheiros, fumo ou armadilhas.',
      'Seguro para crianças, cães, gatos, aves e peixes (22–65 kHz).',
      'Alcance efetivo até 120 m² em espaço aberto com consumo inferior a 3 W.',
      'Sistema Plug-and-Forget sem filtros nem recargas mensais.',
    ],
    packsTitle: 'Escolha a sua oferta',
    packs: [
      {
        id: '2-unidades',
        label: '2 Unidades (T1 / T2)',
        price: 27.99,
        regularPrice: 39.99,
      },
      {
        id: '4-unidades',
        label: '4 Unidades (Apartamento / 1 piso)',
        price: 34.99,
        regularPrice: 49.99,
        badge: 'Mais escolhido',
      },
      {
        id: '6-unidades',
        label: '6 Unidades (Casa completa)',
        price: 39.99,
        regularPrice: 59.99,
        badge: 'Casa completa',
      },
    ],
    editorialMoments: [
      {
        eyebrow: '01 · DEFESA INTELIGENTE',
        title: 'Ondas biónicas que repelem sem espalhar químicos no ar.',
        body: 'Em vez de sprays ou pastilhas com odores químicos, o BuzzOff™ emite frequências ultrassónicas entre 22 e 65 kHz que incomodam o sistema sensorial de insetos e pequenas pragas.',
        imageIndex: 3,
      },
      {
        eyebrow: '02 · SEGURANÇA FAMILIAR',
        title: 'Silencioso e seguro na presença de bebés, cães e gatos.',
        body: 'Inaudível para o ouvido humano e inofensivo para animais domésticos, pode funcionar 24 horas por dia nos quartos, sala ou cozinha.',
        imageIndex: 2,
      },
      {
        eyebrow: '03 · LIGUE E ESQUEÇA',
        title: 'Consumo inferior a 3 W sem filtros nem substituições.',
        body: 'Basta ligar uma unidade em cada divisão principal numa tomada desimpedida para manter proteção contínua ao longo de todo o ano.',
        imageIndex: 1,
      },
    ],
    stepsTitle: 'Três passos para proteger a casa todo o ano',
    steps: [
      'Ligue o BuzzOff™ numa tomada livre em cada divisão principal, evitando colocá-lo atrás de cortinas ou sofás.',
      'Mantenha o funcionamento contínuo 24 horas por dia com consumo elétrico inferior a 3 W.',
      'Entre a 1.ª e a 3.ª semana observa-se a estabilização completa do espaço sem manutenção.',
    ],
    specs: [
      { label: 'Tecnologia', value: 'Ondas ultrassónicas biónicas (22–65 kHz)' },
      { label: 'Área de cobertura', value: 'Até 120 m² por unidade (espaço aberto)' },
      { label: 'Consumo elétrico', value: 'Ultrabaixo (< 3 W)' },
      { label: 'Segurança', value: 'Inofensivo para pessoas, cães, gatos, aves e peixes' },
      { label: 'Ligação', value: 'Tomada europeia padrão · Zero recargas' },
    ],
    reviews: [
      {
        author: 'Nuno Baptista',
        city: 'Faro',
        rating: 5,
        date: 'Há 3 dias',
        comment: 'Tenho duas crianças pequenas e não queria inseticidas nos quartos. Coloquei um em cada divisão e notámos logo diferença.',
        verified: true,
      },
      {
        author: 'Mónica Duarte',
        city: 'Santarém',
        rating: 5,
        date: 'Há 1 semana',
        comment: 'Ótimo para moradia perto do campo. O cão e o gato nem notam e desapareceram as formigas da cozinha.',
        verified: true,
      },
      {
        author: 'Duarte Cardoso',
        city: 'Porto',
        rating: 5,
        date: 'Há 2 semanas',
        comment: 'Já poupei imenso em recargas líquidas. Liga-se à tomada e não faz barulho nenhum.',
        verified: true,
      },
    ],
    faqs: [
      {
        question: 'É seguro para cães, gatos e crianças?',
        answer: 'Sim. As ondas de 22–65 kHz afetam apenas o sistema sensorial das pragas domésticas, sendo inofensivas para pessoas, cães, gatos, aves e peixes.',
      },
      {
        question: 'Quantas unidades preciso para a minha casa?',
        answer: 'Cada unidade cobre até 120 m² em espaço aberto. Como as paredes atenuam o sinal, recomendamos 1 unidade por divisão principal.',
      },
      {
        question: 'Faz ruído durante a noite?',
        answer: 'Não. Opera acima da faixa de audição humana, garantindo silêncio absoluto.',
      },
    ],
  },
  {
    slug: 'aubry',
    title: 'Aubry — Sementes de Aubrieta «O Manto de Deus»',
    shortTitle: 'Aubry Sementes Roxas',
    subtitle: 'Sementes perenes tapizantes de cor roxa uniforme resistentes ao sol e solos rochosos.',
    categorySlug: 'sementes',
    categoryName: 'Sementes',
    price: 24.99,
    regularPrice: 34.99,
    rating: 4.9,
    reviewsCount: 540,
    images: [
      '/images/products/aubry/aubry-1.webp',
      '/images/products/aubry/aubry-2.webp',
      '/images/products/aubry/aubry-3.webp',
      '/images/products/aubry/aubry-4.webp',
      '/images/products/aubry/aubry-5.webp',
    ],
    bullets: [
      'Cor 100% roxa uniforme garantida sem misturas aleatórias.',
      'Ciclo perene: semeie uma vez e desfrute da floração ano após ano.',
      'Prospera em fendas de pedra, muros, taludes inclinados e floreiras altas.',
      'Cobertura densa que ajuda a travar naturalmente o crescimento de ervas daninhas.',
    ],
    packsTitle: 'Escolha a sua oferta',
    packs: [
      {
        id: '1000-sementes',
        label: '1.000 Sementes',
        price: 24.99,
        regularPrice: 34.99,
      },
      {
        id: '2000-sementes',
        label: '2.000 Sementes',
        price: 29.99,
        regularPrice: 49.99,
        badge: 'Mais escolhido',
      },
      {
        id: '3000-mais-1000',
        label: '3.000 + 1.000 Grátis (4.000)',
        price: 34.99,
        regularPrice: 64.99,
        badge: 'Melhor valor',
      },
    ],
    editorialMoments: [
      {
        eyebrow: '01 · PODER TAPIZANTE',
        title: 'Um tapete floral denso onde quase nada cresce.',
        body: 'A Aubrieta Aubry encontra nutrientes nas fendas estreitas entre pedras e muros. Ao sol pleno forma uma cascata floral compacta que embeleza e reduz as ervas infestantes.',
        imageIndex: 1,
      },
      {
        eyebrow: '02 · COR SEMPRE UNIFORME',
        title: 'Roxo profundo consistente sem surpresas de mistura.',
        body: 'Ao contrário de pacotes com cores misturadas que quebram a harmonia do jardim, esta seleção garante floração sempre em tom roxo intenso sobre folhagem verde.',
        imageIndex: 2,
      },
      {
        eyebrow: '03 · CICLO PERENE',
        title: 'Sementeira única para florir todas as primaveras.',
        body: 'Depois de estabelecida, regressa com mais força ano após ano. Basta uma poda ligeira após a floração para manter o formato compacto.',
        imageIndex: 4,
      },
    ],
    stepsTitle: 'Três passos para semear e ver florescer',
    steps: [
      'Distribua as sementes uniformemente sobre solo bem drenado (adicione um pouco de areia se for argiloso) sem as enterrar fundo.',
      'Pulverize água suavemente mantendo a terra húmida num local com pelo menos 6 horas de sol direto por dia.',
      'Após a floração primaveril, faça uma poda leve para manter a forma densa para a época seguinte.',
    ],
    specs: [
      { label: 'Espécie', value: 'Aubrieta («O Manto de Deus») — variedade tapizante' },
      { label: 'Ciclo de vida', value: 'Planta perene (floresce ano após ano)' },
      { label: 'Cor da floração', value: 'Roxo profundo uniforme' },
      { label: 'Exposição solar', value: 'Sol pleno (mínimo 6 horas diárias recomendadas)' },
      { label: 'Tipo de solo', value: 'Bem drenado; ideal para pedras, muros e taludes' },
    ],
    reviews: [
      {
        author: 'António Sousa',
        city: 'Viana do Castelo',
        rating: 5,
        date: 'Há 4 dias',
        comment: 'Espalhei nas fendas de um muro antigo na primavera e formou uma cascata roxa incrível. Já rebentou outra vez este ano.',
        verified: true,
      },
      {
        author: 'Mafalda Ribeiro',
        city: 'Évora',
        rating: 5,
        date: 'Há 1 semana',
        comment: 'Tinha um talude inclinado onde nada pegava. Misturei um pouco de areia na terra e agora está todo tapado de roxo.',
        verified: true,
      },
      {
        author: 'Filipe Rocha',
        city: 'Coimbra',
        rating: 5,
        date: 'Há 2 semanas',
        comment: 'Saíram todas no mesmo tom roxo profundo, exatamente como nas fotografias. Atrai imensas borboletas.',
        verified: true,
      },
    ],
    faqs: [
      {
        question: 'Crescem mesmo entre pedras e muros?',
        answer: 'Sim. As raízes da Aubrieta estão adaptadas para procurar humidade nas fendas entre pedras, sendo ideais para muros, rochas e taludes.',
      },
      {
        question: 'E se o meu solo for muito argiloso?',
        answer: 'Misture um pouco de areia ou gravilha fina na zona de sementeira para assegurar boa drenagem e evitar encharcamento.',
      },
      {
        question: 'As flores voltam todos os anos?',
        answer: 'Sim, trata-se de uma variedade perene que volta a florescer a cada primavera após uma única sementeira.',
      },
    ],
  },
  {
    slug: 'loom',
    title: 'Loom — Painel Luminoso Inteligente para Leitura',
    shortTitle: 'Loom Painel Leitura',
    subtitle: 'Acrílico ótico sem cintilação que ilumina apenas a página do livro com luz quente USB-C.',
    categorySlug: 'tecnologia',
    categoryName: 'Tecnologia',
    price: 32.99,
    regularPrice: 42.99,
    rating: 4.8,
    reviewsCount: 1352,
    images: [
      '/images/products/loom/loom-1.jpg',
      '/images/products/loom/loom-2.jpg',
      '/images/products/loom/loom-3.jpg',
      '/images/products/loom/loom-4.jpg',
      '/images/products/loom/loom-5.jpg',
    ],
    bullets: [
      'Direciona 100% da luz para a página do livro sem iluminar o quarto todo.',
      'Luz quente regulável livre de cintilação para reduzir o cansaço visual.',
      'Bateria de lítio recarregável por USB-C com ecrã digital da percentagem de carga.',
      'Acrílico ótico resistente a riscos com moldura protetora leve em ABS.',
    ],
    packsTitle: 'Escolha a sua oferta',
    packs: [
      {
        id: '1-unidade',
        label: '1 Unidade',
        price: 32.99,
        regularPrice: 42.99,
      },
      {
        id: '2-unidades',
        label: '2 Unidades · Pack casal',
        price: 42.99,
        regularPrice: 62.99,
        badge: 'Pack 2 unidades',
      },
    ],
    editorialMoments: [
      {
        eyebrow: '01 · LUZ DIRECIONADA',
        title: 'Leia na cama à noite sem incomodar quem dorme ao seu lado.',
        body: 'Ao contrário dos candeeiros de mesa ou molas de leitura que criam sombras duras, o acrílico ótico do Loom conduz a luz apenas sobre a página onde está pousado.',
        imageIndex: 4,
      },
      {
        eyebrow: '02 · PROTEÇÃO OCULAR',
        title: 'Tonalidade quente regulável e livre de cintilação.',
        body: 'Os LEDs de baixo consumo emitem luz quente uniforme (flicker-free) ajustável consoante o ambiente, evitando encandear antes de dormir.',
        imageIndex: 1,
      },
      {
        eyebrow: '03 · SEM FIOS USB-C',
        title: 'Visor digital de bateria para ler em casa ou em viagem.',
        body: 'Ultrafino para servir também de marcador de livro, carrega com cabo USB-C padrão e mostra a percentagem exata de bateria disponível.',
        imageIndex: 3,
      },
    ],
    stepsTitle: 'Três gestos simples sem molas nem cabos',
    steps: [
      'Ligue o botão frontal e regule a intensidade de brilho quente mais confortável.',
      'Pouse o painel transparente diretamente sobre a página aberta do livro.',
      'Levante suavemente o painel leve ao virar a folha e recarregue por USB-C quando necessário.',
    ],
    specs: [
      { label: 'Material do painel', value: 'Acrílico ótico transparente resistente a riscos' },
      { label: 'Estrutura', value: 'Moldura protetora leve em ABS' },
      { label: 'Iluminação', value: 'LED luz quente regulável sem cintilação' },
      { label: 'Alimentação', value: 'Bateria interna recarregável por cabo USB-C' },
      { label: 'Indicador', value: 'Visor digital LED com percentagem de bateria' },
    ],
    reviews: [
      {
        author: 'Gonçalo Pereira',
        city: 'Lisboa',
        rating: 5,
        date: 'Há 2 dias',
        comment: 'A minha mulher adormece cedo e eu adoro ler antes de dormir. Ilumina a página certinha sem mandar luz para o teto.',
        verified: true,
      },
      {
        author: 'Beatriz Almeida',
        city: 'Braga',
        rating: 5,
        date: 'Há 1 semana',
        comment: 'A regulação de brilho e o indicador de bateria fazem toda a diferença. Uso todas as noites.',
        verified: true,
      },
      {
        author: 'Miguel Sousa',
        city: 'Porto',
        rating: 5,
        date: 'Há 2 semanas',
        comment: 'Não pesa nada nas viagens de comboio e carrega com o mesmo cabo USB-C do telemóvel.',
        verified: true,
      },
    ],
    faqs: [
      {
        question: 'Incomoda quem dorme no mesmo quarto?',
        answer: 'Não. O painel em acrílico ótico direciona a iluminação diretamente para a página onde está pousado sem dispersar pelo quarto.',
      },
      {
        question: 'Funciona com pilhas ou bateria recarregável?',
        answer: 'Integra bateria de lítio recarregável por USB-C (cabo incluído) com ecrã digital que indica a percentagem de carga.',
      },
      {
        question: 'Serve para diferentes formatos de livros?',
        answer: 'Sim, cobre livros de bolso e romances padrão com conforto, deslizando facilmente em formatos maiores.',
      },
    ],
  },
  {
    slug: 'core',
    title: 'Core™ — Almofada de Descompressão Ortopédica',
    shortTitle: 'Core™ Almofada Ortopédica',
    subtitle: 'Espuma viscoelástica AeroTech com recorte para cóccix, alinhamento pélvico e capa 3D lavável.',
    categorySlug: 'cuidados-pessoais',
    categoryName: 'Cuidados Pessoais',
    price: 39.99,
    regularPrice: 59.99,
    rating: 4.8,
    reviewsCount: 1243,
    images: [
      '/images/products/core/core-1.jpg',
      '/images/products/core/core-2.jpg',
      '/images/products/core/core-3.jpg',
      '/images/products/core/core-4.jpg',
      '/images/products/core/core-5.jpg',
    ],
    bullets: [
      'Recorte traseiro ergonómico em U que liberta a pressão sobre o cóccix e nervo ciático.',
      'Espuma viscoelástica AeroTech de alta densidade que recupera sempre a forma.',
      'Base antiderrapante universal para cadeiras de escritório, casa ou banco automóvel.',
      'Capa exterior em malha 3D respirável com fecho, lavável na máquina a 30 °C.',
    ],
    packsTitle: 'Escolha a sua oferta',
    packs: [
      {
        id: '1-unidade',
        label: '1 Unidade',
        price: 39.99,
        regularPrice: 59.99,
      },
      {
        id: '2-unidades',
        label: '2 Unidades · Casa + Escritório',
        price: 54.99,
        regularPrice: 84.99,
        badge: 'Casa + Escritório',
      },
    ],
    editorialMoments: [
      {
        eyebrow: '01 · ALÍVIO DA PRESSÃO',
        title: 'Descompressão ativa para cóccix, zona lombar e ciática.',
        body: 'As cadeiras rígidas concentram o peso na base da coluna. O recorte em U da Core™ cria uma zona livre sob o cóccix enquanto distribui a carga pelas coxas.',
        imageIndex: 1,
      },
      {
        eyebrow: '02 · POSTURA NATURAL',
        title: 'Favorece o alinhamento pélvico em teletrabalho ou condução.',
        body: 'A inclinação subtil da espuma AeroTech posiciona a pélvis de forma neutra para trabalhar horas seguidas sem curvar as costas para a frente.',
        imageIndex: 2,
      },
      {
        eyebrow: '03 · MALHA 3D LAVÁVEL',
        title: 'Ventilação contínua sem aquecer ao longo do dia.',
        body: 'A capa respirável em malha 3D evita acumulação de calor e abre-se com fecho para lavar facilmente na máquina a 30 °C.',
        imageIndex: 3,
      },
    ],
    stepsTitle: 'Três passos para sentir alívio ao sentar-se',
    steps: [
      'Pouse a Core™ sobre o assento com a base antiderrapante para baixo e o recorte em U voltado para trás.',
      'Sente-se encostando as costas de modo a alinhar o cóccix sobre a abertura de descompressão.',
      'Quando precisar de higienizar, retire apenas a capa exterior com fecho e lave até 30 °C.',
    ],
    specs: [
      { label: 'Núcleo interior', value: 'Espuma viscoelástica AeroTech de alta densidade' },
      { label: 'Capa exterior', value: 'Malha 3D respirável com fecho (lavável a 30 °C)' },
      { label: 'Base', value: 'Superfície antiderrapante de elevada estabilidade' },
      { label: 'Desenho ergonómico', value: 'Recorte traseiro em U para descompressão do cóccix' },
      { label: 'Cuidado do núcleo', value: 'Não molhar nem lavar o núcleo de espuma viscoelástica' },
    ],
    reviews: [
      {
        author: 'Pedro Vieira',
        city: 'Lisboa',
        rating: 5,
        date: 'Há 3 dias',
        comment: 'Trabalho 8 horas por dia ao computador e acabava com dores no cóccix. Comprei duas: uma para a secretária e outra para o carro.',
        verified: true,
      },
      {
        author: 'Sofia Azevedo',
        city: 'Porto',
        rating: 5,
        date: 'Há 1 semana',
        comment: 'Já tinha comprado almofadas baratas que abatiam numa semana. Esta espuma é firme, confortável e não aquece.',
        verified: true,
      },
      {
        author: 'Carlos Mendes',
        city: 'Setúbal',
        rating: 5,
        date: 'Há 2 semanas',
        comment: 'Faço muitos quilómetros por semana e a base antiderrapante mantém a almofada firme no banco do carro.',
        verified: true,
      },
    ],
    faqs: [
      {
        question: 'A almofada abate ou perde firmeza com o uso?',
        answer: 'Não. O núcleo em espuma viscoelástica AeroTech de alta densidade regressa à forma original após cada utilização.',
      },
      {
        question: 'Posso lavar toda a almofada na máquina?',
        answer: 'Apenas a capa exterior em malha 3D é lavável na máquina até 30 °C. O núcleo de espuma viscoelástica nunca deve ser molhado.',
      },
      {
        question: 'Adapta-se a bancos de automóvel e cadeiras de escritório?',
        answer: 'Sim, tem dimensões universais e base antiderrapante compatível com praticamente qualquer assento.',
      },
    ],
  },
  {
    slug: 'barkstop',
    title: 'BarkStop — Dispositivo Tranquilizador Antilatidos',
    shortTitle: 'BarkStop Antilatidos',
    subtitle: 'Treino portátil com ondas ultrassónicas 100% inofensivas, 90 g, lanterna LED e bateria USB.',
    categorySlug: 'para-o-seu-animal',
    categoryName: 'Para o seu animal',
    price: 34.99,
    regularPrice: 54.99,
    rating: 4.8,
    reviewsCount: 1184,
    images: [
      '/images/products/barkstop/barkstop-1.webp',
      '/images/products/barkstop/barkstop-2.jpg',
      '/images/products/barkstop/barkstop-3.jpg',
      '/images/products/barkstop/barkstop-4.jpg',
      '/images/products/barkstop/barkstop-5.jpg',
    ],
    bullets: [
      'Ondas ultrassónicas 100% inofensivas que captam a atenção do cão sem dor.',
      'Alternativa gentil sem coleiras de aperto nem choques elétricos.',
      'Peso ultraleve de 90 g com lanterna LED integrada para passeios noturnos.',
      'Carregamento via cabo USB em 2 horas para até 12 dias de autonomia.',
    ],
    packsTitle: 'Escolha a sua oferta',
    packs: [
      {
        id: '1-unidade',
        label: '1 Unidade',
        price: 34.99,
        regularPrice: 54.99,
      },
      {
        id: '2-unidades',
        label: '2 Unidades · Casa + Passeio',
        price: 44.99,
        regularPrice: 74.99,
        badge: 'Pack 2 unidades',
      },
    ],
    editorialMoments: [
      {
        eyebrow: '01 · TREINO SEM CASTIGOS',
        title: 'Interrompe o latido compulsivo sem coleiras nem sustos.',
        body: 'Ao contrário de coleiras desconfortáveis, o BarkStop atua à distância com um único botão, emitindo um sinal ultrassónico audível apenas pelo cão para redirecionar a atenção de forma ética.',
        imageIndex: 2,
      },
      {
        eyebrow: '02 · PORTÁTIL DE 90 G',
        title: 'Cabe no bolso para passeios mais tranquilos à trela.',
        body: 'Com apenas 90 gramas e formato ergonómico, inclui lanterna LED e luz intermitente para maior segurança nos passeios ao fim da tarde.',
        imageIndex: 1,
      },
      {
        eyebrow: '03 · BATERIA DURADOURA',
        title: 'Carregamento rápido USB para até 12 dias de utilização.',
        body: 'Esqueça pilhas descartáveis: uma carga de 2 horas via USB garante até 12 dias de autonomia com indicador LED de estado.',
        imageIndex: 3,
      },
    ],
    stepsTitle: 'Três passos para educar com consistência',
    steps: [
      'Carregue totalmente via cabo USB (cerca de 2 horas) antes da primeira utilização.',
      'Quando o cão começar a ladrar em excesso, aponte na sua direção e prima o botão durante 1–2 segundos com o comando verbal de calma.',
      'Recompense com reforço positivo assim que o cão fizer silêncio para consolidar o comportamento.',
    ],
    specs: [
      { label: 'Peso', value: '90 g (formato portátil de bolso)' },
      { label: 'Tecnologia', value: 'Ondas ultrassónicas inofensivas para cães' },
      { label: 'Tempo de carga', value: 'Aproximadamente 2 horas via USB' },
      { label: 'Autonomia', value: 'Até 12 dias de utilização por carregamento' },
      { label: 'Extras', value: 'Lanterna LED e modo de luz intermitente' },
    ],
    reviews: [
      {
        author: 'Joana Almeida',
        city: 'Lisboa',
        rating: 5,
        date: 'Há 3 dias',
        comment: 'O meu cão ladrava a qualquer barulho nas escadas do prédio. Bastou usar nos primeiros dias para ele parar e vir ter comigo.',
        verified: true,
      },
      {
        author: 'Diogo Ferreira',
        city: 'Porto',
        rating: 5,
        date: 'Há 1 semana',
        comment: 'Nunca quis usar coleiras de choque. Este aparelho é super leve, cabe no bolso do casaco e a lanterna dá muito jeito à noite.',
        verified: true,
      },
      {
        author: 'Mariana Castro',
        city: 'Braga',
        rating: 5,
        date: 'Há 2 semanas',
        comment: 'Carrega rápido por USB e fico descansada por saber que não magoa o ouvido do meu cão.',
        verified: true,
      },
    ],
    faqs: [
      {
        question: 'O ultrassom causa dor ou prejudica a audição do cão?',
        answer: 'Não. O sinal ultrassónico apenas capta a atenção do animal para interromper o latido compulsivo, sem causar dor nem lesões.',
      },
      {
        question: 'Como se carrega e quanto tempo dura a bateria?',
        answer: 'Carrega-se através do cabo USB incluído em cerca de 2 horas, oferecendo até 12 dias de autonomia.',
      },
      {
        question: 'Posso levar nos passeios na rua?',
        answer: 'Sim, pesa apenas 90 g, cabe no bolso e inclui lanterna LED para caminhadas noturnas.',
      },
    ],
  },
  {
    slug: 'cutterpro',
    title: 'CutterPro — Cortador de Precisão para Berbequim',
    shortTitle: 'CutterPro Cortador Metal',
    subtitle: 'Dupla roda de corte em aço temperado compatível com berbequins elétricos comuns.',
    categorySlug: 'casa-e-limpeza',
    categoryName: 'Casa e Limpeza',
    price: 34.99,
    regularPrice: 54.99,
    rating: 4.8,
    reviewsCount: 1267,
    images: [
      '/images/products/cutterpro/cutterpro-1.webp',
      '/images/products/cutterpro/cutterpro-2.png',
      '/images/products/cutterpro/cutterpro-3.webp',
      '/images/products/cutterpro/cutterpro-4.png',
      '/images/products/cutterpro/cutterpro-5.png',
    ],
    bullets: [
      'Sistema de dupla roda de corte em aço temperado e corpo metálico robusto.',
      'Corta ferro, aço galvanizado, aço, cobre, alumínio e cartão sem deformar.',
      'Executa cortes retos e curvas controladas aproveitando o seu berbequim elétrico.',
      'Inclui acessórios de fixação, adaptação e chaves de ajuste.',
    ],
    packsTitle: 'Escolha a sua oferta',
    packs: [
      {
        id: '1-unidade',
        label: '1 Unidade · Kit completo',
        price: 34.99,
        regularPrice: 54.99,
      },
      {
        id: '2-unidades',
        label: '2 Unidades · Oficina',
        price: 44.99,
        regularPrice: 74.99,
        badge: 'Mais vantajoso',
      },
    ],
    editorialMoments: [
      {
        eyebrow: '01 · CORTES LIMPOS',
        title: 'Esqueça o cansaço nas mãos com tesouras manuais de chapa.',
        body: 'Cortar chapa com tesoura manual deforma o metal e cansa o pulso. O CutterPro usa a força rotativa do berbequim que já tem em casa para avançar com fluidez.',
        imageIndex: 1,
      },
      {
        eyebrow: '02 · CONSTRUÇÃO EM AÇO',
        title: 'Rodas temperadas para ferro, alumínio, cobre e chapa galvanizada.',
        body: 'Desenvolvido para trabalhar metais finos e cartão dentro das espessuras recomendadas, oferecendo duas opções de fixação firme durante o corte.',
        imageIndex: 2,
      },
      {
        eyebrow: '03 · KIT COMPLETO',
        title: 'Inclui todos os componentes de adaptação e chaves de ajuste.',
        body: 'Na caixa recebe o cabeçal cortador, a barra e mola de ancoragem auxiliar, os parafusos adaptadores e as chaves para montar em poucos minutos.',
        imageIndex: 4,
      },
    ],
    stepsTitle: 'Três passos seguros de montagem e corte',
    steps: [
      'Com o berbequim desligado ou sem bateria, encaixe o eixo hexagonal no mandril e prenda o acessório de fixação.',
      'Imobilize firmemente a chapa com grampos e confirme que a espessura respeita o limite indicado no manual.',
      'Faça um corte de teste e avance de forma controlada deixando as rodas duplas guiarem a linha reta ou curva.',
    ],
    specs: [
      { label: 'Mecanismo', value: 'Sistema de dupla roda de corte em aço temperado' },
      { label: 'Compatibilidade', value: 'Maioria dos berbequins elétricos standard' },
      { label: 'Materiais cortáveis', value: 'Ferro, aço galvanizado, aço, cobre, alumínio e cartão' },
      { label: 'Fixação', value: 'Duas opções de ancoragem incluídas' },
      { label: 'Tipos de corte', value: 'Cortes retos e curvos controlados' },
    ],
    reviews: [
      {
        author: 'António Cardoso',
        city: 'Braga',
        rating: 5,
        date: 'Há 3 dias',
        comment: 'Precisava de ajustar umas chapas para um telheiro e com tesoura era impossível. No meu berbequim cortou direito e sem esforço.',
        verified: true,
      },
      {
        author: 'Vítor Neves',
        city: 'Leiria',
        rating: 5,
        date: 'Há 1 semana',
        comment: 'Fica bem preso ao corpo do berbequim com a mola de fixação. Excelente para alumínio e caleiras.',
        verified: true,
      },
      {
        author: 'Carlos Teixeira',
        city: 'Setúbal',
        rating: 5,
        date: 'Há 2 semanas',
        comment: 'Chegou com as chaves e adaptadores todos. Montei em dois minutos e fiz curvas limpas em chapa fina.',
        verified: true,
      },
    ],
    faqs: [
      {
        question: 'Funciona com o meu berbequim elétrico normal?',
        answer: 'Sim, é compatível com a grande maioria dos berbequins elétricos com mandril convencional.',
      },
      {
        question: 'Que materiais consegue cortar?',
        answer: 'Corta ferro, aço galvanizado, aço, cobre, alumínio e cartão dentro das espessuras especificadas no manual.',
      },
      {
        question: 'O que vem incluído no kit?',
        answer: 'Inclui o cabeçal cortador de dupla roda, barra/mola de fixação ao berbequim, parafusos adaptadores e chaves de ajuste.',
      },
    ],
  },
  {
    slug: 'drayvortex',
    title: 'DrayVortex — Escova Elétrica Desincrustante Sem Fios',
    shortTitle: 'DrayVortex Escova Elétrica',
    subtitle: 'Motor rotativo de alto binário sem fios com cabeças intercambiáveis em nylon e 90 min de bateria.',
    categorySlug: 'casa-e-limpeza',
    categoryName: 'Casa e Limpeza',
    price: 49.99,
    regularPrice: 79.99,
    rating: 4.8,
    reviewsCount: 1380,
    images: [
      '/images/products/drayvortex/drayvortex-1.webp',
      '/images/products/drayvortex/drayvortex-2.webp',
      '/images/products/drayvortex/drayvortex-3.webp',
      '/images/products/drayvortex/drayvortex-4.jpg',
      '/images/products/drayvortex/drayvortex-5.webp',
    ],
    bullets: [
      'Motor rotativo de alto binário que remove calcário e gordura sem esforço manual.',
      'Bateria recarregável via USB com até 90 minutos de autonomia contínua.',
      'Cabeças intercambiáveis com cerdas em nylon que não riscam vidro, cerâmica nem inox.',
      'Pega ergonómica antiderrapante 100% sem fios para casa de banho e cozinha.',
    ],
    packsTitle: 'Escolha a sua oferta',
    packs: [
      {
        id: '1-unidade',
        label: '1 Unidade',
        price: 49.99,
        regularPrice: 79.99,
      },
      {
        id: '2-unidades',
        label: '2 Unidades · Cozinha + WC',
        price: 69.99,
        regularPrice: 109.98,
        badge: 'Melhor valor',
      },
    ],
    editorialMoments: [
      {
        eyebrow: '01 · ALTO BINÁRIO',
        title: 'Deixe o motor rotativo trabalhar enquanto apenas guia a escova.',
        body: 'Esfregar manualmente azulejos, banheiras ou panelas cansa os pulsos. O motor da DrayVortex mantém rotação constante mesmo sob pressão ligeira.',
        imageIndex: 1,
      },
      {
        eyebrow: '02 · PROTEÇÃO DAS SUPERFÍCIES',
        title: 'Implacável com a sujidade, delicada com os acabamentos.',
        body: 'As cabeças intercambiáveis usam cerdas em nylon de alta densidade concebidas para desincrustar sem riscar vidro, louça sanitária, torneiras cromadas ou bancadas.',
        imageIndex: 3,
      },
      {
        eyebrow: '03 · LIBERDADE SEM FIOS',
        title: 'Até 90 minutos de limpeza contínua com carga rápida USB.',
        body: 'Sem cabos junto à água nem tomadas perto do poliban, oferece autonomia alargada e porta de carregamento protegida no cabo.',
        imageIndex: 4,
      },
    ],
    stepsTitle: 'Três passos simples para uma limpeza sem esforço',
    steps: [
      'Encaixe a cabeça adequada (plana, cónica ou esponja) e aplique o seu detergente habitual.',
      'Ligue o motor e deslize suavemente sobre o calcário ou gordura sem pressionar demasiado.',
      'Retire a cabeça usada para lavar em água quente corrente e limpe o cabo com um pano húmido.',
    ],
    specs: [
      { label: 'Tipo', value: 'Escova de limpeza elétrica motorizada sem fios' },
      { label: 'Motor', value: 'Alto binário com rotação constante' },
      { label: 'Autonomia', value: 'Até 90 minutos de utilização contínua' },
      { label: 'Carregamento', value: 'Bateria interna recarregável por cabo USB' },
      { label: 'Cabeças', value: 'Sistema intercambiável com cerdas em nylon' },
    ],
    reviews: [
      {
        author: 'Susana Pires',
        city: 'Porto',
        rating: 5,
        date: 'Há 2 dias',
        comment: 'Tenho tendinite no pulso e esfregar a casa de banho era um castigo. Com a DrayVortex faço tudo em metade do tempo sem dor.',
        verified: true,
      },
      {
        author: 'Ricardo Almeida',
        city: 'Lisboa',
        rating: 5,
        date: 'Há 1 semana',
        comment: 'Ótima até nas jantes do carro e fogão. Tem força para tirar gordura seca sem riscar.',
        verified: true,
      },
      {
        author: 'Carla Mendes',
        city: 'Coimbra',
        rating: 5,
        date: 'Há 2 semanas',
        comment: 'Uso uma na cozinha para tachos e lava-louça e outra na casa de banho. Cabeças muito fáceis de lavar.',
        verified: true,
      },
    ],
    faqs: [
      {
        question: 'Quanto tempo dura a bateria por carga?',
        answer: 'A bateria interna oferece até 90 minutos de autonomia contínua com um único carregamento via USB.',
      },
      {
        question: 'As cerdas riscam vidro, azulejos ou inox?',
        answer: 'Não. As cabeças utilizam cerdas em nylon de alta densidade concebidas para remover sujidade sem riscar acabamentos.',
      },
      {
        question: 'Como limpar após utilizar?',
        answer: 'Desencaixe a cabeça utilizada para passar por água quente com detergente da loiça e limpe o corpo da escova com um pano húmido.',
      },
    ],
  },
];

export const CURATORIAL_STORIES: CuratorialStory[] = [
  {
    id: 'ar-livre-brasa',
    indexLabel: '01',
    eyebrow: '01 · AR LIVRE & CONVÍVIO',
    title: 'Grelhador portátil a carvão para terraço, jardim ou campismo.',
    summary:
      'Construída em aço com revestimento cerâmico, grelha em inox alimentar e pegas em madeira maciça, a Brasa leva o sabor autêntico do carvão exclusivamente para o exterior.',
    productSlug: 'brasa',
    productName: 'Brasa',
    price: 39.99,
    image: '/images/products/brasa/brasa-2.jpg',
    caption: 'Brasa · Uso exclusivo ao ar livre · Grelha inox alimentar',
  },
  {
    id: 'conforto-amparo',
    indexLabel: '02',
    eyebrow: '02 · CONFORTO ORTOPÉDICO',
    title: 'Camurça macia e fecho em velcro para caminhar sem pressão.',
    summary:
      'Os ténis Amparo™ unem biqueira larga, palmilha ortopédica estabilizadora e cunha anatómica para aliviar o impacto plantar em jornadas longas de pé.',
    productSlug: 'amparo',
    productName: 'Amparo™',
    price: 36.99,
    image: '/images/products/amparo/amparo-2.webp',
    caption: 'Amparo™ · Preto, Cinzento e Castanho · Tamanhos 36–41',
  },
  {
    id: 'manutencao-byemold',
    indexLabel: '03',
    eyebrow: '03 · HIGIENIZAÇÃO DE JUNTAS',
    title: 'Textura em gel que adere ao silicone sem escorrer nem salpicar.',
    summary:
      'O Gel ByeMold de 100 ml mantém o princípio ativo em contacto direto com juntas verticais, borrachas e azulejos até enxaguar com água.',
    productSlug: 'byemold',
    productName: 'Gel ByeMold',
    price: 29.99,
    image: '/images/products/byemold/byemold-2.webp',
    caption: 'Gel ByeMold 100 ml · Bico de precisão · Alta aderência',
  },
];

export const HOME_REVIEWS: ProductReview[] = [
  {
    author: 'Rita Carvalho',
    city: 'Lisboa',
    rating: 5,
    date: 'Compra verificada · Gel ByeMold',
    comment: 'Chegou em menos de 48 horas e paguei na entrega. O formato em gel faz toda a diferença nas juntas verticais do duche.',
    verified: true,
  },
  {
    author: 'Maria João Ferreira',
    city: 'Porto',
    rating: 5,
    date: 'Compra verificada · Amparo™',
    comment: 'Super leves, biqueira larga e muito fáceis de ajustar com o velcro. Excelente apoio ao cliente em Portugal.',
    verified: true,
  },
  {
    author: 'Tiago Magalhães',
    city: 'Faro',
    rating: 5,
    date: 'Compra verificada · Brasa',
    comment: 'Compacta, grelha em inox muito resistente e ótima para usar no terraço aberto ao fim de semana.',
    verified: true,
  },
];

export const HOME_FAQS: ProductFaq[] = [
  {
    question: 'Quais são os métodos de pagamento disponíveis em Portugal?',
    answer:
      'Disponibilizamos Pagamento na entrega (contra reembolso ao estafeta), MB WAY e Multibanco / Cartão bancário, sempre sem custos ocultos.',
  },
  {
    question: 'Quanto tempo demora a entrega da minha encomenda?',
    answer:
      'O envio gratuito chega em 48 a 72 horas úteis em Portugal Continental. Caso prefira maior rapidez, pode optar pelo Envio Expresso em 24 a 48 horas úteis por apenas 1,99 €.',
  },
  {
    question: 'Os produtos têm garantia legal em Portugal?',
    answer:
      'Sim. Todos os artigos comercializados pela Kalenza beneficiam da garantia legal de conformidade prevista no Decreto-Lei n.º 84/2021, além de 14 dias para devoluções.',
  },
  {
    question: 'Como posso contactar o Apoio ao Cliente?',
    answer:
      'Pode escrever para info@kalenza-pt.com ou utilizar o formulário direto na página de Apoio ao Cliente. Respondemos em menos de 24 horas úteis.',
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return PRODUCTS.filter((p) => p.categorySlug === categorySlug);
}

export function getDiscountPercent(price: number, regularPrice: number): number {
  if (regularPrice <= price) return 0;
  return Math.round(((regularPrice - price) / regularPrice) * 100);
}
