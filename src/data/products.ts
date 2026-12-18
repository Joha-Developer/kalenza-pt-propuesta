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
    slug: 'cozinha',
    name: 'Cozinha',
    description: 'Preparação rápida e funcional sem cabos nem complicações na bancada.',
    featuredProductSlug: 'blenderpro',
    image: '/images/products/blenderpro/blenderpro-1.jpg',
  },
  {
    slug: 'limpeza',
    name: 'Limpeza',
    description: 'Manutenção eficaz para eletrodomésticos durarem mais e funcionarem melhor.',
    featuredProductSlug: 'cleantabs',
    image: '/images/products/cleantabs/cleantabs-1.webp',
  },
  {
    slug: 'calcado-ortopedico',
    name: 'Calçado Ortopédico',
    description: 'Amortecimento anatómico e leveza estrutural para longas caminhadas diárias.',
    featuredProductSlug: 'aerostep',
    image: '/images/products/aerostep/aerostep-1.webp',
  },
  {
    slug: 'cuidados-posturais',
    name: 'Cuidados Posturais',
    description: 'Proteção térmica e ergonomia pensadas para conforto prolongado no exterior.',
    featuredProductSlug: 'aurena',
    image: '/images/products/aurena/aurena-1.jpg',
  },
  {
    slug: 'maquilhagem',
    name: 'Maquilhagem',
    description: 'Precisão de salão em formato ergonómico para resultados limpos em casa.',
    featuredProductSlug: 'beautynails',
    image: '/images/products/beautynails/beautynails-1.jpg',
  },
  {
    slug: 'jardinagem',
    name: 'Jardinagem',
    description: 'Materiais reforçados e impermeáveis para proteger equipamentos todo o ano.',
    featuredProductSlug: 'bluecover',
    image: '/images/products/bluecover/bluecover-1.webp',
  },
  {
    slug: 'bricolage',
    name: 'Bricolage',
    description: 'Acessórios de corte limpo que multiplicam a precisão das suas ferramentas.',
    featuredProductSlug: 'cutterpro',
    image: '/images/products/cutterpro/cutterpro-1.webp',
  },
  {
    slug: 'para-o-seu-veiculo',
    name: 'Para o seu veículo',
    description: 'Monitorização mecânica imediata para conduzir com maior segurança.',
    featuredProductSlug: 'airtire',
    image: '/images/products/airtire/airtire-1.webp',
  },
  {
    slug: 'tecnologia',
    name: 'Tecnologia',
    description: 'Ligação direta 4K e carregamento simultâneo sem adaptadores nem atrasos.',
    featuredProductSlug: 'adaptatv',
    image: '/images/products/adaptatv/adaptatv-1.jpg',
  },
];

export const PRODUCTS: Product[] = [
  {
    slug: 'blenderpro',
    title: 'BlenderPro: Liquidificador Portátil Sem Fios',
    shortTitle: 'BlenderPro',
    subtitle: 'Liquidificador portátil sem fios com carregamento USB e copo de 450 ml.',
    categorySlug: 'cozinha',
    categoryName: 'Cozinha',
    price: 39.95,
    regularPrice: 59.95,
    rating: 4.9,
    reviewsCount: 1228,
    images: [
      '/images/products/blenderpro/blenderpro-1.jpg',
      '/images/products/blenderpro/blenderpro-2.jpg',
      '/images/products/blenderpro/blenderpro-3.jpg',
      '/images/products/blenderpro/blenderpro-4.jpg',
      '/images/products/blenderpro/blenderpro-5.jpg',
    ],
    bullets: [
      'Liquidificador elétrico sem fios com carregamento rápido por USB.',
      'Copo de 450 ml: a dose individual ideal para batidos e sumos frescos.',
      'Prepare bebidas em casa, no escritório ou após o treino sem tomadas por perto.',
      'Materiais de alta resistência livres de BPA e químicos nocivos.',
    ],
    packsTitle: 'Escolha o seu pack',
    packs: [
      {
        id: '1-liquidificador',
        label: '1 Liquidificador',
        price: 39.95,
        regularPrice: 59.95,
      },
      {
        id: '2-liquidificadores',
        label: '2 Liquidificadores',
        price: 59.95,
        regularPrice: 89.95,
        badge: 'Mais escolhido',
      },
    ],
    editorialMoments: [
      {
        eyebrow: '01 · AUTONOMIA DIÁRIA',
        title: 'Potência de bancada em formato portátil.',
        body: 'Concebido para triturar fruta fresca, gelo pequeno e sementes em segundos, sem fios a ocupar a cozinha nem necessidade de ligar à corrente antes de sair.',
        imageIndex: 1,
      },
      {
        eyebrow: '02 · MATERIAIS SEGUROS',
        title: 'Limpeza em trinta segundos após cada utilização.',
        body: 'Basta adicionar água morna e uma gota de detergente, premir o botão e enxaguar. O copo sem BPA mantém a transparência e não retém odores.',
        imageIndex: 2,
      },
      {
        eyebrow: '03 · ROTINA SEM PARAGENS',
        title: 'Carregamento USB universal para qualquer deslocação.',
        body: 'Recarregue a bateria através do computador, carregador de telemóvel ou bateria externa e leve o BlenderPro consigo para qualquer lugar.',
        imageIndex: 3,
      },
    ],
    stepsTitle: 'Como preparar o seu batido',
    steps: [
      'Corte a fruta em pequenos pedaços e coloque-a no copo de 450 ml.',
      'Adicione água, leite ou bebida vegetal até à marca recomendada.',
      'Enrosque a tampa até alinhar o sensor magnético de segurança.',
      'Prima duas vezes o botão inferior e agite suavemente durante 30 segundos.',
    ],
    specs: [
      { label: 'Capacidade útil', value: '450 ml' },
      { label: 'Alimentação', value: 'Bateria recarregável via USB' },
      { label: 'Lâminas', value: 'Aço inoxidável de 6 pontas' },
      { label: 'Material do copo', value: 'Polímero alimentar sem BPA' },
      { label: 'Segurança', value: 'Bloqueio magnético na tampa' },
    ],
    reviews: [
      {
        author: 'Mariana Ferreira',
        city: 'Lisboa',
        rating: 5,
        date: 'Há 4 dias',
        comment: 'Levo-o todos os dias para o escritório. Faz batidos homogéneos rapidamente e lava-se num instante.',
        verified: true,
      },
      {
        author: 'Tiago Almeida',
        city: 'Porto',
        rating: 5,
        date: 'Há 1 semana',
        comment: 'Comprei o pack de dois para mim e para a minha mulher. Ótima potência e entrega em 48 horas.',
        verified: true,
      },
      {
        author: 'Helena Sousa',
        city: 'Coimbra',
        rating: 5,
        date: 'Há 2 semanas',
        comment: 'Muito prático para quem tem pouco tempo de manhã. Não derrama na mala.',
        verified: true,
      },
    ],
    faqs: [
      {
        question: 'Consegue triturar gelo ou fruta congelada?',
        answer: 'Sim, desde que utilize cubos de gelo pequenos ou fruta congelada cortada e acompanhada de líquido suficiente para facilitar o movimento das lâminas.',
      },
      {
        question: 'Quantas utilizações oferece cada carga completa?',
        answer: 'Com uma carga completa por USB, o BlenderPro permite realizar entre 10 a 15 batidos de 30 segundos.',
      },
      {
        question: 'Posso pagar apenas quando receber a encomenda?',
        answer: 'Sim. Pode selecionar Pagamento na entrega ao finalizar a encomenda ou optar por MB WAY e Multibanco.',
      },
    ],
  },
  {
    slug: 'cleantabs',
    title: 'CleanTabs: Pastilhas Desincrustantes para Máquina de Lavar Roupa',
    shortTitle: 'CleanTabs',
    subtitle: 'Limpeza profunda do tambor e tubagens contra calcário, resíduos e maus odores.',
    categorySlug: 'limpeza',
    categoryName: 'Limpeza',
    price: 27.99,
    regularPrice: 37.99,
    rating: 4.9,
    reviewsCount: 1178,
    images: [
      '/images/products/cleantabs/cleantabs-1.webp',
      '/images/products/cleantabs/cleantabs-2.jpg',
      '/images/products/cleantabs/cleantabs-3.jpg',
      '/images/products/cleantabs/cleantabs-4.jpg',
      '/images/products/cleantabs/cleantabs-5.jpg',
    ],
    bullets: [
      'Ajuda a eliminar resíduos ocultos e calcário que se acumulam lavagem após lavagem.',
      'Promove um funcionamento mais eficiente através de uma manutenção regular.',
      'Protege a sua roupa, ajudando a evitar manchas cinzentas e odores a humidade.',
      'Concebidas para higienizar o interior sem desmontar peças nem usar produtos abrasivos.',
    ],
    packsTitle: 'Escolha o número de pastilhas',
    packs: [
      {
        id: '20-pastilhas',
        label: '20 Pastilhas',
        price: 27.99,
        regularPrice: 37.99,
      },
      {
        id: '40-pastilhas',
        label: '40 Pastilhas',
        price: 33.99,
        regularPrice: 52.99,
        badge: 'Poupança recomendada',
      },
      {
        id: '80-pastilhas',
        label: '80 Pastilhas',
        price: 39.99,
        regularPrice: 69.99,
        badge: 'Melhor valor',
      },
    ],
    editorialMoments: [
      {
        eyebrow: '01 · HIGIENIZAÇÃO INTERNA',
        title: 'Onde o detergente comum nunca chega.',
        body: 'Mesmo quando o tambor parece limpo, a resistência, as borrachas e as tubagens acumulam sabão solidificado e calcário. As CleanTabs atuam por efervescência nas zonas internas.',
        imageIndex: 1,
      },
      {
        eyebrow: '02 · ROUPA SEM ODORES',
        title: 'Frescura real em cada ciclo de lavagem.',
        body: 'Ao remover a película orgânica que origina o cheiro a mofo, a roupa volta a sair do tambor com aroma neutro e limpo.',
        imageIndex: 2,
      },
      {
        eyebrow: '03 · EFICIÊNCIA ENERGÉTICA',
        title: 'Menos esforço mecânico, maior longevidade.',
        body: 'Uma resistência livre de incrustações aquece a água com menor consumo elétrico e prolonga a vida útil da máquina.',
        imageIndex: 3,
      },
    ],
    stepsTitle: 'Modo de aplicação mensal',
    steps: [
      'Certifique-se de que o tambor da máquina está completamente vazio.',
      'Coloque 1 pastilha CleanTabs diretamente no interior do tambor (ou 2 na primeira limpeza profunda).',
      'Selecione um programa normal ou de limpeza a 60 °C sem pré-lavagem.',
      'No final do ciclo, passe um pano seco na borracha da porta.',
    ],
    specs: [
      { label: 'Tipo de produto', value: 'Pastilhas desincrustantes e desodorizantes concentradas' },
      { label: 'Compatibilidade', value: 'Todas as máquinas de carga frontal e superior' },
      { label: 'Frequência recomendada', value: '1 pastilha por mês (uso doméstico padrão)' },
      { label: 'Temperatura ideal', value: '40 °C a 60 °C' },
      { label: 'Fórmula', value: 'Efervescente sem fosfatos agressivos' },
    ],
    reviews: [
      {
        author: 'Carla Mendes',
        city: 'Braga',
        rating: 5,
        date: 'Há 3 dias',
        comment: 'A minha máquina tinha um cheiro persistente mesmo após limpar o filtro. Com duas pastilhas ficou impecável.',
        verified: true,
      },
      {
        author: 'José Antunes',
        city: 'Setúbal',
        rating: 5,
        date: 'Há 9 dias',
        comment: 'A água na nossa zona tem muito calcário. O pack de 80 pastilhas dá para vários anos.',
        verified: true,
      },
      {
        author: 'Rita Nogueira',
        city: 'Aveiro',
        rating: 5,
        date: 'Há 2 semanas',
        comment: 'Muito simples de utilizar e resultados visíveis na primeira lavagem.',
        verified: true,
      },
    ],
    faqs: [
      {
        question: 'Posso colocar roupa durante o ciclo com a pastilha?',
        answer: 'Não. A pastilha deve atuar num ciclo de manutenção com o tambor vazio para dissolver e arrastar os resíduos acumulados.',
      },
      {
        question: 'São seguras para máquinas antigas ou recentes?',
        answer: 'Sim. A fórmula é compatível com tambores em aço inoxidável, borrachas vedantes e bombas de qualquer marca ou idade.',
      },
      {
        question: 'Qual o prazo de entrega em Portugal Continental?',
        answer: 'A expedição é feita para entrega em 48 a 72 horas úteis, com opção expresso de 24 a 48 horas.',
      },
    ],
  },
  {
    slug: 'aerostep',
    title: 'AeroStep™ Pro: Sapatilhas de Plataforma Ultraligeiras',
    shortTitle: 'AeroStep™ Pro',
    subtitle: 'Calçado ortopédico respirável com amortecimento ergonómico e biqueira ampla.',
    categorySlug: 'calcado-ortopedico',
    categoryName: 'Calçado Ortopédico',
    price: 39.99,
    regularPrice: 69.99,
    rating: 4.9,
    reviewsCount: 1177,
    images: [
      '/images/products/aerostep/aerostep-1.webp',
      '/images/products/aerostep/aerostep-2.webp',
      '/images/products/aerostep/aerostep-3.webp',
      '/images/products/aerostep/aerostep-4.webp',
      '/images/products/aerostep/aerostep-5.webp',
    ],
    bullets: [
      'Leveza estrutural em cada passo para reduzir a fadiga ao fim do dia.',
      'Palmilha ergonómica com suporte plantar concebida para longas jornadas de pé.',
      'Plataforma discreta que oferece maior altura sem comprometer a estabilidade.',
      'Malha técnica respirável e biqueira larga que evita pressão sobre os dedos.',
    ],
    variants: {
      colors: [
        { name: 'Branco', hex: '#F8FAFC' },
        { name: 'Verde', hex: '#3F624D' },
        { name: 'Preto', hex: '#141923' },
        { name: 'Amarelo', hex: '#D9A726' },
      ],
      sizes: ['36', '37', '38', '39', '40', '41'],
    },
    editorialMoments: [
      {
        eyebrow: '01 · ALINHAMENTO PLANTAR',
        title: 'Caminhe durante horas com apoio constante no arco.',
        body: 'A sola de dupla densidade absorve o impacto do calcanhar antes de este se propagar aos joelhos e à zona lombar.',
        imageIndex: 1,
      },
      {
        eyebrow: '02 · FORMA ANATÓMICA',
        title: 'Espaço natural sem aperto lateral.',
        body: 'A frente ligeiramente mais ampla permite que o pé se acomode naturalmente mesmo após várias horas de caminhada.',
        imageIndex: 2,
      },
      {
        eyebrow: '03 · VERSATILIDADE URBANA',
        title: 'Malha leve que acompanha todas as estações.',
        body: 'O tecido superior microperfurado favorece a circulação do ar enquanto a sola antiderrapante assegura aderência em pavimento molhado.',
        imageIndex: 3,
      },
    ],
    stepsTitle: 'Como escolher o seu tamanho',
    steps: [
      'Meça o comprimento do pé apoiado no chão ao final do dia, quando está ligeiramente mais dilatado.',
      'Escolha o seu tamanho habitual europeu entre o 36 e o 41; em caso de dúvida entre dois números, opte pelo superior.',
      'Ajuste os atacadores uma única vez para calçar facilmente no quotidiano.',
    ],
    specs: [
      { label: 'Cores disponíveis', value: 'Branco, Verde, Preto, Amarelo' },
      { label: 'Tamanhos europeus', value: '36 a 41' },
      { label: 'Sola', value: 'Plataforma leve EVA antiderrapante' },
      { label: 'Exterior', value: 'Malha respirável sem costuras rígidas' },
      { label: 'Uso indicado', value: 'Caminhada diária, trabalho de pé e viagens' },
    ],
    reviews: [
      {
        author: 'Ana Beatriz Silva',
        city: 'Lisboa',
        rating: 5,
        date: 'Há 2 dias',
        comment: 'Trabalho 8 horas em loja e senti diferença logo na primeira semana. Muito leves e fáceis de limpar.',
        verified: true,
      },
      {
        author: 'Paula Cardoso',
        city: 'Faro',
        rating: 5,
        date: 'Há 6 dias',
        comment: 'Encomendei em Verde no tamanho 38. Assentam perfeitamente e não apertam nos joanetes.',
        verified: true,
      },
      {
        author: 'Sofia Martins',
        city: 'Leiria',
        rating: 5,
        date: 'Há 2 semanas',
        comment: 'Confortáveis desde o primeiro dia sem precisar de período de adaptação.',
        verified: true,
      },
    ],
    faqs: [
      {
        question: 'O tamanho corresponde à numeração habitual em Portugal?',
        answer: 'Sim. As sapatilhas AeroStep™ Pro seguem a escala europeia normalizada (36 a 41). Se costuma usar meio número, recomendamos o tamanho acima.',
      },
      {
        question: 'É possível trocar de tamanho caso não sirvam?',
        answer: 'Sim, dispõe de 14 dias após a receção para solicitar troca de tamanho ou reembolso através do nosso Apoio ao Cliente.',
      },
      {
        question: 'Podem ser usadas com palmilhas ortopédicas personalizadas?',
        answer: 'Sim, a palmilha interior é amovível e a biqueira ampla acomoda facilmente palmilhas médicas.',
      },
    ],
  },
  {
    slug: 'aurena',
    title: 'Auréna: Gorro Térmico 3 em 1',
    shortTitle: 'Auréna',
    subtitle: 'Proteção térmica corta-vento que combina gorro, gola e proteção facial ergonómica.',
    categorySlug: 'cuidados-posturais',
    categoryName: 'Cuidados Posturais',
    price: 29.99,
    regularPrice: 49.99,
    rating: 4.9,
    reviewsCount: 1658,
    images: [
      '/images/products/aurena/aurena-1.jpg',
      '/images/products/aurena/aurena-2.jpg',
      '/images/products/aurena/aurena-3.jpg',
      '/images/products/aurena/aurena-4.jpg',
      '/images/products/aurena/aurena-5.jpg',
    ],
    bullets: [
      'Design 3 em 1 que integra gorro, cachecol e máscara facial num único acessório.',
      'Tecido exterior corta-vento e resistente à humidade com forro macio no interior.',
      'Proteção térmica contínua para manter cabeça, orelhas, cervical e rosto protegidos do frio.',
      'Cordão de ajuste rápido que evita tensões cervicais provocadas pelo vento frio.',
    ],
    variants: {
      colors: [
        { name: 'Preto', hex: '#141923' },
        { name: 'Bege', hex: '#D8C7B2' },
        { name: 'Cinzento Escuro', hex: '#4A5260' },
      ],
    },
    packsTitle: 'Escolha o seu pack',
    packs: [
      {
        id: '1-unidade',
        label: '1 Unidade',
        price: 29.99,
        regularPrice: 49.99,
      },
      {
        id: '2-unidades',
        label: '2 Unidades',
        price: 39.99,
        regularPrice: 69.99,
        badge: 'Ideal para partilhar',
      },
    ],
    editorialMoments: [
      {
        eyebrow: '01 · PROTEÇÃO CERVICAL',
        title: 'Evite a rigidez causada pelo frio e pelas correntes de ar.',
        body: 'Manter a região cervical aquecida reduz a contração muscular involuntária durante caminhadas matinais, viagens de mota ou trabalho no exterior.',
        imageIndex: 1,
      },
      {
        eyebrow: '02 · AJUSTE MODULAR',
        title: 'Três formas de utilização conforme o clima.',
        body: 'Utilize apenas como gorro clássico, desça a gola para proteger o pescoço ou suba o painel frontal nos dias de vento cortante.',
        imageIndex: 2,
      },
      {
        eyebrow: '03 · TOQUE CONFORTÁVEL',
        title: 'Interior térmico respirável sem irritar a pele.',
        body: 'A camada interior retém o calor corporal sem provocar sensação de abafamento nem acumular eletricidade estática.',
        imageIndex: 3,
      },
    ],
    stepsTitle: 'Como utilizar o formato 3 em 1',
    steps: [
      'Coloque o gorro sobre a cabeça garantindo que cobre confortavelmente as orelhas.',
      'Puxe a secção inferior até envolver toda a zona do pescoço e cervical.',
      'Em dias de frio intenso ou vento, eleve o painel frontal sobre o queixo e nariz.',
      'Regule o cordão lateral para selar a entrada de ar frio.',
    ],
    specs: [
      { label: 'Cores disponíveis', value: 'Preto, Bege, Cinzento Escuro' },
      { label: 'Tamanho', value: 'Único ajustável com cordão elástico' },
      { label: 'Proteção', value: 'Corta-vento e resistente a chuviscos' },
      { label: 'Lavagem', value: 'Lavável à mão ou programa delicado a 30 °C' },
      { label: 'Composição', value: 'Malha acrílica exterior + forro polar macio' },
    ],
    reviews: [
      {
        author: 'Nuno Teixeira',
        city: 'Guarda',
        rating: 5,
        date: 'Há 5 dias',
        comment: 'Aqui na serra faz muito vento logo de manhã. Protege o pescoço todo sem precisar de levar cachecol.',
        verified: true,
      },
      {
        author: 'Inês Ribeiro',
        city: 'Viseu',
        rating: 5,
        date: 'Há 1 semana',
        comment: 'Comprei em Bege e em Cinzento Escuro. O interior é extremamente macio e aquece depressa.',
        verified: true,
      },
      {
        author: 'Manuel Costa',
        city: 'Bragança',
        rating: 5,
        date: 'Há 3 semanas',
        comment: 'Excelente para andar de bicicleta e fazer caminhadas no inverno.',
        verified: true,
      },
    ],
    faqs: [
      {
        question: 'Serve em qualquer tamanho de cabeça?',
        answer: 'Sim. O tecido possui elasticidade adaptável e inclui um cordão regulável para ajustar com precisão a adultos e jovens.',
      },
      {
        question: 'Dificulta a respiração quando usado sobre o rosto?',
        answer: 'Não. A zona frontal permite uma passagem de ar confortável enquanto bloqueia o vento direto.',
      },
      {
        question: 'Posso encomendar 2 unidades de cores diferentes?',
        answer: 'Ao selecionar o pack de 2 Unidades recebe o conjunto na cor escolhida ou pode indicar a segunda preferência nas notas da encomenda.',
      },
    ],
  },
  {
    slug: 'beautynails',
    title: 'BeautyNails: Aplicadores Profissionais de Verniz',
    shortTitle: 'BeautyNails',
    subtitle: 'Canetas de verniz de alta precisão para manicure impecável sem manchas nem excessos.',
    categorySlug: 'maquilhagem',
    categoryName: 'Maquilhagem',
    price: 34.99,
    regularPrice: 54.99,
    rating: 4.8,
    reviewsCount: 964,
    images: [
      '/images/products/beautynails/beautynails-1.jpg',
      '/images/products/beautynails/beautynails-2.jpg',
      '/images/products/beautynails/beautynails-3.jpg',
      '/images/products/beautynails/beautynails-4.jpg',
      '/images/products/beautynails/beautynails-5.jpg',
    ],
    bullets: [
      'Precisão total sem manchas: controlo absoluto da aplicação mesmo sem experiência prévia.',
      'Manicure rápida em casa: poupe tempo e obtenha unhas uniformes em poucos minutos.',
      'Ponta ergonómica que acompanha o contorno da cutícula sem escorrer para a pele.',
      'Fórmula de secagem rápida e brilho duradouro para várias semanas.',
    ],
    packsTitle: 'Escolha o seu pack',
    packs: [
      {
        id: '1-pack-6-canetas',
        label: '1 Pack (6 canetas)',
        price: 34.99,
        regularPrice: 54.99,
      },
      {
        id: '2-packs-12-canetas',
        label: '2 Packs (12 canetas)',
        price: 46.99,
        regularPrice: 76.99,
        badge: 'Poupe mais',
      },
    ],
    editorialMoments: [
      {
        eyebrow: '01 · CONTROLO ERGONÓMICO',
        title: 'Segure como uma caneta, aplique com firmeza.',
        body: 'Ao contrário dos frascos tradicionais onde o pincel oscila com a mão não dominante, o corpo em formato de caneta apoia o pulso e garante traços estáveis.',
        imageIndex: 1,
      },
      {
        eyebrow: '02 · ACABAMENTO LIMPO',
        title: 'Zero borrões junto às cutículas.',
        body: 'A válvula interna doseia apenas a quantidade necessária de verniz para cobrir a unha numa passagem uniforme.',
        imageIndex: 2,
      },
      {
        eyebrow: '03 · PRONTO A TRANSPORTAR',
        title: 'Retoque rápido em qualquer lugar sem risco de derrames.',
        body: 'Leve as canetas na carteira ou mala de viagem sem receio de partir frascos de vidro.',
        imageIndex: 3,
      },
    ],
    stepsTitle: 'Como aplicar em três minutos',
    steps: [
      'Agite suavemente a caneta fechada durante alguns segundos para uniformizar o pigmento.',
      'Pressione levemente a ponta num papel absorvente até o verniz humedecer o aplicador.',
      'Deslize do centro da unha para as laterais com movimentos contínuos.',
      'Aguarde 60 segundos antes de aplicar uma segunda camada para maior intensidade.',
    ],
    specs: [
      { label: 'Conteúdo por pack', value: '6 canetas aplicadoras de cores versáteis' },
      { label: 'Secagem', value: 'Rápida ao ar (sem necessidade de lâmpada)' },
      { label: 'Aplicador', value: 'Ponta de precisão anti-gotejamento' },
      { label: 'Remoção', value: 'Removedor de verniz convencional' },
      { label: 'Indicação', value: 'Unhas naturais de mãos e pés' },
    ],
    reviews: [
      {
        author: 'Beatriz Lopes',
        city: 'Porto',
        rating: 5,
        date: 'Há 4 dias',
        comment: 'Nunca consegui pintar a mão direita sem borrar. Com estas canetas fica perfeito em minutos.',
        verified: true,
      },
      {
        author: 'Marta Gonçalves',
        city: 'Évora',
        rating: 5,
        date: 'Há 1 semana',
        comment: 'As cores são muito elegantes e secam depressa. Excelente para levar em viagem.',
        verified: true,
      },
      {
        author: 'Catarina Vaz',
        city: 'Cascais',
        rating: 5,
        date: 'Há 2 semanas',
        comment: 'Comprei o pack de 12 para partilhar com a minha irmã. Muito práticas.',
        verified: true,
      },
    ],
    faqs: [
      {
        question: 'Precisa de lâmpada UV ou LED para secar?',
        answer: 'Não. A fórmula foi desenvolvida para secar rapidamente ao ar natural, sem equipamentos adicionais.',
      },
      {
        question: 'Como se retira o verniz BeautyNails?',
        answer: 'Pode ser removido normalmente com algodão e acetona ou removedor sem acetona.',
      },
      {
        question: 'Quanto tempo dura cada caneta?',
        answer: 'Cada caneta rende várias manicures completas, mantendo a ponta hidratada quando tapada após cada utilização.',
      },
    ],
  },
  {
    slug: 'bluecover',
    title: 'BlueCover: Lona Impermeável Reforçada',
    shortTitle: 'BlueCover',
    subtitle: 'Proteção estanque de alta densidade com cantos reforçados e ilhós galvanizados.',
    categorySlug: 'jardinagem',
    categoryName: 'Jardinagem',
    price: 29.99,
    regularPrice: 44.99,
    rating: 4.9,
    reviewsCount: 1311,
    images: [
      '/images/products/bluecover/bluecover-1.webp',
      '/images/products/bluecover/bluecover-2.webp',
      '/images/products/bluecover/bluecover-3.webp',
      '/images/products/bluecover/bluecover-4.webp',
      '/images/products/bluecover/bluecover-5.webp',
    ],
    bullets: [
      'Impermeabilidade total mesmo sob chuva intensa e exposição exterior contínua.',
      'Cantos reforçados e bainhas termoseladas de alta resistência ao rasgo.',
      'Ilhós metálicos galvanizados resistentes à oxidação para fixação firme com corda.',
      'Design flexível e dobrável para guardar em pouco espaço após a utilização.',
    ],
    packsTitle: 'Escolha a medida',
    packs: [
      {
        id: '2x3m',
        label: '2 × 3 m',
        price: 29.99,
        regularPrice: 44.99,
      },
      {
        id: '3x4m',
        label: '3 × 4 m',
        price: 34.99,
        regularPrice: 54.99,
      },
      {
        id: '4x5m',
        label: '4 × 5 m',
        price: 40.99,
        regularPrice: 59.99,
        badge: 'Medida versátil',
      },
      {
        id: '4x6m',
        label: '4 × 6 m',
        price: 46.99,
        regularPrice: 66.99,
        badge: 'Cobertura ampla',
      },
    ],
    editorialMoments: [
      {
        eyebrow: '01 · PROTEÇÃO EXTERIOR',
        title: 'Resiste à chuva, vento e sol sem estalar.',
        body: 'O tecido entrançado de polietileno de alta densidade cria uma barreira estanque ideal para lenha, mobiliário de jardim, piscinas ou ferramentas agrícolas.',
        imageIndex: 1,
      },
      {
        eyebrow: '02 · FIXAÇÃO SEGURA',
        title: 'Ilhós espaçados em todo o perímetro.',
        body: 'Cada orifício metálico recebe reforço adicional para suportar tensão sem rasgar a lona em dias de vento forte.',
        imageIndex: 2,
      },
      {
        eyebrow: '03 · QUATRO MEDIDAS REAIS',
        title: 'Desde pequenos terraços a grandes coberturas.',
        body: 'Selecione exatamente a dimensão adequada ao seu espaço exterior para evitar dobras excessivas e acumulação de água.',
        imageIndex: 3,
      },
    ],
    stepsTitle: 'Conselhos de instalação e durabilidade',
    steps: [
      'Estenda a BlueCover sobre a superfície ou objeto a proteger mantendo uma ligeira inclinação para escoar a chuva.',
      'Passe corda ou tensores elásticos pelos ilhós galvanizados distribuindo a tensão de forma uniforme.',
      'Antes de dobrar para arrumar, deixe secar ao ar para preservar a flexibilidade da trama.',
    ],
    specs: [
      { label: 'Material', value: 'Polietileno laminado de alta resistência (150 g/m²)' },
      { label: 'Medidas disponíveis', value: '2 × 3 m, 3 × 4 m, 4 × 5 m e 4 × 6 m' },
      { label: 'Ilhós', value: 'Alumínio / aço galvanizado anticorrosão' },
      { label: 'Impermeabilidade', value: '100% estanque à água e humidade' },
      { label: 'Aplicações', value: 'Jardim, lenha, veículos, obras e campismo' },
    ],
    reviews: [
      {
        author: 'António Pereira',
        city: 'Santarém',
        rating: 5,
        date: 'Há 3 dias',
        comment: 'Usei a medida 4 × 5 m para tapar a lenha do inverno. Já apanhou várias chuvadas fortes e nem uma gota passou.',
        verified: true,
      },
      {
        author: 'Helena Marques',
        city: 'Viana do Castelo',
        rating: 5,
        date: 'Há 1 semana',
        comment: 'Material muito mais robusto do que as lonas finas habituais. Os cantos reforçados fazem toda a diferença.',
        verified: true,
      },
      {
        author: 'Rui Oliveira',
        city: 'Tomar',
        rating: 5,
        date: 'Há 2 semanas',
        comment: 'Chegou rápido e paguei ao estafeta na entrega. Muito satisfeito.',
        verified: true,
      },
    ],
    faqs: [
      {
        question: 'Os ilhós enferrujam com a chuva?',
        answer: 'Não. Os ilhós possuem tratamento galvanizado anticorrosivo adequado para exposição permanente ao ar livre.',
      },
      {
        question: 'Qual a medida mais indicada para cobrir mobiliário de jardim?',
        answer: 'Para conjuntos de mesa e cadeiras comuns recomendamos 3 × 4 m; para coberturas amplas ou viaturas, 4 × 5 m ou 4 × 6 m.',
      },
      {
        question: 'É fácil de lavar?',
        answer: 'Sim, basta passar água com mangueira e uma escova suave antes de deixar secar.',
      },
    ],
  },
  {
    slug: 'cutterpro',
    title: 'CutterPro: Cortador de Precisão para Berbequim',
    shortTitle: 'CutterPro',
    subtitle: 'Adaptador de corte metálico com dupla roda para chapas, aço, cobre e alumínio.',
    categorySlug: 'bricolage',
    categoryName: 'Bricolage',
    price: 34.99,
    regularPrice: 54.99,
    rating: 4.9,
    reviewsCount: 1267,
    images: [
      '/images/products/cutterpro/cutterpro-1.webp',
      '/images/products/cutterpro/cutterpro-2.png',
      '/images/products/cutterpro/cutterpro-3.webp',
      '/images/products/cutterpro/cutterpro-4.png',
      '/images/products/cutterpro/cutterpro-5.png',
    ],
    bullets: [
      'Cortes mais limpos e retos com muito menos esforço do que com tesouras manuais.',
      'Aproveite o berbequim elétrico ou sem fios que já tem em casa.',
      'Sistema de dupla roda de corte endurecida para maior controlo e estabilidade.',
      'Inclui kit completo de acessórios de montagem e chave de ajuste.',
    ],
    packsTitle: 'Escolha o seu pack',
    packs: [
      {
        id: '1-unidade',
        label: '1 Unidade',
        price: 34.99,
        regularPrice: 54.99,
      },
      {
        id: '2-unidades',
        label: '2 Unidades',
        price: 44.99,
        regularPrice: 74.99,
        badge: 'Mais poupança',
      },
    ],
    editorialMoments: [
      {
        eyebrow: '01 · PRECISÃO MECÂNICA',
        title: 'Transforme qualquer berbequim numa cisalha de bancada.',
        body: 'O encaixe universal fixa-se diretamente no mandril do seu berbequim, permitindo cortes contínuos e limpos sem rebarbas cortantes nem deformar a chapa.',
        imageIndex: 1,
      },
      {
        eyebrow: '02 · MÚLTIPLOS METAIS',
        title: 'Desempenho constante em ferro, alumínio e cobre.',
        body: 'Projetado para trabalhos de serralharia ligeira, coberturas metálicas, calhas e reparações domésticas.',
        imageIndex: 2,
      },
      {
        eyebrow: '03 · MONTAGEM RÁPIDA',
        title: 'Pronto a trabalhar em menos de um minuto.',
        body: 'Inclui braço estabilizador e mola de fixação para apoiar o conjunto com firmeza enquanto guia a linha de corte.',
        imageIndex: 3,
      },
    ],
    stepsTitle: 'Montagem rápida no seu berbequim',
    steps: [
      'Desaperte o mandril do berbequim e insira o veio hexagonal do CutterPro.',
      'Aperte firmemente o mandril e fixe o suporte estabilizador incluído no kit.',
      'Marque a linha de corte na chapa metálica e apoie o guia na extremidade.',
      'Acione o berbequim a velocidade média avançando de forma suave e contínua.',
    ],
    specs: [
      { label: 'Compatibilidade', value: 'Berbequins de 12V, 18V, 21V ou com fio' },
      { label: 'Sistema de corte', value: 'Dupla roda em aço temperado' },
      { label: 'Materiais suportados', value: 'Chapa de ferro, aço fino, alumínio e cobre' },
      { label: 'Espessura máxima', value: 'Ferro até 0,8 mm / Alumínio e cobre até 1,5 mm' },
      { label: 'Acessórios incluídos', value: 'Chaves de montagem e mola de apoio' },
    ],
    reviews: [
      {
        author: 'João Baptista',
        city: 'Leiria',
        rating: 5,
        date: 'Há 2 dias',
        comment: 'Cortei chapa galvanizada para um telheiro em metade do tempo e sem rebarbas. Vale bem o preço.',
        verified: true,
      },
      {
        author: 'Fernando Machado',
        city: 'Braga',
        rating: 5,
        date: 'Há 8 dias',
        comment: 'Funciona perfeitamente com o meu berbequim de 18V sem fios. Muito robusto.',
        verified: true,
      },
      {
        author: 'Diogo Tavares',
        city: 'Aveiro',
        rating: 5,
        date: 'Há 3 semanas',
        comment: 'Traz todas as chaves para montar e fica firme durante o corte.',
        verified: true,
      },
    ],
    faqs: [
      {
        question: 'Serve em qualquer berbequim sem fios?',
        answer: 'Sim. É compatível com a grande maioria dos berbequins e aparafusadoras com mandril padrão (12V a 21V ou elétricos).',
      },
      {
        question: 'Consegue cortar curvas ou apenas linhas retas?',
        answer: 'Permite cortes retos rigorosos e curvas amplas suaves, mantendo sempre as mãos afastadas da zona de corte.',
      },
      {
        question: 'As peças de montagem estão incluídas?',
        answer: 'Sim, cada unidade inclui a cabeça de corte, barra de apoio, mola e chaves de aperto.',
      },
    ],
  },
  {
    slug: 'airtire',
    title: 'AirTire: Válvulas de Monitorização da Pressão dos Pneus',
    shortTitle: 'AirTire',
    subtitle: 'Indicador visual imediato de pressão por código de cores com núcleo em cobre.',
    categorySlug: 'para-o-seu-veiculo',
    categoryName: 'Para o seu veículo',
    price: 29.99,
    regularPrice: 49.99,
    rating: 4.9,
    reviewsCount: 1402,
    images: [
      '/images/products/airtire/airtire-1.webp',
      '/images/products/airtire/airtire-2.webp',
      '/images/products/airtire/airtire-3.webp',
      '/images/products/airtire/airtire-4.jpg',
      '/images/products/airtire/airtire-5.webp',
    ],
    bullets: [
      'Leitura visual instantânea antes de iniciar a marcha sem precisar de manómetros.',
      'Núcleo em cobre resistente à corrosão, salitre e variações extremas de temperatura.',
      'Ajuste hermético universal para válvulas padrão de automóveis, motas e bicicletas.',
      'Ajuda a prevenir furos lentos, desgaste irregular do pneu e consumo excessivo de combustível.',
    ],
    packsTitle: 'Escolha o seu pack',
    packs: [
      {
        id: '4-valvulas',
        label: '4 Válvulas',
        price: 29.99,
        regularPrice: 49.99,
      },
      {
        id: '8-valvulas',
        label: '8 Válvulas',
        price: 39.99,
        regularPrice: 69.99,
        badge: 'Para 2 veículos',
      },
    ],
    editorialMoments: [
      {
        eyebrow: '01 · LEITURA IMEDIATA',
        title: 'Verde, amarelo ou vermelho num único olhar.',
        body: 'Ao aproximar-se da viatura percebe imediatamente se os quatro pneus mantêm a pressão ideal (verde), se perderam pressão ligeira (amarelo) ou se exigem enchimento urgente (vermelho).',
        imageIndex: 1,
      },
      {
        eyebrow: '02 · CONSTRUÇÃO EM COBRE',
        title: 'Durabilidade superior ao plástico convencional.',
        body: 'O interior em liga de cobre evita fugas de ar e não colapsa com o calor da travagem ou chuva de inverno.',
        imageIndex: 2,
      },
      {
        eyebrow: '03 · POUPANÇA E SEGURANÇA',
        title: 'Pneus na pressão certa gastam menos combustível.',
        body: 'Manter a pressão correta reduz a distância de travagem em piso molhado e prolonga a vida útil do piso.',
        imageIndex: 3,
      },
    ],
    stepsTitle: 'Instalação em menos de um minuto',
    steps: [
      'Confirme no posto de combustível ou compressor que os pneus estão com a pressão recomendada (cerca de 2,4 bar / 36 PSI padrão).',
      'Retire as tampas de plástico originais das quatro válvulas.',
      'Enrosque manualmente uma válvula AirTire em cada roda até vedar completamente.',
      'Verifique que o indicador apresenta a cor verde em todas as rodas.',
    ],
    specs: [
      { label: 'Construção', value: 'Corpo cromado resistente + núcleo interno em cobre' },
      { label: 'Escala de leitura', value: 'Verde (normal) · Amarelo (atenção) · Vermelho (baixa)' },
      { label: 'Compatibilidade', value: 'Válvula padrão Schrader (carros, motas, bicicletas)' },
      { label: 'Calibração base', value: '2,4 bar / 36 PSI' },
      { label: 'Resistência', value: 'À prova de água e poeiras' },
    ],
    reviews: [
      {
        author: 'Pedro Figueiredo',
        city: 'Coimbra',
        rating: 5,
        date: 'Há 2 dias',
        comment: 'Detetei um furo lento antes de entrar na autoestrada só por olhar para o indicador amarelo. Já pagou o investimento.',
        verified: true,
      },
      {
        author: 'Gonçalo Simões',
        city: 'Porto',
        rating: 5,
        date: 'Há 1 semana',
        comment: 'Comprei o pack de 8 para o meu carro e o da minha esposa. Muito fácil de colocar.',
        verified: true,
      },
      {
        author: 'Alexandre Pinto',
        city: 'Almada',
        rating: 5,
        date: 'Há 2 semanas',
        comment: 'Excelente acabamento metálico e leitura bem visível.',
        verified: true,
      },
    ],
    faqs: [
      {
        question: 'Preciso de ferramentas para instalar as válvulas?',
        answer: 'Não. Basta desenroscar as tampas existentes e apertar as AirTire à mão até ficarem firmes.',
      },
      {
        question: 'Funcionam em carros com sensores TPMS?',
        answer: 'Sim. As AirTire são tampas externas mecânicas e não interferem com sensores eletrónicos internos de pressão.',
      },
      {
        question: 'Posso usá-las em motociclos ou autocaravanas?',
        answer: 'Sim, desde que o veículo utilize válvulas de enchimento padrão e trabalhe próximo de 2,4 bar.',
      },
    ],
  },
  {
    slug: 'adaptatv',
    title: 'AdaptaTV: Cabo de Ligação Instantânea 4K 60 Hz',
    shortTitle: 'AdaptaTV',
    subtitle: 'Transmissão direta do telemóvel para o televisor em Ultra HD 4K com carregamento.',
    categorySlug: 'tecnologia',
    categoryName: 'Tecnologia',
    price: 29.99,
    regularPrice: 39.99,
    rating: 4.9,
    reviewsCount: 1255,
    images: [
      '/images/products/adaptatv/adaptatv-1.jpg',
      '/images/products/adaptatv/adaptatv-2.jpg',
      '/images/products/adaptatv/adaptatv-3.jpg',
      '/images/products/adaptatv/adaptatv-4.jpg',
      '/images/products/adaptatv/adaptatv-5.jpg',
    ],
    bullets: [
      'Transmissão fluida em Ultra HD 4K a 60 Hz sem cortes de Wi-Fi nem atrasos.',
      'Carrega o seu telemóvel em simultâneo durante toda a transmissão.',
      'Ligue e utilize imediatamente (Plug & Play) sem instalar aplicações complexas.',
      'Cabo de 2 metros com revestimento reforçado para maior liberdade na sala.',
    ],
    packsTitle: 'Escolha o seu pack',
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
        price: 39.99,
        regularPrice: 59.99,
        badge: 'Casa & Viagem',
      },
    ],
    editorialMoments: [
      {
        eyebrow: '01 · SEM DEPENDER DO WI-FI',
        title: 'Imagem direta em 4K 60 Hz em qualquer televisor HDMI.',
        body: 'Ideal para ver filmes, fotografias de férias, jogos ou apresentações de trabalho num ecrã grande sem falhas de rede sem fios nem configurações lentas.',
        imageIndex: 1,
      },
      {
        eyebrow: '02 · ENERGIA CONTÍNUA',
        title: 'Veja um filme inteiro sem esgotar a bateria.',
        body: 'A extremidade USB integrada alimenta o conversor e mantém o smartphone a carregar enquanto projeta no televisor.',
        imageIndex: 2,
      },
      {
        eyebrow: '03 · CABO DE 2 METROS',
        title: 'Alcance cómodo até ao sofá.',
        body: 'O comprimento generoso de 2 metros permite manter o telemóvel junto a si enquanto controla o conteúdo à distância.',
        imageIndex: 3,
      },
    ],
    stepsTitle: 'Ligação em três passos',
    steps: [
      'Ligue a ficha HDMI do AdaptaTV a uma porta HDMI disponível no televisor ou projetor.',
      'Conecte a extremidade USB a uma porta USB da televisão ou a um carregador de parede para alimentação.',
      'Ligue o conector ao seu smartphone e selecione a respetiva entrada HDMI no comando da TV.',
    ],
    specs: [
      { label: 'Resolução máxima', value: 'Ultra HD 4K a 60 Hz (retrocompatível 1080p)' },
      { label: 'Comprimento do cabo', value: '2 metros reforçados' },
      { label: 'Conectividade', value: 'Plug & Play com alimentação USB integrada' },
      { label: 'Saída de vídeo', value: 'HDMI universal para televisores e monitores' },
      { label: 'Compatibilidade', value: 'iOS e Android com suporte de saída de vídeo' },
    ],
    reviews: [
      {
        author: 'Ricardo Neves',
        city: 'Lisboa',
        rating: 5,
        date: 'Há 3 dias',
        comment: 'Levo para o apartamento de férias onde a televisão não é Smart TV. Ligou à primeira sem falhas.',
        verified: true,
      },
      {
        author: 'Susana Mateus',
        city: 'Funchal',
        rating: 5,
        date: 'Há 1 semana',
        comment: 'Os meus pais adoram ver as fotografias da família na TV grande sem ter de configurar nada.',
        verified: true,
      },
      {
        author: 'André Lourenço',
        city: 'Braga',
        rating: 5,
        date: 'Há 2 semanas',
        comment: 'Zero lag e não descarrega o telemóvel. Muito prático.',
        verified: true,
      },
    ],
    faqs: [
      {
        question: 'Funciona em televisores antigos que não são Smart TV?',
        answer: 'Sim. Basta que o televisor ou monitor disponha de uma entrada HDMI padrão.',
      },
      {
        question: 'Preciso de ligação à internet para transmitir?',
        answer: 'Não. A ligação é direta por cabo entre o telemóvel e o televisor, transmitindo inclusive vídeos guardados na memória.',
      },
      {
        question: 'Transmite áudio e vídeo em simultâneo?',
        answer: 'Sim, o sinal HDMI transporta imagem Ultra HD e som digital diretamente para os altifalantes da televisão.',
      },
    ],
  },
];

export const CURATORIAL_STORIES: CuratorialStory[] = [
  {
    id: 'cozinha-sem-fios',
    indexLabel: '01',
    eyebrow: '01 · COZINHA SEM FIOS',
    title: 'Preparação limpa em qualquer bancada ou deslocação.',
    summary:
      'O BlenderPro substitui aparelhos volumosos por um formato autónomo de 450 ml com carregamento USB, pensado para rotinas rápidas e sem desperdício.',
    productSlug: 'blenderpro',
    productName: 'BlenderPro',
    price: 39.95,
    image: '/images/products/blenderpro/blenderpro-2.jpg',
    caption: 'BlenderPro · Copo 450 ml · Carregamento USB',
  },
  {
    id: 'conforto-diario',
    indexLabel: '02',
    eyebrow: '02 · CONFORTO DIÁRIO',
    title: 'Estabilidade plantar pensada para dias longos de pé.',
    summary:
      'As sapatilhas AeroStep™ Pro combinam biqueira anatómica larga, malha respirável e plataforma ultraleve para caminhar horas sem pressão.',
    productSlug: 'aerostep',
    productName: 'AeroStep™ Pro',
    price: 39.99,
    image: '/images/products/aerostep/aerostep-2.webp',
    caption: 'AeroStep™ Pro · Sapatilhas Ortopédicas · Tamanhos 36–41',
  },
  {
    id: 'protecao-exterior',
    indexLabel: '03',
    eyebrow: '03 · PROTEÇÃO EXTERIOR',
    title: 'Cobertura estanque preparada para o inverno português.',
    summary:
      'Com polietileno reforçado de 150 g/m² e ilhós galvanizados anticorrosivos, a lona BlueCover protege madeira, jardim e equipamentos durante todo o ano.',
    productSlug: 'bluecover',
    productName: 'BlueCover',
    price: 29.99,
    image: '/images/products/bluecover/bluecover-2.webp',
    caption: 'BlueCover · 4 medidas reais · 100% impermeável',
  },
];

export const HOME_REVIEWS: ProductReview[] = [
  {
    author: 'Mariana Ferreira',
    city: 'Lisboa',
    rating: 5,
    date: 'Compra verificada · BlenderPro',
    comment: 'Chegou em menos de 48 horas e paguei diretamente na entrega. Qualidade muito superior ao esperado.',
    verified: true,
  },
  {
    author: 'António Pereira',
    city: 'Santarém',
    rating: 5,
    date: 'Compra verificada · BlueCover',
    comment: 'Lona grossa, ilhós resistentes e medidas exatas. O apoio ao cliente esclareceu a minha dúvida no mesmo dia.',
    verified: true,
  },
  {
    author: 'Ana Beatriz Silva',
    city: 'Porto',
    rating: 5,
    date: 'Compra verificada · AeroStep™ Pro',
    comment: 'Super leves e confortáveis para quem passa o dia em movimento. Excelente acompanhamento da encomenda.',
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
