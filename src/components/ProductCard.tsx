import { Plus } from 'lucide-react';
import type { Product } from '../data/products';
import { getDiscountPercent } from '../data/products';
import { useCart } from '../context/CartContext';
import { useRouter } from '../context/RouterContext';
import { assetUrl, formatEUR } from '../utils/format';

interface ProductCardProps {
  product: Product;
  eager?: boolean;
  onQuickAdded?: () => void;
}

export function ProductCard({ product, eager = false, onQuickAdded }: ProductCardProps) {
  const { addItem } = useCart();
  const { navigate, hrefFor } = useRouter();

  const defaultPack = product.packs?.[0];
  const activePrice = defaultPack ? defaultPack.price : product.price;
  const activeRegular = defaultPack ? defaultPack.regularPrice : product.regularPrice;
  const discount = getDiscountPercent(activePrice, activeRegular);

  const primaryImage = assetUrl(product.images[0]);
  const secondaryImage = assetUrl(product.images[1] ?? product.images[0]);

  const handleNavigate = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    navigate(`/${product.slug}`);
  };

  const handleQuickAdd = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();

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
    const itemId = `${product.slug}::${variantLabel ?? 'padrao'}`;

    addItem({
      id: itemId,
      slug: product.slug,
      title: product.shortTitle,
      price: activePrice,
      regularPrice: activeRegular,
      image: primaryImage,
      variantLabel,
      quantity: 1,
    });

    onQuickAdded?.();
  };

  return (
    <article className="product-card-unit group">
      <div className="product-card-media">
        <a
          href={hrefFor(`/${product.slug}`)}
          onClick={handleNavigate}
          aria-label={product.title}
          className="block h-full w-full"
        >
          <img
            src={primaryImage}
            alt={product.title}
            width={640}
            height={640}
            loading={eager ? 'eager' : 'lazy'}
            fetchPriority={eager ? 'high' : 'auto'}
            className="product-card-img-primary"
          />
          <img
            src={secondaryImage}
            alt=""
            width={640}
            height={640}
            loading="lazy"
            aria-hidden="true"
            className="product-card-img-secondary"
          />
        </a>

        <button
          type="button"
          onClick={handleQuickAdd}
          className="quick-add-cq"
          aria-label={`Adicionar ${product.shortTitle} ao cesto`}
        >
          <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="quick-add-cq-label">Cesto</span>
        </button>
      </div>

      <div className="pt-3.5">
        <div className="flex items-baseline justify-between gap-2">
          <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--ink-muted)]">
            {product.categoryName}
          </p>
          {discount > 0 && (
            <span className="text-[11px] font-semibold tabular-nums text-[#1A3F7A]">
              −{discount}%
            </span>
          )}
        </div>

        <h3 className="mt-1 text-[15px] font-medium leading-snug text-[var(--ink-primary)] sm:text-[16px]">
          <a
            href={hrefFor(`/${product.slug}`)}
            onClick={handleNavigate}
            className="transition-colors hover:text-[#1A3F7A]"
          >
            {product.shortTitle}
          </a>
        </h3>

        <p className="mt-1 hidden line-clamp-2 text-[13px] leading-relaxed text-[var(--ink-muted)] sm:block">
          {product.subtitle}
        </p>

        <div className="mt-2 flex items-baseline gap-2 tabular-nums">
          <span className="text-[15px] font-semibold text-[var(--ink-primary)]">
            {formatEUR(activePrice)}
          </span>
          {activeRegular > activePrice && (
            <span className="text-[12.5px] text-[var(--ink-muted)] line-through">
              {formatEUR(activeRegular)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
