import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Star, Truck } from 'lucide-react';
import {
  PRODUCTS,
  getDiscountPercent,
  getProductBySlug,
  type Product,
} from '../data/products';
import { useCart } from '../context/CartContext';
import { useRouter } from '../context/RouterContext';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import type { DirectCheckoutItem } from '../components/CodOrderModal';
import { assetUrl, formatEUR, getPortugalShippingTimeline } from '../utils/format';

interface ProductPageProps {
  slug: string;
  onOpenCart: () => void;
  onDirectOrder: (item: DirectCheckoutItem) => void;
}

export function ProductPage({ slug, onOpenCart, onDirectOrder }: ProductPageProps) {
  const product = getProductBySlug(slug);
  const { navigate, hrefFor } = useRouter();

  if (!product) {
    return null;
  }

  return (
    <ProductPageContent
      key={product.slug}
      product={product}
      onOpenCart={onOpenCart}
      onDirectOrder={onDirectOrder}
      navigate={navigate}
      hrefFor={hrefFor}
    />
  );
}

interface ProductPageContentProps {
  product: Product;
  onOpenCart: () => void;
  onDirectOrder: (item: DirectCheckoutItem) => void;
  navigate: (to: string) => void;
  hrefFor: (to: string) => string;
}

function ProductPageContent({
  product,
  onOpenCart,
  onDirectOrder,
  navigate,
  hrefFor,
}: ProductPageContentProps) {
  const { addItem } = useCart();
  const galleryRef = useRef<HTMLDivElement | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState<string>(
    product.variants?.colors?.[0]?.name ?? ''
  );
  const [selectedSize, setSelectedSize] = useState<string>(
    product.variants?.sizes?.[0] ?? ''
  );
  const [selectedPackIndex, setSelectedPackIndex] = useState(0);

  useEffect(() => {
    setActiveImageIndex(0);
    setSelectedColor(product.variants?.colors?.[0]?.name ?? '');
    setSelectedSize(product.variants?.sizes?.[0] ?? '');
    setSelectedPackIndex(0);
    if (galleryRef.current) {
      galleryRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  }, [product]);

  const activePack = product.packs?.[selectedPackIndex];
  const currentPrice = activePack ? activePack.price : product.price;
  const currentRegular = activePack ? activePack.regularPrice : product.regularPrice;
  const discountPercent = getDiscountPercent(currentPrice, currentRegular);
  const savings = Math.max(0, currentRegular - currentPrice);

  const timeline = getPortugalShippingTimeline('standard');

  const variantLabel = useMemo(() => {
    const parts: string[] = [];
    if (selectedColor) parts.push(selectedColor);
    if (selectedSize) parts.push(`Tamanho ${selectedSize}`);
    if (activePack) parts.push(activePack.label);
    return parts.length > 0 ? parts.join(' · ') : undefined;
  }, [selectedColor, selectedSize, activePack]);

  const relatedProducts = useMemo(() => {
    const sameCategory = PRODUCTS.filter(
      (p) => p.slug !== product.slug && p.categorySlug === product.categorySlug
    );
    const others = PRODUCTS.filter(
      (p) => p.slug !== product.slug && p.categorySlug !== product.categorySlug
    );
    return [...sameCategory, ...others].slice(0, 4);
  }, [product]);

  const scrollToSlide = (index: number) => {
    const clamped = Math.max(0, Math.min(product.images.length - 1, index));
    setActiveImageIndex(clamped);
    const container = galleryRef.current;
    if (container) {
      container.scrollTo({
        left: clamped * container.clientWidth,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      });
    }
  };

  const handleGalleryScroll = () => {
    const container = galleryRef.current;
    if (!container || container.clientWidth === 0) return;
    const nextIndex = Math.round(container.scrollLeft / container.clientWidth);
    if (nextIndex !== activeImageIndex && nextIndex >= 0 && nextIndex < product.images.length) {
      setActiveImageIndex(nextIndex);
    }
  };

  const buildOrderPayload = (): DirectCheckoutItem => ({
    id: `${product.slug}::${variantLabel ?? 'padrao'}`,
    slug: product.slug,
    title: product.shortTitle,
    price: currentPrice,
    image: assetUrl(product.images[0]),
    variantLabel,
    quantity: 1,
  });

  const handleAddToCart = () => {
    const payload = buildOrderPayload();
    addItem({
      ...payload,
      regularPrice: currentRegular,
    });
    onOpenCart();
  };

  const handleDirectCod = () => {
    onDirectOrder(buildOrderPayload());
  };

  const handleNav = (event: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    event.preventDefault();
    navigate(to);
  };

  return (
    <>
      {/* Breadcrumb */}
      <div className="border-b border-[var(--kz-hairline)] bg-[#F3F1EA]">
        <div className="mx-auto flex max-w-[1380px] items-center gap-2 px-4 py-1 text-[12.5px] text-[#3D524B] sm:px-8 lg:px-10">
          <a
            href={hrefFor('/')}
            onClick={(e) => handleNav(e, '/')}
            className="inline-flex min-h-11 items-center hover:text-[#7B1E32]"
          >
            Início
          </a>
          <span aria-hidden="true">/</span>
          <a
            href={hrefFor(`/categoria/${product.categorySlug}`)}
            onClick={(e) => handleNav(e, `/categoria/${product.categorySlug}`)}
            className="inline-flex min-h-11 items-center hover:text-[#7B1E32]"
          >
            {product.categoryName}
          </a>
          <span aria-hidden="true">/</span>
          <span className="truncate font-medium text-[#11241E]">
            {product.shortTitle}
          </span>
        </div>
      </div>

      {/* Zona 1 (#F3F1EA, 7 / 5) */}
      <section className="border-b border-[var(--kz-hairline)] bg-[#F3F1EA] py-8 lg:py-14">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:items-start lg:gap-12 lg:px-10">
          {/* Esquerda (7 cols): Galeria 1:1 */}
          <div className="min-w-0 lg:sticky lg:top-24 lg:col-span-7">
            {/* Desktop: Tira vertical de miniaturas 68x68px à esquerda + Visor 1:1 */}
            <div className="hidden gap-4 lg:flex lg:items-start">
              <div className="flex w-[68px] shrink-0 flex-col gap-2.5">
                {product.images.map((img, idx) => {
                  const isSelected = idx === activeImageIndex;
                  return (
                    <button
                      key={img}
                      type="button"
                      onClick={() => setActiveImageIndex(idx)}
                      aria-label={`Ver imagem ${idx + 1} de ${product.shortTitle}`}
                      aria-current={isSelected ? 'true' : undefined}
                      className={`h-[68px] w-[68px] cursor-pointer overflow-hidden border bg-[#FAF9F5] transition-opacity ${
                        isSelected
                          ? 'border-2 border-[#7B1E32] opacity-100'
                          : 'border-[var(--kz-hairline)] opacity-65 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={assetUrl(img)}
                        alt=""
                        width={68}
                        height={68}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>

              <div className="relative flex-1 border border-[var(--kz-hairline)] bg-[#FAF9F5]">
                <div className="aspect-square w-full overflow-hidden">
                  <img
                    src={assetUrl(product.images[activeImageIndex] ?? product.images[0])}
                    alt={`${product.title} — imagem ${activeImageIndex + 1}`}
                    width={880}
                    height={880}
                    loading="eager"
                    fetchPriority="high"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="absolute right-4 bottom-4 flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setActiveImageIndex((prev) => Math.max(0, prev - 1))}
                    disabled={activeImageIndex === 0}
                    aria-label="Imagem anterior"
                    className="flex h-11 w-11 cursor-pointer items-center justify-center border border-[var(--kz-hairline-strong)] bg-[#FAF9F5] text-[#11241E] transition-colors hover:border-[#7B1E32] hover:text-[#7B1E32] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImageIndex((prev) => Math.min(product.images.length - 1, prev + 1))
                    }
                    disabled={activeImageIndex === product.images.length - 1}
                    aria-label="Imagem seguinte"
                    className="flex h-11 w-11 cursor-pointer items-center justify-center border border-[var(--kz-hairline-strong)] bg-[#FAF9F5] text-[#11241E] transition-colors hover:border-[#7B1E32] hover:text-[#7B1E32] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Móvel / Tablet: Carrossel scroll-snap + contador tabular 01 / 05 + pontos */}
            <div className="min-w-0 lg:hidden">
              <div className="relative border border-[var(--kz-hairline)] bg-[#FAF9F5]">
                <div
                  ref={galleryRef}
                  onScroll={handleGalleryScroll}
                  className="snap-gallery aspect-square w-full"
                  data-lenis-prevent-horizontal
                  aria-label={`Galeria de imagens de ${product.shortTitle}`}
                >
                  {product.images.map((img, idx) => (
                    <div key={img} className="snap-gallery-slide h-full w-full">
                      <img
                        src={assetUrl(img)}
                        alt={`${product.title} — imagem ${idx + 1}`}
                        width={720}
                        height={720}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        fetchPriority={idx === 0 ? 'high' : 'auto'}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ))}
                </div>

                {/* Contador Tabular 01 / 05 */}
                <div className="kz-data pointer-events-none absolute bottom-3 left-3 border border-[var(--kz-hairline)] bg-[#FAF9F5] px-2.5 py-1 text-[11.5px] font-medium text-[#11241E]">
                  {String(activeImageIndex + 1).padStart(2, '0')} /{' '}
                  {String(product.images.length).padStart(2, '0')}
                </div>

                {/* Controlos Prev / Next 44x44 */}
                <div className="absolute right-3 bottom-3 flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => scrollToSlide(activeImageIndex - 1)}
                    disabled={activeImageIndex === 0}
                    aria-label="Imagem anterior"
                    className="flex h-11 w-11 cursor-pointer items-center justify-center border border-[var(--kz-hairline-strong)] bg-[#FAF9F5] text-[#11241E] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSlide(activeImageIndex + 1)}
                    disabled={activeImageIndex === product.images.length - 1}
                    aria-label="Imagem seguinte"
                    className="flex h-11 w-11 cursor-pointer items-center justify-center border border-[var(--kz-hairline-strong)] bg-[#FAF9F5] text-[#11241E] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Pontos indicadores */}
              <div className="mt-2 flex flex-wrap items-center justify-center gap-1">
                {product.images.map((img, idx) => {
                  const selected = idx === activeImageIndex;
                  return (
                    <button
                      key={img}
                      type="button"
                      onClick={() => scrollToSlide(idx)}
                      aria-label={`Ir para imagem ${idx + 1}`}
                      aria-current={selected ? 'true' : undefined}
                      className="flex h-11 w-8 cursor-pointer items-center justify-center"
                    >
                      <span
                        className={`block h-2 motion-safe:transition-[width,background-color] ${
                          selected ? 'w-5 bg-[#7B1E32]' : 'w-2 bg-[#11241E]/25'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Direita (5 cols): Buy Box em ordem estrita (sem eyebrow acima de H1) */}
          <div className="lg:col-span-5">
            <h1 className="kz-display text-[clamp(2.05rem,3.4vw,2.9rem)] font-normal leading-[1.06] tracking-[-0.025em] text-[#11241E]">
              {product.title}
            </h1>

            {/* Rating */}
            <div className="mt-3 flex flex-wrap items-center gap-2.5 text-[13px]">
              <div className="flex items-center gap-0.5 text-[#7B1E32]" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <span className="kz-data font-medium text-[#11241E]">
                {product.rating.toFixed(1).replace('.', ',')}
              </span>
              <span className="text-[#3D524B]">
                ({product.reviewsCount.toLocaleString('pt-PT')} avaliações verificadas)
              </span>
            </div>

            {/* Preço .kz-data + Poupança #7B1E32 */}
            <div className="kz-data mt-5 flex flex-wrap items-baseline gap-3 border-y border-[var(--kz-hairline)] py-4">
              <span className="text-[1.9rem] font-medium leading-none tracking-tight text-[#11241E]">
                {formatEUR(currentPrice)}
              </span>
              {currentRegular > currentPrice && (
                <>
                  <span className="text-[1.05rem] text-[#3D524B] line-through">
                    {formatEUR(currentRegular)}
                  </span>
                  <span className="border border-[#7B1E32]/25 bg-[var(--kz-accent-tint)] px-2.5 py-1 text-[11.5px] font-medium text-[#7B1E32]">
                    Poupe {formatEUR(savings)} (−{discountPercent}%)
                  </span>
                </>
              )}
            </div>

            {/* Variantes de Cor / Modelo */}
            {product.variants?.colors && product.variants.colors.length > 0 && (
              <div className="mt-6">
                <div className="flex items-baseline justify-between text-[12.5px]">
                  <span className="font-semibold uppercase tracking-[0.08em] text-[#3D524B]">
                    {product.variants.colorsLabel ?? 'Cor'}
                  </span>
                  <span className="font-medium text-[#11241E]">{selectedColor}</span>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {product.variants.colors.map((color) => {
                    const active = selectedColor === color.name;
                    return (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => setSelectedColor(color.name)}
                        className={`inline-flex min-h-11 cursor-pointer items-center gap-2 border px-3.5 text-[13px] transition-colors ${
                          active
                            ? 'border-[#7B1E32] bg-[#EAE6DA] font-semibold text-[#11241E]'
                            : 'border-[var(--kz-hairline-strong)] bg-[#FAF9F5] text-[#3D524B] hover:border-[#11241E]'
                        }`}
                      >
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-black/25"
                          style={{ backgroundColor: color.hex }}
                          aria-hidden="true"
                        />
                        <span>{color.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Variantes de Tamanho */}
            {product.variants?.sizes && product.variants.sizes.length > 0 && (
              <div className="mt-5">
                <div className="flex items-baseline justify-between text-[12.5px]">
                  <span className="font-semibold uppercase tracking-[0.08em] text-[#3D524B]">
                    Tamanho
                  </span>
                  <span className="kz-data font-medium text-[#11241E]">
                    EU {selectedSize}
                  </span>
                </div>
                <div className="mt-2.5 grid grid-cols-6 gap-2">
                  {product.variants.sizes.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`kz-data min-h-11 cursor-pointer border text-center text-[13px] transition-colors ${
                          active
                            ? 'border-[#7B1E32] bg-[#7B1E32] font-medium text-[#FAF9F5]'
                            : 'border-[var(--kz-hairline-strong)] bg-[#FAF9F5] text-[#11241E] hover:border-[#7B1E32]'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Packs opcionais (sempre em packs[0]) */}
            {product.packs && product.packs.length > 0 && (
              <div className="mt-6">
                <p className="text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#3D524B]">
                  {product.packsTitle ?? 'Escolha o seu pack'}
                </p>
                <div className="mt-2.5 space-y-2">
                  {product.packs.map((pack, idx) => {
                    const active = selectedPackIndex === idx;
                    const packDiscount = getDiscountPercent(pack.price, pack.regularPrice);
                    return (
                      <button
                        key={pack.id}
                        type="button"
                        onClick={() => setSelectedPackIndex(idx)}
                        className={`flex min-h-11 w-full cursor-pointer items-center justify-between border px-4 py-3 text-left transition-colors ${
                          active
                            ? 'border-[#7B1E32] bg-[#EAE6DA]'
                            : 'border-[var(--kz-hairline-strong)] bg-[#FAF9F5] hover:border-[#11241E]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                              active
                                ? 'border-[#7B1E32] bg-[#7B1E32] text-[#FAF9F5]'
                                : 'border-[#3D524B]'
                            }`}
                          >
                            {active && <Check className="h-2.5 w-2.5" />}
                          </span>
                          <div>
                            <span className="text-[14px] font-medium text-[#11241E]">
                              {pack.label}
                            </span>
                            {pack.badge && (
                              <span className="ml-2 border border-[#7B1E32]/25 bg-[var(--kz-accent-tint)] px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#7B1E32]">
                                {pack.badge}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="kz-data flex shrink-0 flex-col items-end gap-x-2 text-right sm:flex-row sm:items-baseline">
                          <span className="text-[14.5px] font-medium text-[#11241E]">
                            {formatEUR(pack.price)}
                          </span>
                          {packDiscount > 0 && (
                            <span className="text-[12px] text-[#3D524B] line-through">
                              {formatEUR(pack.regularPrice)}
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Botões Primário e Secundário */}
            <div className="mt-7 space-y-2.5">
              <button
                type="button"
                onClick={handleDirectCod}
                className="kz-btn min-h-12 w-full cursor-pointer bg-[#7B1E32] px-6 py-3.5 text-[13px] font-medium uppercase tracking-[0.08em] text-[#FAF9F5] transition-colors hover:bg-[#5E1525]"
              >
                <span>Comprar agora — Pagamento na entrega</span>
              </button>

              <button
                type="button"
                onClick={handleAddToCart}
                className="kz-btn min-h-12 w-full cursor-pointer border border-[#11241E] bg-[#FAF9F5] px-6 py-3.5 text-[13px] font-medium uppercase tracking-[0.08em] text-[#11241E] transition-colors hover:bg-[#11241E] hover:text-[#FAF9F5]"
              >
                <span>Adicionar ao cesto</span>
              </button>
            </div>

            {/* Benefícios separados por filetes 1px */}
            <ul className="mt-7 divide-y divide-[var(--kz-hairline)] border-y border-[var(--kz-hairline)] text-[13.5px] text-[#11241E]">
              {product.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3 py-3">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#7B1E32]"
                    aria-hidden="true"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            {/* Linha compacta de entrega em Portugal */}
            <div className="mt-6 flex items-center gap-3 border border-[var(--kz-hairline)] bg-[#EAE6DA] px-4 py-3 text-[12.5px] text-[#11241E]">
              <Truck className="h-4 w-4 shrink-0 text-[#7B1E32]" aria-hidden="true" />
              <span>
                Envio gratuito em Portugal ({timeline.windowHours}): previsão{' '}
                <strong>{timeline.estimatedRange}</strong> · MB WAY, Multibanco ou na entrega.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Zona 2 (Sala Escura .kz-dark-room bg-[#11241E] full-bleed) */}
      <section className="kz-dark-room bg-[#11241E] py-16 text-[#F3F1EA] lg:py-24">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-10">
          {/* Esquerda (5 cols): Tese editorial + Passos numerados em #DFAD52 */}
          <div className="lg:col-span-5">
            <h2 className="kz-display text-[clamp(1.75rem,2.8vw,2.35rem)] font-normal leading-tight tracking-[-0.02em] text-[#F3F1EA]">
              {product.stepsTitle}
            </h2>
            <p className="kz-body mt-3 text-[15px] leading-relaxed">
              {product.subtitle}
            </p>

            <ol className="mt-8 divide-y divide-[var(--kz-dark-hairline)] border-y border-[var(--kz-dark-hairline)]">
              {product.steps.map((step, idx) => (
                <li key={step} className="flex items-start gap-4 py-4">
                  <span className="kz-data mt-0.5 shrink-0 text-[13px] font-medium text-[#DFAD52]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[14.5px] leading-relaxed text-[#F3F1EA]">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* Direita (7 cols): Tabela técnica de Características */}
          <div className="lg:col-span-7">
            <h2 className="kz-display text-[clamp(1.75rem,2.8vw,2.35rem)] font-normal leading-tight tracking-[-0.02em] text-[#F3F1EA]">
              Características
            </h2>

            <dl className="mt-6 divide-y divide-[var(--kz-dark-hairline)] border-y border-[var(--kz-dark-hairline)]">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-12 sm:gap-4"
                >
                  <dt className="text-[12.5px] font-medium uppercase tracking-[0.06em] text-[#B8C7BE] sm:col-span-5">
                    {spec.label}
                  </dt>
                  <dd className="text-[14.5px] text-[#DFAD52] sm:col-span-7">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Zona 3 (#F3F1EA): 3 blocos editoriais 1:1 + Avaliações + FAQs + Também pode gostar */}
      <section className="border-b border-[var(--kz-hairline)] bg-[#F3F1EA] py-16 lg:py-24">
        <div className="mx-auto max-w-[1380px] space-y-16 px-4 sm:px-8 lg:px-10">
          {/* Momento 1 */}
          <div className="grid grid-cols-1 gap-8 border-b border-[var(--kz-hairline)] pb-14 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-5">
              <h2 className="kz-display text-[clamp(1.85rem,3vw,2.55rem)] font-normal leading-tight tracking-[-0.02em] text-[#11241E]">
                {product.editorialMoments[0].title}
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#3D524B]">
                {product.editorialMoments[0].body}
              </p>
            </div>

            <div className="lg:col-span-7">
              <Reveal className="mx-auto aspect-square w-full max-w-[520px] overflow-hidden border border-[var(--kz-hairline)] bg-[#FAF9F5]">
                <img
                  src={assetUrl(
                    product.images[product.editorialMoments[0].imageIndex] ?? product.images[0]
                  )}
                  alt={product.editorialMoments[0].title}
                  width={520}
                  height={520}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </Reveal>
            </div>
          </div>

          {/* Momentos 2 & 3 */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-14">
            {[product.editorialMoments[1], product.editorialMoments[2]].map((moment, idx) => (
              <article
                key={moment.title}
                className={`flex flex-col gap-6 ${idx === 1 ? 'lg:flex-col-reverse' : ''}`}
              >
                <Reveal className="mx-auto aspect-square w-full max-w-[520px] overflow-hidden border border-[var(--kz-hairline)] bg-[#FAF9F5]" staggerIndex={idx}>
                  <img
                    src={assetUrl(product.images[moment.imageIndex] ?? product.images[0])}
                    alt={moment.title}
                    width={520}
                    height={520}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </Reveal>
                <div className="mx-auto w-full max-w-[520px]">
                  <h3 className="kz-display text-2xl font-normal text-[#11241E]">
                    {moment.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#3D524B]">
                    {moment.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Avaliações */}
      <section className="border-b border-[var(--kz-hairline)] bg-[#EAE6DA] py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-10">
          <div className="mb-8 flex flex-col justify-between gap-3 border-b border-[var(--kz-hairline)] pb-4 sm:flex-row sm:items-end">
            <h2 className="kz-display text-[clamp(1.75rem,2.8vw,2.3rem)] font-normal tracking-[-0.02em] text-[#11241E]">
              Avaliações de clientes em Portugal
            </h2>
            <p className="kz-data text-[12.5px] font-medium text-[#3D524B]">
              {product.rating.toFixed(1).replace('.', ',')} / 5 ({product.reviewsCount.toLocaleString('pt-PT')} avaliações)
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {product.reviews.map((review) => (
              <article key={review.author} className="border-t border-[var(--kz-hairline)] pt-5">
                <div className="flex items-center gap-0.5 text-[#7B1E32]">
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-3 text-[14px] leading-relaxed text-[#11241E]">
                  “{review.comment}”
                </p>
                <p className="mt-3 text-[12px] text-[#3D524B]">
                  <strong className="text-[#11241E]">{review.author}</strong> · {review.city} · {review.date}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Perguntas Frequentes */}
      <section className="border-b border-[var(--kz-hairline)] bg-[#F3F1EA] py-16">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-4">
            <h2 className="kz-display text-[clamp(1.75rem,2.8vw,2.3rem)] font-normal tracking-[-0.02em] text-[#11241E]">
              Perguntas sobre {product.shortTitle}
            </h2>
          </div>

          <div className="border-t border-[var(--kz-hairline)] lg:col-span-8">
            {product.faqs.map((faq) => (
              <details key={faq.question} className="kz-accordion">
                <summary className="text-[15px]">{faq.question}</summary>
                <div className="pb-5 pr-8 text-[14px] leading-relaxed text-[#3D524B]">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Também pode gostar (4 cards) */}
      <section className="bg-[#F3F1EA] py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-10">
          <div className="mb-8 border-b border-[var(--kz-hairline)] pb-4">
            <h2 className="kz-display text-[clamp(1.75rem,2.8vw,2.3rem)] font-normal tracking-[-0.02em] text-[#11241E]">
              Também pode gostar
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
            {relatedProducts.map((item, index) => (
              <ProductCard key={item.slug} product={item} staggerIndex={index} onQuickAdded={onOpenCart} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
