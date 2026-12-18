import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { useRouter } from '../context/RouterContext';

interface NotFoundPageProps {
  onOpenCart: () => void;
}

export function NotFoundPage({ onOpenCart }: NotFoundPageProps) {
  const { navigate, hrefFor } = useRouter();

  const handleLink = (event: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    event.preventDefault();
    navigate(to);
  };

  return (
    <section className="bg-[#F6F5F0] py-16 lg:py-24">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div className="border-b border-[var(--hairline)] pb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1A3F7A]">
            Erro 404
          </p>
          <h1 className="font-editorial mt-3 text-[clamp(2.4rem,4.6vw,4rem)] font-normal leading-tight tracking-[-0.03em] text-[var(--ink-primary)]">
            A página solicitada não foi encontrada.
          </h1>
          <p className="mt-4 max-w-lg text-[15px] text-[var(--ink-muted)]">
            O endereço pode ter sido alterado ou já não se encontra disponível. Regresse à página inicial ou explore os artigos em destaque abaixo.
          </p>

          <div className="mt-7 flex flex-wrap gap-4">
            <a
              href={hrefFor('/')}
              onClick={(e) => handleLink(e, '/')}
              className="rounded-[2px] bg-[#1A3F7A] px-6 py-3 text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#F6F5F0] transition-colors hover:bg-[#132F5C]"
            >
              Regressar ao início
            </a>
            <a
              href={hrefFor('/apoio-ao-cliente')}
              onClick={(e) => handleLink(e, '/apoio-ao-cliente')}
              className="rounded-[2px] border border-[#141923] px-6 py-3 text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[var(--ink-primary)] transition-colors hover:bg-[#141923] hover:text-[#F6F5F0]"
            >
              Apoio ao Cliente
            </a>
          </div>
        </div>

        <div className="pt-12">
          <h2 className="font-editorial mb-8 text-2xl font-normal text-[var(--ink-primary)]">
            Seleção Kalenza
          </h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {PRODUCTS.slice(0, 4).map((product) => (
              <ProductCard
                key={product.slug}
                product={product}
                onQuickAdded={onOpenCart}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
