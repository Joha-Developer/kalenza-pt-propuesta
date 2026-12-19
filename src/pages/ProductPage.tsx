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
        behavior: 'smooth',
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
      <div className="border-b border-[var(--hairline)] bg-[#F6F5F0]">
        <div className="mx-auto flex max-w-[1380px] items-center gap-2 px-5 py-3.5 text-[12px] text-[var(--ink-muted)] sm:px-8 lg:px-10">
          <a
            href={hrefFor('/')}
            onClick={(e) => handleNav(e, '/')}
            className="hover:text-[#1A3F7A]"
          >
            Início
          </a>
          <span aria-hidden="true">/</span>
          <a
            href={hrefFor(`/categoria/${product.categorySlug}`)}
            onClick={(e) => handleNav(e, `/categoria/${product.categorySlug}`)}
            className="hover:text-[#1A3F7A]"
          >
            {product.categoryName}
          </a>
          <span aria-hidden="true">/</span>
          <span className="truncate font-medium text-[var(--ink-primary)]">
            {product.shortTitle}
          </span>
        </div>
      </div>

      {/* Main Product Section */}
      <section className="border-b border-[var(--hairline)] bg-[#F6F5F0] py-8 lg:py-14">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-start lg:gap-14 lg:px-10">
          {/* Galeria Esquerda (Scroll-Snap + Contador 01/05 + Miniaturas) */}
          <div className="lg:sticky lg:top-24 lg:col-span-7">
            <div className="relative bg-[var(--bg-surface)]">
              <div
                ref={galleryRef}
                onScroll={handleGalleryScroll}
                className="snap-gallery aspect-square w-full"
                aria-label={`Galeria de imagens de ${product.shortTitle}`}
              >
                {product.images.map((img, idx) => (
                  <div key={img} className="snap-gallery-slide h-full w-full">
                    <img
                      src={assetUrl(img)}
                      alt={`${product.title} — imagem ${idx + 1}`}
                      width={880}
                      height={880}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      fetchPriority={idx === 0 ? 'high' : 'auto'}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>

              {/* Editorial Counter 01 / 05 */}
              <div className="pointer-events-none absolute bottom-4 left-4 bg-[#F6F5F0]/92 px-3 py-1.5 text-[11px] font-semibold tabular-nums tracking-[0.14em] text-[var(--ink-primary)] backdrop-blur-sm">
                {String(activeImageIndex + 1).padStart(2, '0')} /{' '}
                {String(product.images.length).padStart(2, '0')}
              </div>

              {/* Gallery Prev / Next Controls */}
              <div className="absolute right-4 bottom-4 flex gap-1.5">
                <button
                  type="button"
                  onClick={() => scrollToSlide(activeImageIndex - 1)}
                  disabled={activeImageIndex === 0}
                  aria-label="Imagem anterior"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center border border-[var(--hairline)] bg-[#F6F5F0]/92 text-[var(--ink-primary)] backdrop-blur-sm transition-colors hover:border-[#1A3F7A] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSlide(activeImageIndex + 1)}
                  disabled={activeImageIndex === product.images.length - 1}
                  aria-label="Imagem seguinte"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center border border-[var(--hairline)] bg-[#F6F5F0]/92 text-[var(--ink-primary)] backdrop-blur-sm transition-colors hover:border-[#1A3F7A] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Thumbnail Strip */}
            <div className={`mt-3 grid gap-2.5 ${product.images.length >= 6 ? 'grid-cols-6' : 'grid-cols-5'}`}>
              {product.images.map((img, idx) => {
                const isSelected = idx === activeImageIndex;
                return (
                  <button
                    key={img}
                    type="button"
                    onClick={() => scrollToSlide(idx)}
                    aria-label={`Ver imagem ${idx + 1} de ${product.shortTitle}`}
                    aria-current={isSelected ? 'true' : undefined}
                    className={`aspect-square cursor-pointer overflow-hidden border transition-all ${
                      isSelected
                        ? 'border-[#1A3F7A] opacity-100'
                        : 'border-transparent opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={assetUrl(img)}
                      alt=""
                      width={160}
                      height={160}
                      loading="lazy"
                      className="h-full w-full bg-[var(--bg-surface)] object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Buy Box Direito */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1A3F7A]">
              {product.categoryName}
            </p>

            <h1 className="font-editorial mt-2 text-[clamp(2.1rem,3.4vw,2.9rem)] font-normal leading-[1.06] tracking-[-0.025em] text-[var(--ink-primary)]">
              {product.title}
            </h1>

            {/* Rating */}
            <div className="mt-3 flex items-center gap-2.5 text-[13px]">
              <div className="flex items-center gap-0.5 text-[#1A3F7A]" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <span className="font-semibold tabular-nums text-[var(--ink-primary)]">
                {product.rating.toFixed(1).replace('.', ',')}
              </span>
              <span className="text-[var(--ink-muted)]">
                ({product.reviewsCount.toLocaleString('pt-PT')} avaliações verificadas)
              </span>
            </div>

            {/* Price */}
            <div className="mt-5 flex flex-wrap items-baseline gap-3 border-y border-[var(--hairline)] py-4 tabular-nums">
              <span className="text-[1.95rem] font-semibold leading-none tracking-tight text-[var(--ink-primary)]">
                {formatEUR(currentPrice)}
              </span>
              {currentRegular > currentPrice && (
                <>
                  <span className="text-[1.05rem] text-[var(--ink-muted)] line-through">
                    {formatEUR(currentRegular)}
                  </span>
                  <span className="bg-[#1A3F7A]/10 px-2.5 py-1 text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#1A3F7A]">
                    Poupe {formatEUR(savings)} (−{discountPercent}%)
                  </span>
                </>
              )}
            </div>

            {/* Color Variants */}
            {product.variants?.colors && product.variants.colors.length > 0 && (
              <div className="mt-6">
                <div className="flex items-baseline justify-between text-[12.5px]">
                  <span className="font-semibold uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                    {product.variants.colorsLabel ?? 'Cor'}
                  </span>
                  <span className="font-medium text-[var(--ink-primary)]">{selectedColor}</span>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2.5">
                  {product.variants.colors.map((color) => {
                    const active = selectedColor === color.name;
                    return (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => setSelectedColor(color.name)}
                        className={`inline-flex cursor-pointer items-center gap-2 border px-3 py-2 text-[13px] transition-colors ${
                          active
                            ? 'border-[#1A3F7A] bg-[#EDEBE3] font-semibold text-[var(--ink-primary)]'
                            : 'border-[var(--hairline)] bg-[#F6F5F0] text-[var(--ink-muted)] hover:border-[var(--ink-primary)]'
                        }`}
                      >
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-black/20"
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

            {/* Size Variants */}
            {product.variants?.sizes && product.variants.sizes.length > 0 && (
              <div className="mt-5">
                <div className="flex items-baseline justify-between text-[12.5px]">
                  <span className="font-semibold uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                    Tamanho
                  </span>
                  <span className="font-medium tabular-nums text-[var(--ink-primary)]">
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
                        className={`cursor-pointer border py-2.5 text-center text-[13px] tabular-nums transition-colors ${
                          active
                            ? 'border-[#1A3F7A] bg-[#1A3F7A] font-semibold text-[#F6F5F0]'
                            : 'border-[var(--hairline)] bg-[#F6F5F0] text-[var(--ink-primary)] hover:border-[#1A3F7A]'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Optional Packs (abriendo sempre em packs[0]) */}
            {product.packs && product.packs.length > 0 && (
              <div className="mt-6">
                <p className="text-[12.5px] font-semibold uppercase tracking-[0.1em] text-[var(--ink-muted)]">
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
                        className={`flex w-full cursor-pointer items-center justify-between border px-4 py-3 text-left transition-colors ${
                          active
                            ? 'border-[#1A3F7A] bg-[#EDEBE3]'
                            : 'border-[var(--hairline)] bg-[#F6F5F0] hover:border-[var(--ink-primary)]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                              active
                                ? 'border-[#1A3F7A] bg-[#1A3F7A] text-[#F6F5F0]'
                                : 'border-[var(--ink-muted)]'
                            }`}
                          >
                            {active && <Check className="h-2.5 w-2.5" />}
                          </span>
                          <div>
                            <span className="text-[14px] font-medium text-[var(--ink-primary)]">
                              {pack.label}
                            </span>
                            {pack.badge && (
                              <span className="ml-2 bg-[#1A3F7A]/12 px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#1A3F7A]">
                                {pack.badge}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="text-right tabular-nums">
                          <span className="text-[14.5px] font-semibold text-[var(--ink-primary)]">
                            {formatEUR(pack.price)}
                          </span>
                          {packDiscount > 0 && (
                            <span className="ml-2 text-[12px] text-[var(--ink-muted)] line-through">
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

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-7 space-y-2.5">
              <button
                type="button"
                onClick={handleDirectCod}
                className="w-full cursor-pointer rounded-[2px] bg-[#1A3F7A] px-6 py-4 text-[13px] font-semibold uppercase tracking-[0.1em] text-[#F6F5F0] transition-colors hover:bg-[#132F5C]"
              >
                Encomendar na entrega — {formatEUR(currentPrice)}
              </button>

              <button
                type="button"
                onClick={handleAddToCart}
                className="w-full cursor-pointer rounded-[2px] border border-[#141923] bg-transparent px-6 py-3.5 text-[13px] font-semibold uppercase tracking-[0.1em] text-[var(--ink-primary)] transition-colors hover:bg-[#141923] hover:text-[#F6F5F0]"
              >
                Adicionar ao cesto
              </button>
            </div>

            {/* Bullets below buttons */}
            <ul className="mt-7 space-y-2.5 border-t border-[var(--hairline)] pt-5 text-[13.5px] text-[var(--ink-primary)]">
              {product.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#1A3F7A]"
                    aria-hidden="true"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            {/* Compact Portugal Delivery Line */}
            <div className="mt-6 flex items-center gap-3 border border-[var(--hairline)] bg-[#EDEBE3] px-4 py-3 text-[12.5px] text-[var(--ink-primary)]">
              <Truck className="h-4 w-4 shrink-0 text-[#1A3F7A]" aria-hidden="true" />
              <span>
                Envio gratuito em Portugal ({timeline.windowHours}): previsão{' '}
                <strong>{timeline.estimatedRange}</strong> · MB WAY, Multibanco ou na entrega.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Momentos Editoriais Distintos (Escena amplia + 2 blocos alternados) */}
      <section className="border-b border-[var(--hairline)] bg-[#EDEBE3] py-16 lg:py-24">
        <div className="mx-auto max-w-[1380px] space-y-16 px-5 sm:px-8 lg:px-10">
          {/* Momento 1: Escena Ampla */}
          <div className="grid grid-cols-1 gap-8 border-b border-[var(--hairline)] pb-14 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1A3F7A]">
                {product.editorialMoments[0].eyebrow}
              </p>
              <h2 className="font-editorial mt-2 text-[clamp(1.85rem,3vw,2.6rem)] font-normal leading-tight tracking-[-0.02em] text-[var(--ink-primary)]">
                {product.editorialMoments[0].title}
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[var(--ink-muted)]">
                {product.editorialMoments[0].body}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="mx-auto aspect-square w-full max-w-[540px] overflow-hidden bg-[var(--bg-elevated)]">
                <img
                  src={assetUrl(
                    product.images[product.editorialMoments[0].imageIndex] ?? product.images[0]
                  )}
                  alt={product.editorialMoments[0].title}
                  width={540}
                  height={540}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Momento 2 & 3: 2 Blocos Alternados */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-14">
            {[product.editorialMoments[1], product.editorialMoments[2]].map((moment, idx) => (
              <article
                key={moment.eyebrow}
                className={`flex flex-col gap-6 ${idx === 1 ? 'lg:flex-col-reverse' : ''}`}
              >
                <div className="mx-auto aspect-square w-full max-w-[540px] overflow-hidden bg-[var(--bg-elevated)]">
                  <img
                    src={assetUrl(product.images[moment.imageIndex] ?? product.images[0])}
                    alt={moment.title}
                    width={540}
                    height={540}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1A3F7A]">
                    {moment.eyebrow}
                  </p>
                  <h3 className="font-editorial mt-2 text-2xl font-normal text-[var(--ink-primary)]">
                    {moment.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-[var(--ink-muted)]">
                    {moment.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Passo a passo numerado + Tabela Características */}
      <section className="border-b border-[var(--hairline)] bg-[#F6F5F0] py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1A3F7A]">
              Utilização prática
            </p>
            <h2 className="font-editorial mt-2 text-[clamp(1.75rem,2.8vw,2.3rem)] font-normal tracking-[-0.02em] text-[var(--ink-primary)]">
              {product.stepsTitle}
            </h2>
            <ol className="kalenza-steps mt-6 space-y-4 border-t border-[var(--hairline)] pt-6 text-[14.5px] leading-relaxed text-[var(--ink-primary)]">
              {product.steps.map((step) => (
                <li key={step} className="border-b border-[var(--hairline)] pb-4 pl-2">
                  {step}
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1A3F7A]">
              Ficha técnica
            </p>
            <h2 className="font-editorial mt-2 text-[clamp(1.75rem,2.8vw,2.3rem)] font-normal tracking-[-0.02em] text-[var(--ink-primary)]">
              Características
            </h2>
            <dl className="mt-6 border-t border-[var(--hairline)]">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="grid grid-cols-1 gap-1 border-b border-[var(--hairline)] py-3.5 sm:grid-cols-12 sm:gap-4"
                >
                  <dt className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-[var(--ink-muted)] sm:col-span-5">
                    {spec.label}
                  </dt>
                  <dd className="text-[14px] text-[var(--ink-primary)] sm:col-span-7">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Avaliações do Produto */}
      <section className="border-b border-[var(--hairline)] bg-[#EDEBE3] py-16">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="mb-8 flex flex-col justify-between gap-3 border-b border-[var(--hairline)] pb-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1A3F7A]">
                Opiniões verificadas
              </p>
              <h2 className="font-editorial mt-1.5 text-[clamp(1.75rem,2.8vw,2.3rem)] font-normal tracking-[-0.02em] text-[var(--ink-primary)]">
                Avaliações de clientes em Portugal
              </h2>
            </div>
            <p className="text-[13px] font-medium text-[var(--ink-muted)]">
              {product.rating.toFixed(1).replace('.', ',')} / 5 ({product.reviewsCount.toLocaleString('pt-PT')} avaliações)
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {product.reviews.map((review) => (
              <article key={review.author} className="border-t border-[var(--hairline)] pt-5">
                <div className="flex items-center gap-0.5 text-[#1A3F7A]">
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-3 text-[14px] leading-relaxed text-[var(--ink-primary)]">
                  “{review.comment}”
                </p>
                <p className="mt-3 text-[12px] text-[var(--ink-muted)]">
                  <strong className="text-[var(--ink-primary)]">{review.author}</strong> · {review.city} · {review.date}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs do Produto */}
      <section className="border-b border-[var(--hairline)] bg-[#F6F5F0] py-16">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1A3F7A]">
              Dúvidas comuns
            </p>
            <h2 className="font-editorial mt-2 text-[clamp(1.75rem,2.8vw,2.3rem)] font-normal tracking-[-0.02em] text-[var(--ink-primary)]">
              Perguntas sobre {product.shortTitle}
            </h2>
          </div>

          <div className="border-t border-[var(--hairline)] lg:col-span-8">
            {product.faqs.map((faq) => (
              <details key={faq.question} className="kalenza-accordion">
                <summary className="text-[15px]">{faq.question}</summary>
                <div className="pb-5 pr-8 text-[14px] leading-relaxed text-[var(--ink-muted)]">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Também pode gostar (4 cards) */}
      <section className="bg-[#F6F5F0] py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="mb-8 border-b border-[var(--hairline)] pb-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1A3F7A]">
              Continuidade editorial
            </p>
            <h2 className="font-editorial mt-1.5 text-[clamp(1.75rem,2.8vw,2.3rem)] font-normal tracking-[-0.02em] text-[var(--ink-primary)]">
              Também pode gostar
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {relatedProducts.map((item) => (
              <ProductCard key={item.slug} product={item} onQuickAdded={onOpenCart} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
