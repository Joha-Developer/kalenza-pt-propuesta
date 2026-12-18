export interface InfoSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface InfoPageData {
  slug: string;
  eyebrow: string;
  title: string;
  summary: string;
  metaDescription: string;
  updatedAt?: string;
  hasContactForm?: boolean;
  sections: InfoSection[];
}

export const INFO_PAGES: InfoPageData[] = [
  {
    slug: 'apoio-ao-cliente',
    eyebrow: 'APOIO AO CLIENTE · PORTUGAL',
    title: 'Estamos disponíveis para acompanhar a sua encomenda.',
    summary:
      'Esclareça dúvidas sobre envio, pagamento na entrega, garantias ou trocas de tamanho diretamente com a nossa equipa.',
    metaDescription:
      'Apoio ao Cliente Kalenza Portugal — contactos diretos, acompanhamento de encomendas e assistência pós-venda.',
    hasContactForm: true,
    sections: [
      {
        heading: 'Canais de contacto direto',
        paragraphs: [
          'A nossa equipa de Apoio ao Cliente atende pedidos em Português Europeu de segunda a sexta-feira, das 09:00 às 18:00 (hora de Lisboa).',
        ],
        bullets: [
          'Correio eletrónico: info@kalenza-pt.com',
          'Tempo médio de resposta: inferior a 24 horas úteis',
          'Acompanhamento de envios e alterações de morada antes da expedição',
        ],
      },
      {
        heading: 'Antes de nos escrever',
        paragraphs: [
          'Para agilizar a assistência, indique o número da sua encomenda (quando aplicável), o nome utilizado no registo e o motivo do contacto.',
        ],
      },
    ],
  },
  {
    slug: 'envios-e-entregas',
    eyebrow: 'LOGÍSTICA · PORTUGAL',
    title: 'Envios e Entregas',
    summary:
      'Expedição rápida para Portugal Continental e Ilhas com seguimento por SMS ou e-mail e opção de pagamento à chegada.',
    metaDescription:
      'Condições de envio gratuito 48–72h úteis e envio expresso 24–48h úteis da Kalenza em Portugal.',
    updatedAt: 'Atualizado em 2026',
    sections: [
      {
        heading: 'Modalidades e prazos de entrega',
        paragraphs: [
          'Todas as encomendas confirmadas em dias úteis até às 14:00 iniciam preparação no próprio dia para reduzir o tempo de trânsito.',
        ],
        bullets: [
          'Envio Gratuito Standard: entrega prevista em 48–72 horas úteis em Portugal Continental (0,00 €).',
          'Envio Expresso Prioritário: entrega prevista em 24–48 horas úteis em Portugal Continental (+1,99 €).',
          'Regiões Autónomas da Madeira e dos Açores: prazo estimado de 3 a 6 dias úteis conforme ligação aérea ou marítima.',
        ],
      },
      {
        heading: 'Receção da encomenda e pagamento na entrega',
        paragraphs: [
          'Caso tenha escolhido Pagamento na entrega, o estafeta contactará por telemóvel no dia da distribuição. Tenha o valor exato disponível para agilizar a entrega.',
          'Se não se encontrar na morada indicada, a transportadora efetuará nova tentativa no dia útil seguinte ou encaminhará para um ponto de recolha próximo.',
        ],
      },
    ],
  },
  {
    slug: 'devolucoes-e-reembolsos',
    eyebrow: 'DIREITO DE LIVRE RESOLUÇÃO',
    title: 'Devoluções e Reembolsos',
    summary:
      'Dispõe de 14 dias seguidos após a receção para trocar ou devolver qualquer artigo em estado intacto.',
    metaDescription:
      'Política de trocas, devoluções e reembolsos em 14 dias da Kalenza Portugal.',
    updatedAt: 'Atualizado em 2026',
    sections: [
      {
        heading: 'Prazo de 14 dias para devolução',
        paragraphs: [
          'Nos termos do Decreto-Lei n.º 24/2014 aplicável aos contratos celebrados à distância, o consumidor tem o direito de resolver o contrato sem necessidade de indicar o motivo no prazo de 14 dias a contar da data de receção do artigo.',
        ],
        bullets: [
          'O artigo deve ser devolvido sem sinais de uso prolongado, completo e na embalagem original.',
          'Para iniciar o pedido, envie mensagem para info@kalenza-pt.com indicando o número da encomenda.',
          'No caso de calçado (Amparo™ e ComfyBots), efetuamos troca direta de numeração sujeita a disponibilidade.',
        ],
      },
      {
        heading: 'Reembolso célere',
        paragraphs: [
          'Após receção e verificação do estado do produto, o reembolso é processado no prazo máximo de 14 dias através de transferência bancária (IBAN) ou do mesmo método de pagamento utilizado na compra.',
          'Em caso de artigo defeituoso ou erro de expedição, a Kalenza assume integralmente os custos de recolha e substituição.',
        ],
      },
    ],
  },
  {
    slug: 'garantias',
    eyebrow: 'DECRETO-LEI N.º 84/2021',
    title: 'Garantias',
    summary:
      'Todos os produtos comercializados pela Kalenza estão abrangidos pela garantia legal de conformidade em vigor em Portugal.',
    metaDescription:
      'Garantia legal de conformidade de bens móveis nos termos do Decreto-Lei n.º 84/2021.',
    updatedAt: 'Enquadramento legal · Decreto-Lei n.º 84/2021',
    sections: [
      {
        heading: 'Garantia legal de 3 anos para bens móveis',
        paragraphs: [
          'Em cumprimento do disposto no Decreto-Lei n.º 84/2021, de 18 de outubro, que regula os direitos do consumidor na compra e venda de bens, conteúdos e serviços digitais, a Kalenza responde por qualquer falta de conformidade que se manifeste no prazo de 3 anos a contar da entrega do bem.',
          'Durante os primeiros 2 anos a contar da entrega, presume-se que a falta de conformidade já existia à data da entrega, salvo quando tal for incompatível com a natureza do bem ou com as características da falta de conformidade.',
        ],
      },
      {
        heading: 'Direitos do consumidor em caso de não conformidade',
        paragraphs: [
          'Verificada uma anomalia de fabrico ou falta de conformidade abrangida pela garantia, o cliente tem direito, sem encargos:',
        ],
        bullets: [
          'À reposição da conformidade por reparação ou substituição do artigo.',
          'À redução proporcional do preço ou à resolução do contrato quando a reparação ou substituição não forem possíveis ou exequíveis em prazo razoável.',
        ],
      },
      {
        heading: 'Exclusões comuns',
        paragraphs: [
          'A garantia não cobre desgaste natural decorrente da utilização corrente, danos causados por queda, humidade indevida, utilização contrária às instruções ou alterações efetuadas por terceiros não autorizados.',
        ],
      },
    ],
  },
  {
    slug: 'termos-de-servico',
    eyebrow: 'CONDIÇÕES DE UTILIZAÇÃO',
    title: 'Termos de Serviço',
    summary:
      'Regras gerais que regem a navegação, consulta de catálogo e submissão de encomendas na loja Kalenza-PT.',
    metaDescription:
      'Termos de Serviço e condições de utilização da loja online Kalenza Portugal.',
    updatedAt: 'Atualizado em 2026',
    sections: [
      {
        heading: '1. Objeto e aceitação',
        paragraphs: [
          'Os presentes Termos de Serviço regulam o acesso e a utilização do sítio web Kalenza-PT pelos utilizadores residentes em território português. Ao navegar ou efetuar uma encomenda, o utilizador declara conhecer e aceitar estas condições.',
        ],
      },
      {
        heading: '2. Informação de produtos e preços',
        paragraphs: [
          'Todos os preços apresentados estão expressos em Euros (€) com IVA incluído à taxa legal aplicável em Portugal. As imagens têm caráter ilustrativo fiel ao produto real.',
          'A Kalenza reserva-se o direito de atualizar especificações, campanhas promocionais e disponibilidade de stock sem aviso prévio, garantindo sempre o preço confirmado no momento da encomenda.',
        ],
      },
      {
        heading: '3. Propriedade intelectual',
        paragraphs: [
          'Todos os textos, elementos gráficos, marcas, fotografias e código-fonte deste sítio são propriedade da Kalenza ou utilizados sob licença, sendo proibida a reprodução não autorizada para fins comerciais.',
        ],
      },
    ],
  },
  {
    slug: 'condicoes-gerais-de-contratacao',
    eyebrow: 'CONTRATAÇÃO À DISTÂNCIA',
    title: 'Condições Gerais de Contratação',
    summary:
      'Procedimento de compra, meios de pagamento aceites, faturação e resolução alternativa de litígios.',
    metaDescription:
      'Condições Gerais de Contratação e Venda da Kalenza Portugal.',
    updatedAt: 'Atualizado em 2026',
    sections: [
      {
        heading: '1. Processo de encomenda',
        paragraphs: [
          'O utilizador pode selecionar os artigos desejados, escolher variantes ou packs e confirmar a encomenda através do cesto ou do formulário direto de Encomenda na Entrega. O contrato considera-se celebrado após a validação dos dados de envio e confirmação final.',
        ],
      },
      {
        heading: '2. Meios de pagamento disponíveis',
        paragraphs: [
          'Oferecemos três vias seguras de pagamento adaptadas ao mercado português:',
        ],
        bullets: [
          'Pagamento na entrega (contra reembolso diretamente ao estafeta no momento da receção).',
          'MB WAY associado ao número de telemóvel do cliente.',
          'Multibanco / Cartão bancário através de ligação encriptada.',
        ],
      },
      {
        heading: '3. Resolução Alternativa de Litígios (RAL)',
        paragraphs: [
          'Nos termos da Lei n.º 144/2015, em caso de litígio de consumo o comprador pode recorrer a uma Entidade de Resolução Alternativa de Litígios de Consumo, nomeadamente o Centro de Arbitragem de Conflitos de Consumo de Lisboa (CACCL) ou o Portal do Consumidor (www.consumidor.gov.pt).',
        ],
      },
    ],
  },
  {
    slug: 'politica-de-privacidade',
    eyebrow: 'RGPD · PROTEÇÃO DE DADOS',
    title: 'Política de Privacidade',
    summary:
      'Tratamento transparente e seguro dos seus dados pessoais em conformidade com o Regulamento Geral sobre a Proteção de Dados (RGPD).',
    metaDescription:
      'Política de Privacidade da Kalenza Portugal conforme o RGPD e a Lei n.º 58/2019.',
    updatedAt: 'Atualizado em 2026',
    sections: [
      {
        heading: '1. Dados recolhidos e finalidade',
        paragraphs: [
          'Os dados solicitados nos formulários de encomenda ou contacto (nome completo, telemóvel, endereço de correio eletrónico, morada e código postal) destinam-se exclusivamente à preparação, expedição, entrega e apoio pós-venda da sua compra.',
        ],
      },
      {
        heading: '2. Conservação e partilha com parceiros logísticos',
        paragraphs: [
          'Os dados estritamente necessários à distribuição (nome, morada e contacto telefónico) são partilhados apenas com a transportadora encarregada da entrega e nunca são cedidos ou vendidos a terceiros para fins publicitários.',
        ],
      },
      {
        heading: '3. Direitos do titular dos dados',
        paragraphs: [
          'Ao abrigo do RGPD e da Lei n.º 58/2019, pode exercer a qualquer momento os seus direitos de acesso, retificação, apagamento, limitação ou oposição enviando pedido para info@kalenza-pt.com.',
        ],
      },
    ],
  },
  {
    slug: 'politica-de-cookies',
    eyebrow: 'ARMAZENAMENTO LOCAL',
    title: 'Política de Cookies',
    summary:
      'Informação clara sobre os registos técnicos mínimos utilizados para guardar o seu cesto de compras e preferências.',
    metaDescription:
      'Política de Cookies e armazenamento local do navegador na loja Kalenza Portugal.',
    updatedAt: 'Atualizado em 2026',
    sections: [
      {
        heading: '1. O que são cookies e armazenamento local',
        paragraphs: [
          'Cookies e chaves de armazenamento local (localStorage) são pequenos ficheiros técnicos guardados pelo navegador do utilizador para assegurar o funcionamento essencial da loja, como manter os artigos no cesto entre visitas.',
        ],
      },
      {
        heading: '2. Categorias utilizadas pela Kalenza',
        paragraphs: [
          'Esta plataforma privilegia o mínimo impacto na privacidade do visitante:',
        ],
        bullets: [
          'Armazenamento estritamente necessário: guarda os itens adicionados ao cesto, método de envio e forma de pagamento selecionada.',
          'Sem rastreadores invasivos de terceiros por defeito.',
        ],
      },
      {
        heading: '3. Gestão pelo navegador',
        paragraphs: [
          'O utilizador pode limpar ou bloquear o armazenamento de cookies a qualquer momento nas definições do seu navegador (Chrome, Safari, Firefox ou Edge).',
        ],
      },
    ],
  },
  {
    slug: 'aviso-legal',
    eyebrow: 'IDENTIFICAÇÃO E CONFORMIDADE',
    title: 'Aviso Legal',
    summary:
      'Informação institucional, propriedade do domínio e enquadramento jurídico aplicável em Portugal.',
    metaDescription:
      'Aviso Legal e informação institucional do portal Kalenza-PT.',
    updatedAt: 'Atualizado em 2026',
    sections: [
      {
        heading: 'Titularidade do sítio web',
        paragraphs: [
          'O presente sítio web destina-se à apresentação e comercialização de artigos práticos para o lar, bricolage, cuidados pessoais e automóvel para clientes em Portugal.',
        ],
        bullets: [
          'Marca comercial: Kalenza Portugal',
          'Contacto eletrónico oficial: info@kalenza-pt.com',
          'Âmbito territorial: Portugal Continental e Regiões Autónomas',
        ],
      },
      {
        heading: 'Legislação aplicável e foro',
        paragraphs: [
          'Todas as relações comerciais estabelecidas através deste portal regem-se pela legislação portuguesa em vigor, designadamente o Decreto-Lei n.º 7/2004 (Comércio Eletrónico), o Decreto-Lei n.º 24/2014 (Contratos à Distância) e o Decreto-Lei n.º 84/2021 (Direitos do Consumidor).',
        ],
      },
    ],
  },
  {
    slug: 'livro-de-reclamacoes',
    eyebrow: 'DECRETO-LEI N.º 74/2017',
    title: 'Livro de Reclamações Eletrónico',
    summary:
      'Informação sobre o acesso ao Livro de Reclamações Eletrónico e canais prévios de resolução direta com a Kalenza.',
    metaDescription:
      'Acesso e informação legal sobre o Livro de Reclamações Eletrónico (Decreto-Lei n.º 74/2017) na Kalenza Portugal.',
    updatedAt: 'Enquadramento legal · Decreto-Lei n.º 74/2017',
    sections: [
      {
        heading: 'Acesso nos termos do Decreto-Lei n.º 74/2017',
        paragraphs: [
          'Em cumprimento do disposto no Decreto-Lei n.º 74/2017, de 21 de junho, que estabelece a obrigatoriedade do formato eletrónico do Livro de Reclamações para fornecedores de bens e prestadores de serviços, qualquer consumidor pode apresentar uma reclamação através da plataforma oficial do Estado Português.',
        ],
        bullets: [
          'Plataforma oficial: www.livroreclamacoes.pt',
          'Entidade reguladora de consumo em Portugal: Direção-Geral do Consumidor (DGC) / ASAE',
        ],
      },
      {
        heading: 'Resolução prioritária pelo Apoio ao Cliente',
        paragraphs: [
          'Caso tenha ocorrido algum constrangimento com a sua encomenda, envio ou artigo recebido, convidamo-lo a contactar primeiro o nosso Apoio ao Cliente através de info@kalenza-pt.com para que possamos apresentar uma solução imediata de troca, substituição ou reembolso.',
        ],
      },
    ],
  },
];

export function getInfoPageBySlug(slug: string): InfoPageData | undefined {
  return INFO_PAGES.find((page) => page.slug === slug);
}
