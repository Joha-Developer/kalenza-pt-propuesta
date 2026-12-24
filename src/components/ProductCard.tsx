import type { Product } from '../data/products';
import { getDiscountPercent } from '../data/products';
import { useCart } from '../context/CartContext';
import { useRouter } from '../context/RouterContext';
import { assetUrl, formatEUR } from '../utils/format';
import { Reveal } from './Reveal';

interface ProductCardProps {
  product: Product;
  eager?: boolean;
  onQuickAdded?: () => void;
  staggerIndex?: number;
}

export function ProductCard({ product, eager = false, onQuickAdded, staggerIndex }: ProductCardProps) {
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
    <Reveal as="article" className="kz-card flex flex-col" staggerIndex={staggerIndex}>
      <div className="kz-card-media">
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
            className="kz-card-img-primary"
          />
          <img
            src={secondaryImage}
            alt=""
            width={640}
            height={640}
            loading="lazy"
            aria-hidden="true"
            className="kz-card-img-secondary"
          />
        </a>
      </div>

      <div className="flex flex-1 flex-col justify-between pt-3.5">
        <div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-[11.5px] font-medium text-[#3D524B]">
              {product.categoryName}
            </span>
            {discount > 0 && (
              <span className="kz-data text-[11.5px] font-medium text-[#7B1E32]">
                −{discount}%
              </span>
            )}
          </div>

          <h3 className="mt-1 text-[15.5px] font-medium leading-snug text-[#11241E] sm:text-[16.5px]">
            <a
              href={hrefFor(`/${product.slug}`)}
              onClick={handleNavigate}
              className="transition-colors hover:text-[#7B1E32]"
            >
              {product.shortTitle}
            </a>
          </h3>

          <p className="mt-1 hidden text-[13px] leading-relaxed text-[#3D524B] sm:line-clamp-2 sm:block">
            {product.subtitle}
          </p>
        </div>

        <div className="kz-card-buy mt-3.5 border-t border-[var(--kz-hairline)] pt-3">
          <div className="kz-data flex flex-wrap items-baseline gap-2">
            <span className="text-[15px] font-medium text-[#11241E]">
              {formatEUR(activePrice)}
            </span>
            {activeRegular > activePrice && (
              <span className="text-[12px] text-[#3D524B] line-through">
                {formatEUR(activeRegular)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleQuickAdd}
            className="kz-card-add kz-btn inline-flex min-h-11 cursor-pointer items-center justify-center border border-[#11241E] bg-[#FAF9F5] px-3.5 text-[11.5px] font-medium uppercase tracking-[0.08em] text-[#11241E] transition-colors hover:border-[#7B1E32] hover:bg-[#7B1E32] hover:text-[#FAF9F5]"
            aria-label={`Adicionar ${product.shortTitle} ao cesto`}
          >
            <span>Adicionar</span>
          </button>
        </div>
      </div>
    </Reveal>
  );
}
