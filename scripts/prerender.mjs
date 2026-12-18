import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const indexPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexPath)) {
  console.error('Erro: dist/index.html não encontrado. Execute "vite build" primeiro.');
  process.exit(1);
}

const templateHtml = fs.readFileSync(indexPath, 'utf8');

const ROUTES = [
  // 17 Produtos
  {
    route: 'byemold',
    title: 'Gel ByeMold 100 ml — Removedor de Bolor e Fungos — Kalenza Portugal',
    description: 'Fórmula em gel concentrado de alta aderência para juntas, silicone, azulejos e cantos húmidos. Envio gratuito em 48–72h úteis.',
  },
  {
    route: 'amparo',
    title: 'Amparo™ — Ténis Ortopédicos com Velcro — Kalenza Portugal',
    description: 'Ténis em camurça macia com biqueira larga, palmilha ortopédica estabilizadora e fecho em velcro (36–41).',
  },
  {
    route: 'brasa',
    title: 'Brasa · Churrasqueira portátil a carvão — Kalenza Portugal',
    description: 'Grelhador portátil a carvão para uso exclusivo ao ar livre — terraço, jardim, varanda ventilada ou campismo.',
  },
  {
    route: 'mandaled',
    title: 'MandaLed — Lâmpada Solar com Efeito Mandala — Kalenza Portugal',
    description: 'Projeção geométrica automática ao anoitecer com carregamento 100% solar e proteção exterior IP65.',
  },
  {
    route: 'comfybots',
    title: 'ComfyBots — Botas de Pele com Forro Polar — Kalenza Portugal',
    description: 'Pele impermeável, forro térmico polar e palmilha ortopédica removível para o inverno (tamanhos 36–41).',
  },
  {
    route: 'freshsofa',
    title: 'FreshSofa — Capa Refrescante Premium para Sofá — Kalenza Portugal',
    description: 'Microfibra acolchoada de 3 camadas resistente a líquidos, pelos e arranhões para sofás de 2, 3 e 4 lugares.',
  },
  {
    route: 'noel',
    title: 'Noel — Árvore de Natal Dobrável Pré-Decorada — Kalenza Portugal',
    description: 'Sistema pop-up montado em menos de 2 minutos com 30 bolas incluídas e dobragem plana (150 cm / 180 cm).',
  },
  {
    route: 'artbundle',
    title: 'ArtBundle — Marcadores Pincel de Tinta Acrílica — Kalenza Portugal',
    description: 'Sistema Free-Ink com ponta pincel flexível (0,5–4 mm), tinta à base de água EN71 e secagem rápida.',
  },
  {
    route: 'crystalserum',
    title: 'CrystalSerum — Revestimento Cerâmico Avançado 9H — Kalenza Portugal',
    description: 'Nanocerâmica SiO₂ de 100 ml com brilho espelhado, efeito hidrofóbico e proteção até 12 meses.',
  },
  {
    route: 'eyeprint',
    title: 'EyePrint™ — Eyeliner Carimbo Perfeito Instantâneo — Kalenza Portugal',
    description: 'Caneta dupla com carimbo simétrico esquerdo e direito e ponta delineadora à prova de água.',
  },
  {
    route: 'buzzoff',
    title: 'BuzzOff™ — Repelente Elétrico de Pragas Domésticas — Kalenza Portugal',
    description: 'Ondas ultrassónicas silenciosas (22–65 kHz) até 120 m², sem químicos nem recargas.',
  },
  {
    route: 'aubry',
    title: 'Aubry — Sementes de Aubrieta «O Manto de Deus» — Kalenza Portugal',
    description: 'Sementes perenes tapizantes de cor roxa uniforme resistentes ao sol e solos rochosos.',
  },
  {
    route: 'loom',
    title: 'Loom — Painel Luminoso Inteligente para Leitura — Kalenza Portugal',
    description: 'Acrílico ótico sem cintilação que ilumina apenas a página do livro com luz quente regulável USB-C.',
  },
  {
    route: 'core',
    title: 'Core™ — Almofada de Descompressão Ortopédica — Kalenza Portugal',
    description: 'Espuma viscoelástica AeroTech com recorte para cóccix, alinhamento pélvico e capa 3D lavável.',
  },
  {
    route: 'barkstop',
    title: 'BarkStop — Dispositivo Tranquilizador Antilatidos — Kalenza Portugal',
    description: 'Treino portátil com ondas ultrassónicas 100% inofensivas, 90 g, lanterna LED e bateria USB.',
  },
  {
    route: 'cutterpro',
    title: 'CutterPro — Cortador de Precisão para Berbequim — Kalenza Portugal',
    description: 'Dupla roda de corte em aço temperado compatível com berbequins elétricos comuns.',
  },
  {
    route: 'drayvortex',
    title: 'DrayVortex — Escova Elétrica Desincrustante Sem Fios — Kalenza Portugal',
    description: 'Motor rotativo de alto binário sem fios com cabeças intercambiáveis em nylon e 90 min de bateria.',
  },

  // 10 Categorias
  {
    route: 'categoria/casa-e-limpeza',
    title: 'Casa e Limpeza — Kalenza Portugal',
    description: 'Soluções eficazes para juntas, humidade, grelhados ao ar livre e organização doméstica.',
  },
  {
    route: 'categoria/calcado-ortopedico',
    title: 'Calçado Ortopédico — Kalenza Portugal',
    description: 'Apoio plantar anatómico e leveza estrutural para caminhar com mais conforto.',
  },
  {
    route: 'categoria/para-ela',
    title: 'Para ela — Kalenza Portugal',
    description: 'Acessórios práticos, precisão diária e cuidado pensado ao detalhe.',
  },
  {
    route: 'categoria/sementes',
    title: 'Sementes — Kalenza Portugal',
    description: 'Variedades selecionadas de ciclo perene para muros, taludes e jardim.',
  },
  {
    route: 'categoria/jardinagem',
    title: 'Jardinagem — Kalenza Portugal',
    description: 'Iluminação solar autónoma e soluções resistentes para o exterior.',
  },
  {
    route: 'categoria/cuidados-pessoais',
    title: 'Cuidados Pessoais — Kalenza Portugal',
    description: 'Ergonomia, alívio postural e bem-estar no trabalho ou em viagem.',
  },
  {
    route: 'categoria/tecnologia',
    title: 'Tecnologia — Kalenza Portugal',
    description: 'Objetos luminosos e acessórios sem fios concebidos para o uso diário.',
  },
  {
    route: 'categoria/para-o-seu-veiculo',
    title: 'Para o seu veículo — Kalenza Portugal',
    description: 'Proteção nanocerâmica hidrofóbica e cuidado duradouro da pintura.',
  },
  {
    route: 'categoria/para-o-seu-animal',
    title: 'Para o seu animal — Kalenza Portugal',
    description: 'Treino gentil, higiene e acessórios práticos para o dia a dia com cães.',
  },
  {
    route: 'categoria/infantil',
    title: 'Infantil — Kalenza Portugal',
    description: 'Materiais criativos certificados, seguros e resistentes para os mais novos.',
  },

  // 10 Páginas Legais e de Apoio
  {
    route: 'apoio-ao-cliente',
    title: 'Apoio ao Cliente — Kalenza Portugal',
    description: 'Apoio ao Cliente Kalenza Portugal — contactos diretos, acompanhamento de encomendas e assistência pós-venda.',
  },
  {
    route: 'envios-e-entregas',
    title: 'Envios e Entregas — Kalenza Portugal',
    description: 'Condições de envio gratuito 48–72h úteis e envio expresso 24–48h úteis da Kalenza em Portugal.',
  },
  {
    route: 'devolucoes-e-reembolsos',
    title: 'Devoluções e Reembolsos — Kalenza Portugal',
    description: 'Política de trocas, devoluções e reembolsos em 14 dias da Kalenza Portugal.',
  },
  {
    route: 'garantias',
    title: 'Garantias — Kalenza Portugal',
    description: 'Garantia legal de conformidade de bens móveis nos termos do Decreto-Lei n.º 84/2021.',
  },
  {
    route: 'termos-de-servico',
    title: 'Termos de Serviço — Kalenza Portugal',
    description: 'Termos de Serviço e condições de utilização da loja online Kalenza Portugal.',
  },
  {
    route: 'condicoes-gerais-de-contratacao',
    title: 'Condições Gerais de Contratação — Kalenza Portugal',
    description: 'Condições Gerais de Contratação e Venda da Kalenza Portugal.',
  },
  {
    route: 'politica-de-privacidade',
    title: 'Política de Privacidade — Kalenza Portugal',
    description: 'Política de Privacidade da Kalenza Portugal conforme o RGPD e a Lei n.º 58/2019.',
  },
  {
    route: 'politica-de-cookies',
    title: 'Política de Cookies — Kalenza Portugal',
    description: 'Política de Cookies e armazenamento local do navegador na loja Kalenza Portugal.',
  },
  {
    route: 'aviso-legal',
    title: 'Aviso Legal — Kalenza Portugal',
    description: 'Aviso Legal e informação institucional do portal Kalenza-PT.',
  },
  {
    route: 'livro-de-reclamacoes',
    title: 'Livro de Reclamações Eletrónico — Kalenza Portugal',
    description: 'Acesso e informação legal sobre o Livro de Reclamações Eletrónico (Decreto-Lei n.º 74/2017) na Kalenza Portugal.',
  },
];

function escapeHtmlAttr(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function renderHtmlForRoute(title, description) {
  let html = templateHtml.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtmlAttr(title)}</title>`
  );

  html = html.replace(
    /<meta\s+name="description"[\s\S]*?content="[^"]*"[\s\S]*?\/>/i,
    `<meta name="description" content="${escapeHtmlAttr(description)}" />`
  );

  return html;
}

let generatedCount = 0;

for (const entry of ROUTES) {
  const targetDir = path.join(distDir, entry.route);
  fs.mkdirSync(targetDir, { recursive: true });
  const targetFile = path.join(targetDir, 'index.html');
  fs.writeFileSync(targetFile, renderHtmlForRoute(entry.title, entry.description), 'utf8');
  generatedCount += 1;
}

// 404.html fallback para GitHub Pages
fs.writeFileSync(
  path.join(distDir, '404.html'),
  renderHtmlForRoute(
    'Página não encontrada — Kalenza Portugal',
    'A página solicitada não foi encontrada. Explore o catálogo Kalenza Portugal.'
  ),
  'utf8'
);

// .nojekyll para garantir que diretórios e ficheiros estáticos não são filtrados
fs.writeFileSync(path.join(distDir, '.nojekyll'), '', 'utf8');

console.log(`Pré-renderização concluída: ${generatedCount} rotas + 404.html + .nojekyll gerados em dist/.`);
