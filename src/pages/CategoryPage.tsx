import { CATEGORIES, PRODUCTS, getCategoryBySlug, getProductsByCategory } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { useRouter } from '../context/RouterContext';

interface CategoryPageProps {
  slug: string;
  onOpenCart: () => void;
}

export function CategoryPage({ slug, onOpenCart }: CategoryPageProps) {
  const { navigate, hrefFor } = useRouter();
  const category = getCategoryBySlug(slug);

  if (!category) return null;

  const categoryProducts = getProductsByCategory(slug);
  const complementary = PRODUCTS.filter((p) => p.categorySlug !== slug).slice(0, 4);

  const handleLink = (event: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    event.preventDefault();
    navigate(to);
  };

  return (
    <>
      <section className="border-b border-[var(--kz-hairline)] bg-[#EAE6DA] py-10 lg:py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-10">
          <div className="flex items-center gap-2 text-[12.5px] text-[#3D524B]">
            <a
              href={hrefFor('/')}
              onClick={(e) => handleLink(e, '/')}
              className="inline-flex min-h-11 items-center hover:text-[#7B1E32]"
            >
              Início
            </a>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-[#11241E]">{category.name}</span>
          </div>

          <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h1 className="kz-display text-[clamp(2.4rem,4.5vw,3.8rem)] font-normal leading-[1.02] tracking-[-0.03em] text-[#11241E]">
              {category.name}
            </h1>
            <p className="max-w-md text-[14.5px] leading-relaxed text-[#3D524B]">
              {category.description}
            </p>
          </div>

          {/* Strip de categorias */}
          <nav
            aria-label="Outras categorias"
            className="mt-8 flex flex-wrap gap-2 border-t border-[var(--kz-hairline)] pt-5"
          >
            {CATEGORIES.map((cat) => {
              const active = cat.slug === slug;
              return (
                <a
                  key={cat.slug}
                  href={hrefFor(`/categoria/${cat.slug}`)}
                  onClick={(e) => handleLink(e, `/categoria/${cat.slug}`)}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex min-h-11 items-center border px-4 text-[12.5px] font-medium transition-colors ${
                    active
                      ? 'border-[#7B1E32] bg-[#7B1E32] text-[#FAF9F5]'
                      : 'border-[var(--kz-hairline-strong)] bg-[#FAF9F5] text-[#11241E] hover:border-[#7B1E32] hover:text-[#7B1E32]'
                  }`}
                >
                  {cat.name}
                </a>
              );
            })}
          </nav>
        </div>
      </section>

      <section className="border-b border-[var(--kz-hairline)] bg-[#F3F1EA] py-14 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-10">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--kz-hairline)] pb-4">
            <h2 className="kz-display text-[clamp(1.6rem,2.6vw,2.1rem)] font-normal tracking-[-0.02em] text-[#11241E]">
              Artigos disponíveis ({categoryProducts.length})
            </h2>
            <span className="kz-data text-[12px] text-[#3D524B]">
              Envio gratuito 48–72 h úteis
            </span>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
            {categoryProducts.map((product, index) => (
              <ProductCard
                key={product.slug}
                product={product}
                eager
                staggerIndex={index}
                onQuickAdded={onOpenCart}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F3F1EA] py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-10">
          <div className="mb-8 border-b border-[var(--kz-hairline)] pb-4">
            <h2 className="kz-display text-[clamp(1.75rem,2.8vw,2.3rem)] font-normal tracking-[-0.02em] text-[#11241E]">
              Outras propostas Kalenza
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
            {complementary.map((product, index) => (
              <ProductCard
                key={product.slug}
                product={product}
                staggerIndex={index}
                onQuickAdded={onOpenCart}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
