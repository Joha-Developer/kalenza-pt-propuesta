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
  // 9 Produtos
  {
    route: 'blenderpro',
    title: 'BlenderPro: Liquidificador Portátil Sem Fios — Kalenza Portugal',
    description: 'Liquidificador portátil sem fios com carregamento USB e copo de 450 ml. Envio gratuito em 48–72h úteis e pagamento na entrega.',
  },
  {
    route: 'cleantabs',
    title: 'CleanTabs: Pastilhas Desincrustantes para Máquina de Lavar Roupa — Kalenza Portugal',
    description: 'Limpeza profunda do tambor e tubagens contra calcário, resíduos e maus odores. Packs de 20, 40 e 80 pastilhas.',
  },
  {
    route: 'aerostep',
    title: 'AeroStep™ Pro: Sapatilhas de Plataforma Ultraligeiras — Kalenza Portugal',
    description: 'Calçado ortopédico respirável com amortecimento ergonómico e biqueira ampla. Tamanhos 36 a 41.',
  },
  {
    route: 'aurena',
    title: 'Auréna: Gorro Térmico 3 em 1 — Kalenza Portugal',
    description: 'Proteção térmica corta-vento que combina gorro, gola e proteção facial ergonómica em Preto, Bege e Cinzento Escuro.',
  },
  {
    route: 'beautynails',
    title: 'BeautyNails: Aplicadores Profissionais de Verniz — Kalenza Portugal',
    description: 'Canetas de verniz de alta precisão para manicure impecável sem manchas nem excessos.',
  },
  {
    route: 'bluecover',
    title: 'BlueCover: Lona Impermeável Reforçada — Kalenza Portugal',
    description: 'Proteção estanque de alta densidade com cantos reforçados e ilhós galvanizados em 4 medidas reais.',
  },
  {
    route: 'cutterpro',
    title: 'CutterPro: Cortador de Precisão para Berbequim — Kalenza Portugal',
    description: 'Adaptador de corte metálico com dupla roda para chapas, aço, cobre e alumínio.',
  },
  {
    route: 'airtire',
    title: 'AirTire: Válvulas de Monitorização da Pressão dos Pneus — Kalenza Portugal',
    description: 'Indicador visual imediato de pressão por código de cores com núcleo em cobre.',
  },
  {
    route: 'adaptatv',
    title: 'AdaptaTV: Cabo de Ligação Instantânea 4K 60 Hz — Kalenza Portugal',
    description: 'Transmissão direta do telemóvel para o televisor em Ultra HD 4K com carregamento simultâneo.',
  },

  // 9 Categorias
  {
    route: 'categoria/cozinha',
    title: 'Cozinha — Kalenza Portugal',
    description: 'Preparação rápida e funcional sem cabos nem complicações na bancada.',
  },
  {
    route: 'categoria/limpeza',
    title: 'Limpeza — Kalenza Portugal',
    description: 'Manutenção eficaz para eletrodomésticos durarem mais e funcionarem melhor.',
  },
  {
    route: 'categoria/calcado-ortopedico',
    title: 'Calçado Ortopédico — Kalenza Portugal',
    description: 'Amortecimento anatómico e leveza estrutural para longas caminhadas diárias.',
  },
  {
    route: 'categoria/cuidados-posturais',
    title: 'Cuidados Posturais — Kalenza Portugal',
    description: 'Proteção térmica e ergonomia pensadas para conforto prolongado no exterior.',
  },
  {
    route: 'categoria/maquilhagem',
    title: 'Maquilhagem — Kalenza Portugal',
    description: 'Precisão de salão em formato ergonómico para resultados limpos em casa.',
  },
  {
    route: 'categoria/jardinagem',
    title: 'Jardinagem — Kalenza Portugal',
    description: 'Materiais reforçados e impermeáveis para proteger equipamentos todo o ano.',
  },
  {
    route: 'categoria/bricolage',
    title: 'Bricolage — Kalenza Portugal',
    description: 'Acessórios de corte limpo que multiplicam a precisão das suas ferramentas.',
  },
  {
    route: 'categoria/para-o-seu-veiculo',
    title: 'Para o seu veículo — Kalenza Portugal',
    description: 'Monitorização mecânica imediata para conduzir com maior segurança.',
  },
  {
    route: 'categoria/tecnologia',
    title: 'Tecnologia — Kalenza Portugal',
    description: 'Ligação direta 4K e carregamento simultâneo sem adaptadores nem atrasos.',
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
