import { CATEGORIES } from '../data/products';
import { INFO_PAGES } from '../data/infoPages';
import { useRouter } from '../context/RouterContext';

export function Footer() {
  const { navigate, hrefFor } = useRouter();

  const handleLink = (event: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    event.preventDefault();
    navigate(to);
  };

  return (
    <footer className="border-t border-[var(--kz-hairline-strong)] bg-[#EAE6DA] text-[#11241E]">
      <div className="mx-auto max-w-[1380px] px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-10 border-b border-[var(--kz-hairline)] pb-12 lg:grid-cols-12 lg:gap-10">
          {/* Bloco 1 (5fr): Marca & Contacto */}
          <div className="lg:col-span-5">
            <a
              href={hrefFor('/')}
              onClick={(e) => handleLink(e, '/')}
              className="inline-flex min-h-11 items-center text-[#11241E]"
            >
              <span className="kz-display text-[1.45rem] font-medium leading-none tracking-[0.14em] uppercase">
                KALENZA
              </span>
            </a>
            <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-[#3D524B]">
              Objetos práticos de rigor para a casa, o jardim e o quotidiano em Portugal. Expedição rápida em 48–72 horas úteis com opção de pagamento na entrega.
            </p>
            <div className="mt-5 space-y-1.5 text-[13px]">
              <p className="kz-data font-medium text-[#7B1E32]">
                <a
                  href="mailto:suporte@kalenza-pt.com"
                  className="inline-flex min-h-11 items-center hover:underline underline-offset-4"
                >
                  suporte@kalenza-pt.com
                </a>
              </p>
              <p className="text-[#3D524B]">Lisboa, Portugal</p>
            </div>
          </div>

          {/* Bloco 2 (4fr): Índice de 10 Categorias (grid-cols-2) */}
          <div className="lg:col-span-4">
            <h2 className="kz-display text-[1.2rem] font-normal text-[#11241E]">
              Categorias
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-1 text-[13.5px]">
              {CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <a
                    href={hrefFor(`/categoria/${category.slug}`)}
                    onClick={(e) => handleLink(e, `/categoria/${category.slug}`)}
                    className="inline-flex min-h-11 items-center text-[#3D524B] transition-colors hover:text-[#7B1E32]"
                  >
                    {category.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Bloco 3 (3fr): 10 Páginas Legais e Apoio PT */}
          <div className="lg:col-span-3">
            <h2 className="kz-display text-[1.2rem] font-normal text-[#11241E]">
              Apoio e Informação Legal
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-y-0.5 text-[13.5px] sm:grid-cols-2 lg:grid-cols-1">
              {INFO_PAGES.map((page) => {
                const label =
                  page.slug === 'livro-de-reclamacoes'
                    ? 'Livro de Reclamações'
                    : page.slug === 'apoio-ao-cliente'
                      ? 'Apoio ao Cliente'
                      : page.title;
                return (
                  <li key={page.slug}>
                    <a
                      href={hrefFor(`/${page.slug}`)}
                      onClick={(e) => handleLink(e, `/${page.slug}`)}
                      className="inline-flex min-h-11 items-center text-[#3D524B] transition-colors hover:text-[#7B1E32]"
                    >
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 pt-8 text-[12px] text-[#3D524B] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Kalenza Portugal · Todos os direitos reservados.</p>
          <p className="kz-data">
            Pagamento na entrega · MB WAY · Multibanco · Portugal Continental e Ilhas
          </p>
        </div>
      </div>
    </footer>
  );
}
