import { CATEGORIES } from '../data/products';
import { useRouter } from '../context/RouterContext';

export function Footer() {
  const { navigate, hrefFor } = useRouter();

  const handleLink = (event: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    event.preventDefault();
    navigate(to);
  };

  return (
    <footer className="bg-[#141923] text-[#F6F5F0]">
      <div className="mx-auto max-w-[1380px] px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 border-b border-white/12 pb-14 md:grid-cols-2 lg:grid-cols-4">
          {/* Columna 1: Marca */}
          <div>
            <a
              href={hrefFor('/')}
              onClick={(e) => handleLink(e, '/')}
              className="inline-flex items-center gap-2 text-[#F6F5F0]"
            >
              <span className="font-editorial text-[1.75rem] font-normal leading-none tracking-[-0.03em]">
                kalenza
              </span>
              <span className="inline-block h-[6px] w-[6px] bg-[#93C5FD]" aria-hidden="true" />
            </a>
            <p className="mt-4 max-w-xs text-[13.5px] leading-relaxed text-white/70">
              Objetos práticos selecionados para a vida quotidiana em Portugal. Expedição rápida em 48–72 horas úteis com opção de pagamento na entrega.
            </p>
            <p className="mt-5 text-[12px] uppercase tracking-[0.14em] text-[#93C5FD]">
              info@kalenza-pt.com
            </p>
          </div>

          {/* Columna 2: Categorias */}
          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">
              Categorias
            </h2>
            <ul className="mt-4 space-y-2.5 text-[13.5px]">
              {CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <a
                    href={hrefFor(`/categoria/${category.slug}`)}
                    onClick={(e) => handleLink(e, `/categoria/${category.slug}`)}
                    className="text-white/80 transition-colors hover:text-[#93C5FD]"
                  >
                    {category.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 3: Apoio ao Cliente */}
          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">
              Apoio ao Cliente
            </h2>
            <ul className="mt-4 space-y-2.5 text-[13.5px]">
              <li>
                <a
                  href={hrefFor('/apoio-ao-cliente')}
                  onClick={(e) => handleLink(e, '/apoio-ao-cliente')}
                  className="text-white/80 transition-colors hover:text-[#93C5FD]"
                >
                  Apoio ao Cliente
                </a>
              </li>
              <li>
                <a
                  href={hrefFor('/envios-e-entregas')}
                  onClick={(e) => handleLink(e, '/envios-e-entregas')}
                  className="text-white/80 transition-colors hover:text-[#93C5FD]"
                >
                  Envios e Entregas
                </a>
              </li>
              <li>
                <a
                  href={hrefFor('/devolucoes-e-reembolsos')}
                  onClick={(e) => handleLink(e, '/devolucoes-e-reembolsos')}
                  className="text-white/80 transition-colors hover:text-[#93C5FD]"
                >
                  Devoluções e Reembolsos
                </a>
              </li>
              <li>
                <a
                  href={hrefFor('/garantias')}
                  onClick={(e) => handleLink(e, '/garantias')}
                  className="text-white/80 transition-colors hover:text-[#93C5FD]"
                >
                  Garantias (DL n.º 84/2021)
                </a>
              </li>
            </ul>
          </div>

          {/* Columna 4: Legal & Portugal */}
          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">
              Informação Legal
            </h2>
            <ul className="mt-4 space-y-2.5 text-[13.5px]">
              <li>
                <a
                  href={hrefFor('/termos-de-servico')}
                  onClick={(e) => handleLink(e, '/termos-de-servico')}
                  className="text-white/80 transition-colors hover:text-[#93C5FD]"
                >
                  Termos de Serviço
                </a>
              </li>
              <li>
                <a
                  href={hrefFor('/condicoes-gerais-de-contratacao')}
                  onClick={(e) => handleLink(e, '/condicoes-gerais-de-contratacao')}
                  className="text-white/80 transition-colors hover:text-[#93C5FD]"
                >
                  Condições Gerais de Contratação
                </a>
              </li>
              <li>
                <a
                  href={hrefFor('/politica-de-privacidade')}
                  onClick={(e) => handleLink(e, '/politica-de-privacidade')}
                  className="text-white/80 transition-colors hover:text-[#93C5FD]"
                >
                  Política de Privacidade
                </a>
              </li>
              <li>
                <a
                  href={hrefFor('/politica-de-cookies')}
                  onClick={(e) => handleLink(e, '/politica-de-cookies')}
                  className="text-white/80 transition-colors hover:text-[#93C5FD]"
                >
                  Política de Cookies
                </a>
              </li>
              <li>
                <a
                  href={hrefFor('/aviso-legal')}
                  onClick={(e) => handleLink(e, '/aviso-legal')}
                  className="text-white/80 transition-colors hover:text-[#93C5FD]"
                >
                  Aviso Legal
                </a>
              </li>
              <li>
                <a
                  href={hrefFor('/livro-de-reclamacoes')}
                  onClick={(e) => handleLink(e, '/livro-de-reclamacoes')}
                  className="text-white/80 transition-colors hover:text-[#93C5FD]"
                >
                  Livro de Reclamações Eletrónico
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 pt-8 text-[12px] text-white/55 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Kalenza Portugal · Todos os direitos reservados.</p>
          <p>Pagamento na entrega · MB WAY · Multibanco · Portugal Continental e Ilhas</p>
        </div>
      </div>
    </footer>
  );
}
