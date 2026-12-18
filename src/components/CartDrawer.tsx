import { useEffect, useMemo } from 'react';
import { Minus, Plus, Trash2, Truck, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useCart, type PaymentMethod } from '../context/CartContext';
import { useNativeDialog } from '../hooks/useNativeDialog';
import { useRouter } from '../context/RouterContext';
import { assetUrl, formatEUR, getPortugalShippingTimeline } from '../utils/format';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

const COMPACT_PAYMENT_OPTIONS: { value: PaymentMethod; shortLabel: string }[] = [
  { value: 'Pagamento na entrega', shortLabel: 'Na entrega' },
  { value: 'MB WAY', shortLabel: 'MB WAY' },
  { value: 'Multibanco / Cartão', shortLabel: 'Cartão' },
];

export function CartDrawer({ isOpen, onClose, onCheckout }: CartDrawerProps) {
  const {
    items,
    totalItems,
    subtotal,
    shippingCost,
    total,
    paymentMethod,
    shippingMethod,
    setPaymentMethod,
    setShippingMethod,
    addItem,
    removeItem,
    updateQuantity,
  } = useCart();
  const { navigate } = useRouter();

  const { dialogRef, open, close } = useNativeDialog({
    lightDismiss: true,
    onClose,
  });

  useEffect(() => {
    if (isOpen) {
      open();
    } else {
      close();
    }
  }, [isOpen, open, close]);

  const timeline = getPortugalShippingTimeline(shippingMethod);

  const suggestions = useMemo(() => {
    const slugsInCart = new Set(items.map((item) => item.slug));
    const filtered = PRODUCTS.filter((product) => !slugsInCart.has(product.slug));
    return (filtered.length > 0 ? filtered : PRODUCTS).slice(0, 2);
  }, [items]);

  const handleCheckoutClick = () => {
    close();
    onCheckout();
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="cart-drawer-title"
      data-lenis-prevent
      className="dialog-drawer bg-[#F6F5F0]"
    >
      <div className="flex h-full max-h-[100dvh] flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[var(--hairline)] px-6 py-4">
          <div className="flex items-baseline gap-2.5">
            <h2
              id="cart-drawer-title"
              className="font-editorial text-[1.4rem] font-normal tracking-[-0.02em] text-[var(--ink-primary)]"
            >
              O seu cesto
            </h2>
            <span className="text-[12px] tabular-nums text-[var(--ink-muted)]">
              ({totalItems})
            </span>
          </div>
          <button
            type="button"
            onClick={() => close()}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center text-[var(--ink-muted)] transition-colors hover:text-[var(--ink-primary)]"
            aria-label="Fechar cesto"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain touch-pan-y px-6 py-5">
          {items.length === 0 ? (
            <div className="border-b border-[var(--hairline)] py-10 text-center">
              <p className="font-editorial text-xl text-[var(--ink-primary)]">
                O seu cesto está vazio.
              </p>
              <p className="mt-2 text-[13.5px] text-[var(--ink-muted)]">
                Explore os objetos práticos com entrega rápida em Portugal e pagamento à chegada.
              </p>
              <button
                type="button"
                onClick={() => {
                  close();
                  navigate('/#catalogo');
                }}
                className="mt-5 inline-flex cursor-pointer items-center justify-center rounded-[2px] bg-[#1A3F7A] px-5 py-2.5 text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#F6F5F0] transition-colors hover:bg-[#132F5C]"
              >
                Ver seleção
              </button>
            </div>
          ) : (
            <>
              <div className="mb-5 flex items-center gap-2.5 border border-[var(--hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-[12.5px] text-[var(--ink-primary)]">
                <Truck className="h-4 w-4 shrink-0 text-[#1A3F7A]" aria-hidden="true" />
                <span>
                  Previsão de entrega: <strong>{timeline.estimatedRange}</strong>
                </span>
              </div>

              <ul className="divide-y divide-[var(--hairline)]">
                {items.map((item) => (
                  <li key={item.id} className="flex gap-4 py-4">
                    <button
                      type="button"
                      onClick={() => {
                        close();
                        navigate(`/${item.slug}`);
                      }}
                      className="h-20 w-20 shrink-0 cursor-pointer overflow-hidden bg-[var(--bg-surface)]"
                      aria-label={`Ver ${item.title}`}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        width={80}
                        height={80}
                        className="h-full w-full object-cover"
                      />
                    </button>

                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              close();
                              navigate(`/${item.slug}`);
                            }}
                            className="cursor-pointer text-left text-[14px] font-medium text-[var(--ink-primary)] hover:text-[#1A3F7A]"
                          >
                            {item.title}
                          </button>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center text-[var(--ink-muted)] transition-colors hover:text-[var(--ink-primary)] sm:h-9 sm:w-9 sm:min-h-0 sm:min-w-0"
                            aria-label={`Remover ${item.title}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        {item.variantLabel && (
                          <p className="mt-0.5 text-[12px] text-[var(--ink-muted)]">
                            {item.variantLabel}
                          </p>
                        )}
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[var(--hairline)] bg-[#F6F5F0]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="flex h-9 w-9 min-w-[36px] cursor-pointer items-center justify-center text-[var(--ink-primary)] hover:bg-[var(--bg-surface)]"
                            aria-label="Diminuir quantidade"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-[26px] text-center text-[12.5px] font-medium tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="flex h-9 w-9 min-w-[36px] cursor-pointer items-center justify-center text-[var(--ink-primary)] hover:bg-[var(--bg-surface)]"
                            aria-label="Aumentar quantidade"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <div className="text-right tabular-nums">
                          <span className="text-[14px] font-semibold text-[var(--ink-primary)]">
                            {formatEUR(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Shipping Mode */}
              <div className="mt-5 border-t border-[var(--hairline)] pt-4">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  Modalidade de envio
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setShippingMethod('standard')}
                    className={`cursor-pointer border px-3 py-2 text-left text-[12px] transition-colors ${
                      shippingMethod === 'standard'
                        ? 'border-[#1A3F7A] bg-[#1A3F7A]/6 text-[var(--ink-primary)]'
                        : 'border-[var(--hairline)] text-[var(--ink-muted)] hover:border-[var(--ink-primary)]'
                    }`}
                  >
                    <span className="block font-semibold text-[var(--ink-primary)]">
                      Gratuito · 48–72h
                    </span>
                    <span>0,00 €</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShippingMethod('express')}
                    className={`cursor-pointer border px-3 py-2 text-left text-[12px] transition-colors ${
                      shippingMethod === 'express'
                        ? 'border-[#1A3F7A] bg-[#1A3F7A]/6 text-[var(--ink-primary)]'
                        : 'border-[var(--hairline)] text-[var(--ink-muted)] hover:border-[var(--ink-primary)]'
                    }`}
                  >
                    <span className="block font-semibold text-[var(--ink-primary)]">
                      Expresso · 24–48h
                    </span>
                    <span>+1,99 €</span>
                  </button>
                </div>
              </div>

              {/* Compact Payment Method Selector (grid-cols-3) */}
              <div className="mt-4">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  Método de pagamento
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {COMPACT_PAYMENT_OPTIONS.map((option) => {
                    const active = paymentMethod === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setPaymentMethod(option.value)}
                        className={`cursor-pointer border px-2 py-2 text-center text-[11.5px] font-medium transition-colors ${
                          active
                            ? 'border-[#1A3F7A] bg-[#1A3F7A] text-[#F6F5F0]'
                            : 'border-[var(--hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[#1A3F7A]'
                        }`}
                      >
                        {option.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {/* Dynamic Suggestions */}
          <div className="mt-7 border-t border-[var(--hairline)] pt-5">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              Sugestões para si
            </p>
            <div className="space-y-3">
              {suggestions.map((product) => {
                const defaultPack = product.packs?.[0];
                const price = defaultPack ? defaultPack.price : product.price;
                const variantParts: string[] = [];
                if (product.variants?.colors?.[0]) variantParts.push(product.variants.colors[0].name);
                if (product.variants?.sizes?.[0]) variantParts.push(`Tamanho ${product.variants.sizes[0]}`);
                if (defaultPack) variantParts.push(defaultPack.label);
                const variantLabel = variantParts.length > 0 ? variantParts.join(' · ') : undefined;

                return (
                  <div
                    key={product.slug}
                    className="flex items-center justify-between gap-3 border border-[var(--hairline)] bg-[var(--bg-surface)] p-2.5"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <img
                        src={assetUrl(product.images[0])}
                        alt={product.shortTitle}
                        width={48}
                        height={48}
                        className="h-12 w-12 shrink-0 object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-medium text-[var(--ink-primary)]">
                          {product.shortTitle}
                        </p>
                        <p className="text-[12px] tabular-nums text-[var(--ink-muted)]">
                          {formatEUR(price)}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        addItem({
                          id: `${product.slug}::${variantLabel ?? 'padrao'}`,
                          slug: product.slug,
                          title: product.shortTitle,
                          price,
                          regularPrice: defaultPack ? defaultPack.regularPrice : product.regularPrice,
                          image: assetUrl(product.images[0]),
                          variantLabel,
                          quantity: 1,
                        })
                      }
                      className="min-h-[40px] shrink-0 cursor-pointer border border-[var(--ink-primary)] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--ink-primary)] transition-colors hover:bg-[#141923] hover:text-[#F6F5F0]"
                    >
                      Adicionar
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer Summary */}
        {items.length > 0 && (
          <div className="border-t border-[var(--hairline)] bg-[#EDEBE3] px-6 py-4">
            <div className="space-y-1.5 text-[13px]">
              <div className="flex justify-between text-[var(--ink-muted)]">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatEUR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[var(--ink-muted)]">
                <span>Envio ({shippingMethod === 'express' ? '24–48h' : '48–72h'})</span>
                <span className="tabular-nums">
                  {shippingCost === 0 ? 'Gratuito' : formatEUR(shippingCost)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[var(--hairline)] pt-2 text-[15px] font-semibold text-[var(--ink-primary)]">
                <span>Total ({paymentMethod})</span>
                <span className="tabular-nums">{formatEUR(total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckoutClick}
              className="mt-4 w-full cursor-pointer rounded-[2px] bg-[#1A3F7A] px-5 py-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#F6F5F0] transition-colors hover:bg-[#132F5C]"
            >
              Finalizar encomenda
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
}
