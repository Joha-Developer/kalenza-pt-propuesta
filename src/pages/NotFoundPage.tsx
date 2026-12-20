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
    <section className="bg-[#F3F1EA] py-16 lg:py-24">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-10">
        <div className="border-b border-[var(--kz-hairline)] pb-12">
          <h1 className="kz-display text-[clamp(2.4rem,4.6vw,4rem)] font-normal leading-tight tracking-[-0.03em] text-[#11241E]">
            A página solicitada não foi encontrada.
          </h1>
          <p className="mt-4 max-w-lg text-[15px] text-[#3D524B]">
            O endereço pode ter sido alterado ou já não se encontra disponível. Regresse à página inicial ou explore a seleção Kalenza abaixo.
          </p>

          <div className="mt-7 flex flex-wrap gap-4">
            <a
              href={hrefFor('/')}
              onClick={(e) => handleLink(e, '/')}
              className="kz-btn inline-flex min-h-11 items-center justify-center bg-[#7B1E32] px-6 text-[12.5px] font-medium uppercase tracking-[0.08em] text-[#FAF9F5] transition-colors hover:bg-[#5E1525]"
            >
              <span>Regressar ao início</span>
            </a>
            <a
              href={hrefFor('/apoio-ao-cliente')}
              onClick={(e) => handleLink(e, '/apoio-ao-cliente')}
              className="kz-btn inline-flex min-h-11 items-center justify-center border border-[#11241E] bg-[#FAF9F5] px-6 text-[12.5px] font-medium uppercase tracking-[0.08em] text-[#11241E] transition-colors hover:bg-[#11241E] hover:text-[#FAF9F5]"
            >
              <span>Apoio ao Cliente</span>
            </a>
          </div>
        </div>

        <div className="pt-12">
          <h2 className="kz-display mb-8 text-2xl font-normal text-[#11241E]">
            Seleção Kalenza
          </h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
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
