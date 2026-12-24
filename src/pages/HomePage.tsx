import { useMemo, useState } from 'react';
import { ArrowRight, Star } from 'lucide-react';
import {
  CATEGORIES,
  HOME_FAQS,
  HOME_REVIEWS,
  PRODUCTS,
  getDiscountPercent,
  getProductBySlug,
  getProductsByCategory,
  type Product,
} from '../data/products';
import { useCart } from '../context/CartContext';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { useRouter } from '../context/RouterContext';
import { assetUrl, formatEUR } from '../utils/format';

interface HomePageProps {
  onOpenCart: () => void;
}

export function HomePage({ onOpenCart }: HomePageProps) {
  const { navigate, hrefFor } = useRouter();
  const { addItem } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<string>('todas');

  const heroProduct = getProductBySlug('byemold') ?? PRODUCTS[0];
  const protagonistProduct = getProductBySlug('amparo') ?? PRODUCTS[1] ?? PRODUCTS[0];
  const complementaryProducts = useMemo(
    () =>
      (['byemold', 'noel', 'mandaled']
        .map((slug) => getProductBySlug(slug))
        .filter(Boolean) as Product[]),
    []
  );

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'todas') return PRODUCTS;
    return getProductsByCategory(selectedCategory);
  }, [selectedCategory]);

  const handleLink = (event: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    event.preventDefault();
    navigate(to);
  };

  const quickAddProduct = (product: Product) => {
    const defaultPack = product.packs?.[0];
    const activePrice = defaultPack ? defaultPack.price : product.price;
    const activeRegular = defaultPack ? defaultPack.regularPrice : product.regularPrice;

    const defaultParts: string[] = [];
    if (product.variants?.colors?.[0]) {
      defaultParts.push(product.variants.colors[0].name);
    }
    if (product.variants?.sizes?.[0]) {
      defaultParts.push(`Tamanho ${product.variants.sizes[0]}`);
    }
    if (defaultPack) {
      defaultParts.push(defaultPack.label);
    }

    const variantLabel = defaultParts.length > 0 ? defaultParts.join(' · ') : undefined;

    addItem({
      id: `${product.slug}::${variantLabel ?? 'padrao'}`,
      slug: product.slug,
      title: product.shortTitle,
      price: activePrice,
      regularPrice: activeRegular,
      image: assetUrl(product.images[0]),
      variantLabel,
      quantity: 1,
    });
    onOpenCart();
  };

  const protagonistPack = protagonistProduct.packs?.[0];
  const protagonistPrice = protagonistPack ? protagonistPack.price : protagonistProduct.price;
  const protagonistRegular = protagonistPack
    ? protagonistPack.regularPrice
    : protagonistProduct.regularPrice;
  const protagonistDiscount = getDiscountPercent(protagonistPrice, protagonistRegular);

  return (
    <>
      {/* 1. Portada Editorial Monumental Full-Width (#F3F1EA) */}
      <section className="bg-[#F3F1EA] pt-8 pb-14 sm:pt-10 lg:pt-12 lg:pb-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-10">
          <h1 className="kz-display max-w-5xl text-[clamp(2.65rem,6.2vw,5.75rem)] font-normal leading-[0.95] tracking-[-0.032em] text-[#11241E]">
            Objetos de <em className="italic text-[#7B1E32]">rigor</em> para habitar melhor.
          </h1>

          {/* Linha de fólio lateralizada */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--kz-hairline)] pt-3.5 text-[12.5px] text-[#3D524B]">
            <span>Lisboa · Seleção Permanente</span>
            <span className="kz-data text-[#11241E]">17 Peças Curadas</span>
          </div>

          {/* Fotografia panorâmica + Bloco Flutuante Arquitectónico sólido #FAF9F5 */}
          <div className="relative mt-5">
            <div className="overflow-hidden border border-[var(--kz-hairline)] bg-[#EAE6DA]">
              <img
                src={assetUrl('/images/hero-editorial-16x9.jpg')}
                alt="Seleção editorial Kalenza — Objetos de rigor dispostos em ambiente arquitetónico em Portugal"
                width={1600}
                height={900}
                loading="eager"
                fetchPriority="high"
                className="aspect-[4/3] w-full object-cover sm:aspect-[16/9]"
              />
            </div>

            <div className="relative z-10 mx-4 -mt-6 border border-[var(--kz-hairline-strong)] bg-[#FAF9F5] p-5 shadow-[var(--kz-shadow-float)] lg:absolute lg:right-6 lg:bottom-6 lg:mx-0 lg:mt-0 lg:w-full lg:max-w-sm">
              <a
                href={hrefFor(`/${heroProduct.slug}`)}
                onClick={(e) => handleLink(e, `/${heroProduct.slug}`)}
                className="group flex items-center gap-4 border-b border-[var(--kz-hairline)] pb-4"
              >
                <img
                  src={assetUrl(heroProduct.images[0])}
                  alt={heroProduct.shortTitle}
                  width={64}
                  height={64}
                  className="h-16 w-16 shrink-0 border border-[var(--kz-hairline)] bg-[#F3F1EA] object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14.5px] font-medium text-[#11241E] group-hover:text-[#7B1E32]">
                    {heroProduct.shortTitle}
                  </p>
                  <p className="kz-data mt-1 text-[13.5px] font-medium text-[#7B1E32]">
                    {formatEUR(heroProduct.packs?.[0]?.price ?? heroProduct.price)}
                  </p>
                </div>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-[#3D524B] transition-transform group-hover:translate-x-0.5 group-hover:text-[#7B1E32]"
                  aria-hidden="true"
                />
              </a>

              <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                <a
                  href={hrefFor('/#catalogo')}
                  onClick={(e) => handleLink(e, '/#catalogo')}
                  className="kz-btn inline-flex min-h-11 items-center justify-center bg-[#7B1E32] px-5 text-[12px] font-medium uppercase tracking-[0.08em] text-[#FAF9F5] transition-colors hover:bg-[#5E1525]"
                >
                  <span>Explorar coleção</span>
                </a>

                <a
                  href={hrefFor('/envios-e-entregas')}
                  onClick={(e) => handleLink(e, '/envios-e-entregas')}
                  className="inline-flex min-h-11 items-center text-[12px] font-medium text-[#11241E] underline underline-offset-4 hover:text-[#7B1E32]"
                >
                  Pagamento na entrega · MB WAY
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Navegação Visual das 10 Categorias (#categorias, #F3F1EA) */}
      <section id="categorias" className="border-t border-[var(--kz-hairline)] bg-[#F3F1EA] py-14 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-10">
          <Reveal className="mb-8 flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--kz-hairline)] pb-5">
            <h2 className="kz-display text-[clamp(1.9rem,3.4vw,2.85rem)] font-normal leading-tight tracking-[-0.025em] text-[#11241E]">
              Explorar por divisão
            </h2>
            <span className="kz-data text-[12px] text-[#3D524B]">
              10 divisões · Portugal
            </span>
          </Reveal>

          {/* Desktop (>=1024px): Grelha Arquitectónica 5x2 unida por filetes 1px contínuos */}
          <div className="hidden gap-px border border-[var(--kz-hairline)] bg-[var(--kz-hairline)] lg:grid lg:grid-cols-5">
            {CATEGORIES.map((category) => {
              const count = getProductsByCategory(category.slug).length;
              return (
                <a
                  key={category.slug}
                  href={hrefFor(`/categoria/${category.slug}`)}
                  onClick={(e) => handleLink(e, `/categoria/${category.slug}`)}
                  className="group flex flex-col justify-between gap-4 bg-[#F3F1EA] p-5 transition-colors hover:bg-[#EAE6DA]"
                >
                  <div className="aspect-square w-full overflow-hidden border border-[var(--kz-hairline)] bg-[#FAF9F5]">
                    <img
                      src={assetUrl(category.image)}
                      alt={category.name}
                      width={320}
                      height={320}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div>
                    <p className="kz-display text-[1.15rem] font-normal leading-snug text-[#11241E] group-hover:text-[#7B1E32]">
                      {category.name}
                    </p>
                    <div className="mt-2 flex items-center justify-between border-t border-[var(--kz-hairline)] pt-2">
                      <span className="kz-data text-[11.5px] text-[#3D524B]">
                        {count} {count === 1 ? 'peça' : 'peças'}
                      </span>
                      <ArrowRight
                        className="h-3.5 w-3.5 text-[#3D524B] transition-transform group-hover:translate-x-0.5 group-hover:text-[#7B1E32]"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </a>
              );
            })}
          </div>

          {/* Móvil / Tablet (<1024px): Strip Horizontal Editorial (~2.2 visíveis) */}
          <div className="kz-strip-scroll -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:-mx-8 sm:px-8 lg:hidden">
            {CATEGORIES.map((category) => {
              const count = getProductsByCategory(category.slug).length;
              return (
                <a
                  key={category.slug}
                  href={hrefFor(`/categoria/${category.slug}`)}
                  onClick={(e) => handleLink(e, `/categoria/${category.slug}`)}
                  className="group flex w-[43vw] shrink-0 snap-start flex-col justify-between gap-3 border border-[var(--kz-hairline)] bg-[#FAF9F5] p-3 sm:w-[30vw]"
                >
                  <div className="aspect-square w-full overflow-hidden border border-[var(--kz-hairline)] bg-[#F3F1EA]">
                    <img
                      src={assetUrl(category.image)}
                      alt={category.name}
                      width={260}
                      height={260}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="kz-display text-[1rem] leading-tight text-[#11241E]">
                      {category.name}
                    </p>
                    <div className="mt-1.5 flex items-center justify-between text-[11px] text-[#3D524B]">
                      <span className="kz-data">
                        {count} {count === 1 ? 'peça' : 'peças'}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#7B1E32]" aria-hidden="true" />
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Escaparate de Coleção Assimétrico (#catalogo, #F3F1EA) */}
      <section id="catalogo" className="border-t border-[var(--kz-hairline)] bg-[#F3F1EA] py-14 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-10">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="kz-display text-[clamp(1.9rem,3.4vw,2.85rem)] font-normal leading-tight tracking-[-0.025em] text-[#11241E]">
              Coleção completa
            </h2>
            <p className="max-w-sm text-[13.5px] text-[#3D524B]">
              IVA incluído, packs transparentes e envio direto para Portugal Continental e Ilhas.
            </p>
          </Reveal>

          {/* Barra Horizontal de Filtros */}
          <div
            role="tablist"
            aria-label="Filtrar coleção por categoria"
            className="kz-strip-scroll mt-6 flex items-center gap-1 overflow-x-auto border-b border-[var(--kz-hairline)]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'todas'}
              onClick={() => setSelectedCategory('todas')}
              className={`min-h-11 shrink-0 cursor-pointer border-b-2 px-3.5 text-[13px] whitespace-nowrap transition-colors ${
                selectedCategory === 'todas'
                  ? 'border-[#7B1E32] font-semibold text-[#11241E]'
                  : 'border-transparent text-[#3D524B] hover:text-[#11241E]'
              }`}
            >
              Todas ({PRODUCTS.length})
            </button>

            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`min-h-11 shrink-0 cursor-pointer border-b-2 px-3.5 text-[13px] whitespace-nowrap transition-colors ${
                    active
                      ? 'border-[#7B1E32] font-semibold text-[#11241E]'
                      : 'border-transparent text-[#3D524B] hover:text-[#11241E]'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>

          {/* Bloco Assimétrico de Abertura (quando filtro === 'todas') */}
          {selectedCategory === 'todas' && (
            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
              {/* Esquerda (7 cols): Produto Protagonista Grande 1:1 */}
              <article className="flex flex-col justify-between border border-[var(--kz-hairline)] bg-[#FAF9F5] p-5 sm:p-8 lg:col-span-7">
                <a
                  href={hrefFor(`/${protagonistProduct.slug}`)}
                  onClick={(e) => handleLink(e, `/${protagonistProduct.slug}`)}
                  className="mx-auto block aspect-square w-full max-w-[500px] overflow-hidden border border-[var(--kz-hairline)] bg-[#F3F1EA]"
                >
                  <Reveal className="h-full">
                    <img
                      src={assetUrl(protagonistProduct.images[0])}
                      alt={protagonistProduct.title}
                      width={640}
                      height={640}
                      loading="eager"
                      className="h-full w-full object-cover"
                    />
                  </Reveal>
                </a>

                <div className="mt-6 border-t border-[var(--kz-hairline)] pt-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-[12px] font-medium text-[#3D524B]">
                      {protagonistProduct.categoryName}
                    </span>
                    {protagonistDiscount > 0 && (
                      <span className="kz-data text-[12px] font-medium text-[#7B1E32]">
                        −{protagonistDiscount}%
                      </span>
                    )}
                  </div>

                  <h3 className="kz-display mt-1.5 text-[clamp(1.5rem,2.4vw,2.1rem)] font-normal leading-tight text-[#11241E]">
                    <a
                      href={hrefFor(`/${protagonistProduct.slug}`)}
                      onClick={(e) => handleLink(e, `/${protagonistProduct.slug}`)}
                      className="hover:text-[#7B1E32]"
                    >
                      {protagonistProduct.title}
                    </a>
                  </h3>

                  <p className="mt-2.5 max-w-xl text-[14.5px] leading-relaxed text-[#3D524B]">
                    {protagonistProduct.subtitle}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                    <div className="kz-data flex items-baseline gap-2.5">
                      <span className="text-[1.35rem] font-medium text-[#11241E]">
                        {formatEUR(protagonistPrice)}
                      </span>
                      {protagonistRegular > protagonistPrice && (
                        <span className="text-[13.5px] text-[#3D524B] line-through">
                          {formatEUR(protagonistRegular)}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => quickAddProduct(protagonistProduct)}
                        className="kz-btn min-h-11 cursor-pointer bg-[#7B1E32] px-6 text-[12.5px] font-medium uppercase tracking-[0.08em] text-[#FAF9F5] transition-colors hover:bg-[#5E1525]"
                      >
                        <span>Adicionar ao cesto</span>
                      </button>

                      <a
                        href={hrefFor(`/${protagonistProduct.slug}`)}
                        onClick={(e) => handleLink(e, `/${protagonistProduct.slug}`)}
                        className="inline-flex min-h-11 items-center gap-1.5 px-2 text-[13px] font-medium text-[#11241E] underline underline-offset-4 hover:text-[#7B1E32]"
                      >
                        <span>Ver detalhes</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>

              {/* Direita (5 cols): 3 peças complementares empilhadas com filete 1px */}
              <div className="flex flex-col divide-y divide-[var(--kz-hairline)] border border-[var(--kz-hairline)] bg-[#FAF9F5] lg:col-span-5">
                {complementaryProducts.map((item, index) => {
                  const pack = item.packs?.[0];
                  const price = pack ? pack.price : item.price;
                  const regular = pack ? pack.regularPrice : item.regularPrice;
                  const discount = getDiscountPercent(price, regular);

                  return (
                    <article
                      key={item.slug}
                      className="flex flex-1 items-center justify-between gap-4 p-5"
                    >
                      <div className="flex min-w-0 items-center gap-4">
                        <a
                          href={hrefFor(`/${item.slug}`)}
                          onClick={(e) => handleLink(e, `/${item.slug}`)}
                          className="h-24 w-24 shrink-0 overflow-hidden border border-[var(--kz-hairline)] bg-[#F3F1EA]"
                        >
                          <Reveal className="h-full" staggerIndex={index}>
                            <img
                              src={assetUrl(item.images[0])}
                              alt={item.shortTitle}
                              width={96}
                              height={96}
                              loading="eager"
                              className="h-full w-full object-cover"
                            />
                          </Reveal>
                        </a>

                        <div className="min-w-0">
                          <span className="block text-[11.5px] text-[#3D524B]">
                            {item.categoryName}
                          </span>
                          <h3 className="kz-display mt-0.5 text-[1.15rem] font-normal leading-snug text-[#11241E]">
                            <a
                              href={hrefFor(`/${item.slug}`)}
                              onClick={(e) => handleLink(e, `/${item.slug}`)}
                              className="hover:text-[#7B1E32]"
                            >
                              {item.shortTitle}
                            </a>
                          </h3>
                          <div className="kz-data mt-1.5 flex flex-wrap items-baseline gap-2">
                            <span className="text-[14px] font-medium text-[#11241E]">
                              {formatEUR(price)}
                            </span>
                            {discount > 0 && (
                              <span className="text-[11.5px] text-[#7B1E32]">−{discount}%</span>
                            )}
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => quickAddProduct(item)}
                        className="kz-btn min-h-11 min-w-11 shrink-0 cursor-pointer border border-[#11241E] bg-[#F3F1EA] px-3.5 text-[11.5px] font-medium uppercase tracking-[0.06em] text-[#11241E] transition-colors hover:border-[#7B1E32] hover:bg-[#7B1E32] hover:text-[#FAF9F5]"
                        aria-label={`Adicionar ${item.shortTitle} ao cesto`}
                      >
                        <span>+ Cesto</span>
                      </button>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {/* Grelha Filtrável 1:1 */}
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 md:grid-cols-3 lg:grid-cols-4">
            {filteredProducts.map((product, index) => (
              <ProductCard
                key={product.slug}
                product={product}
                eager={index < 4}
                staggerIndex={index}
                onQuickAdded={onOpenCart}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Sala Escura de Manifiesto & Confiança (.kz-dark-room bg-[#11241E] full-bleed) */}
      <section id="confianca" className="kz-dark-room bg-[#11241E] py-20 text-[#F3F1EA] lg:py-28">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-10">
          <Reveal>
            <h2 className="kz-display max-w-4xl text-[clamp(2rem,4.4vw,3.75rem)] font-normal leading-[1.06] tracking-[-0.028em] text-[#F3F1EA]">
              Compra direta sem fricção. Pague apenas{' '}
              <em className="italic text-[#DFAD52]">quando recebe em mãos.</em>
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[var(--kz-dark-hairline)] pt-10 md:grid-cols-3 md:gap-0">
            <div className="md:pr-10">
              <h3 className="kz-display text-[1.45rem] font-normal text-[#F3F1EA]">
                Pagamento na entrega · MB WAY · Multibanco
              </h3>
              <p className="kz-body mt-3 text-[14.5px] leading-relaxed">
                Encomende hoje e pague diretamente ao estafeta no momento da entrega em sua casa, ou conclua por MB WAY e Multibanco sem comissões ocultas.
              </p>
            </div>

            <div className="border-t border-[var(--kz-dark-hairline)] pt-8 md:border-t-0 md:border-l md:px-10 md:pt-0">
              <h3 className="kz-display text-[1.45rem] font-normal text-[#F3F1EA]">
                Envio gratuito 48–72 h
              </h3>
              <p className="kz-body mt-3 text-[14.5px] leading-relaxed">
                Expedição direta para Portugal Continental entre 48 e 72 horas úteis sem custos adicionais, ou Envio Expresso em 24–48 horas por 1,99 €.
              </p>
            </div>

            <div className="border-t border-[var(--kz-dark-hairline)] pt-8 md:border-t-0 md:border-l md:pl-10 md:pt-0">
              <h3 className="kz-display text-[1.45rem] font-normal text-[#F3F1EA]">
                Garantia de 3 anos & Apoio direto
              </h3>
              <p className="kz-body mt-3 text-[14.5px] leading-relaxed">
                Direito de livre resolução durante 14 dias e garantia legal de conformidade de 3 anos ao abrigo do Decreto-Lei n.º 84/2021.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5A. Avaliações de clientes em Portugal (#EAE6DA) */}
      <section className="border-b border-[var(--kz-hairline)] bg-[#EAE6DA] py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-10">
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[var(--kz-hairline)] pb-5 sm:flex-row sm:items-end">
            <h2 className="kz-display text-[clamp(1.85rem,3vw,2.6rem)] font-normal tracking-[-0.02em] text-[#11241E]">
              Avaliações de clientes em Portugal
            </h2>
            <p className="kz-data text-[12.5px] font-medium text-[#3D524B]">
              4,9 / 5 · +10.000 encomendas entregues
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {HOME_REVIEWS.map((review) => (
              <article
                key={review.author}
                className="border-t border-[var(--kz-hairline)] pt-5"
              >
                <div
                  className="flex items-center gap-1 text-[#7B1E32]"
                  aria-label={`${review.rating} de 5 estrelas`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-3 text-[14.5px] leading-relaxed text-[#11241E]">
                  “{review.comment}”
                </p>
                <div className="mt-4 text-[12.5px] text-[#3D524B]">
                  <span className="font-semibold text-[#11241E]">{review.author}</span> ·{' '}
                  {review.city} — {review.date}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5B. Perguntas Frequentes (#F3F1EA) */}
      <section className="bg-[#F3F1EA] py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="kz-display text-[clamp(1.85rem,3vw,2.6rem)] font-normal leading-tight tracking-[-0.02em] text-[#11241E]">
                Perguntas Frequentes
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed text-[#3D524B]">
                Precisa de assistência adicional? Visite a página de{' '}
                <a
                  href={hrefFor('/apoio-ao-cliente')}
                  onClick={(e) => handleLink(e, '/apoio-ao-cliente')}
                  className="inline-flex min-h-11 items-center text-[#7B1E32] underline underline-offset-4"
                >
                  Apoio ao Cliente
                </a>
                .
              </p>
            </div>

            <div className="border-t border-[var(--kz-hairline)] lg:col-span-8">
              {HOME_FAQS.map((faq) => (
                <details key={faq.question} className="kz-accordion">
                  <summary className="text-[15.5px]">{faq.question}</summary>
                  <div className="pb-5 pr-8 text-[14px] leading-relaxed text-[#3D524B]">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
