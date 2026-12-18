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
      <section className="border-b border-[var(--hairline)] bg-[#EDEBE3] py-12 lg:py-16">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="flex items-center gap-2 text-[12px] text-[var(--ink-muted)]">
            <a href={hrefFor('/')} onClick={(e) => handleLink(e, '/')} className="hover:text-[#1A3F7A]">
              Início
            </a>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-[var(--ink-primary)]">{category.name}</span>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1A3F7A]">
                Categoria · Portugal
              </p>
              <h1 className="font-editorial mt-2 text-[clamp(2.4rem,4.5vw,3.8rem)] font-normal leading-[1.02] tracking-[-0.03em] text-[var(--ink-primary)]">
                {category.name}
              </h1>
            </div>
            <p className="max-w-md text-[14.5px] leading-relaxed text-[var(--ink-muted)]">
              {category.description}
            </p>
          </div>

          {/* Strip de categorias */}
          <nav
            aria-label="Outras categorias"
            className="mt-8 flex flex-wrap gap-2 border-t border-[var(--hairline)] pt-5"
          >
            {CATEGORIES.map((cat) => {
              const active = cat.slug === slug;
              return (
                <a
                  key={cat.slug}
                  href={hrefFor(`/categoria/${cat.slug}`)}
                  onClick={(e) => handleLink(e, `/categoria/${cat.slug}`)}
                  aria-current={active ? 'page' : undefined}
                  className={`border px-3.5 py-1.5 text-[12px] font-medium transition-colors ${
                    active
                      ? 'border-[#1A3F7A] bg-[#1A3F7A] text-[#F6F5F0]'
                      : 'border-[var(--hairline)] bg-[#F6F5F0] text-[var(--ink-primary)] hover:border-[#1A3F7A]'
                  }`}
                >
                  {cat.name}
                </a>
              );
            })}
          </nav>
        </div>
      </section>

      <section className="border-b border-[var(--hairline)] bg-[#F6F5F0] py-14 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="mb-8 flex items-baseline justify-between border-b border-[var(--hairline)] pb-4">
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              Artigos disponíveis ({categoryProducts.length})
            </h2>
            <span className="text-[12.5px] text-[var(--ink-muted)]">
              Envio gratuito 48–72h úteis
            </span>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {categoryProducts.map((product) => (
              <ProductCard
                key={product.slug}
                product={product}
                eager
                onQuickAdded={onOpenCart}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F6F5F0] py-16">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="mb-8 border-b border-[var(--hairline)] pb-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1A3F7A]">
              Explore outras secções
            </p>
            <h2 className="font-editorial mt-1.5 text-[clamp(1.75rem,2.8vw,2.3rem)] font-normal tracking-[-0.02em] text-[var(--ink-primary)]">
              Outras propostas Kalenza
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {complementary.map((product) => (
              <ProductCard
                key={product.slug}
                product={product}
                onQuickAdded={onOpenCart}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
