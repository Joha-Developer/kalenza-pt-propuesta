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
      className="dialog-drawer bg-[#F3F1EA]"
    >
      <div className="flex h-full max-h-[100dvh] flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[var(--kz-hairline)] bg-[#F3F1EA] px-6 py-4">
          <div className="flex items-baseline gap-2.5">
            <h2
              id="cart-drawer-title"
              className="kz-display text-[1.45rem] font-normal tracking-[-0.02em] text-[#11241E]"
            >
              O seu cesto
            </h2>
            <span className="kz-data text-[12px] text-[#3D524B]">
              ({totalItems})
            </span>
          </div>
          <button
            type="button"
            onClick={() => close()}
            className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center text-[#3D524B] transition-colors hover:text-[#11241E]"
            aria-label="Fechar cesto"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain touch-pan-y px-6 py-5">
          {items.length === 0 ? (
            <div className="border-b border-[var(--kz-hairline)] py-10 text-center">
              <p className="kz-display text-xl text-[#11241E]">
                O seu cesto está vazio.
              </p>
              <p className="mt-2 text-[13.5px] text-[#3D524B]">
                Explore a seleção de objetos práticos com entrega em Portugal e pagamento à chegada.
              </p>
              <button
                type="button"
                onClick={() => {
                  close();
                  navigate('/#catalogo');
                }}
                className="kz-btn mt-6 inline-flex min-h-11 cursor-pointer items-center justify-center bg-[#7B1E32] px-6 text-[12.5px] font-medium uppercase tracking-[0.08em] text-[#FAF9F5] transition-colors hover:bg-[#5E1525]"
              >
                <span>Ver coleção</span>
              </button>
            </div>
          ) : (
            <>
              <div className="mb-5 flex items-center gap-2.5 border border-[var(--kz-hairline)] bg-[#FAF9F5] px-3.5 py-2.5 text-[12.5px] text-[#11241E]">
                <Truck className="h-4 w-4 shrink-0 text-[#7B1E32]" aria-hidden="true" />
                <span>
                  Previsão de entrega: <strong>{timeline.estimatedRange}</strong>
                </span>
              </div>

              <ul className="divide-y divide-[var(--kz-hairline)]">
                {items.map((item) => (
                  <li key={item.id} className="flex gap-4 py-4">
                    <button
                      type="button"
                      onClick={() => {
                        close();
                        navigate(`/${item.slug}`);
                      }}
                      className="h-20 w-20 shrink-0 cursor-pointer overflow-hidden border border-[var(--kz-hairline)] bg-[#FAF9F5]"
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
                            className="min-h-11 cursor-pointer text-left text-[14px] font-medium text-[#11241E] hover:text-[#7B1E32]"
                          >
                            {item.title}
                          </button>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            className="inline-flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center text-[#3D524B] transition-colors hover:text-[#7B1E32]"
                            aria-label={`Remover ${item.title}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        {item.variantLabel && (
                          <p className="text-[12px] text-[#3D524B]">
                            {item.variantLabel}
                          </p>
                        )}
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center border border-[var(--kz-control-border)] bg-[#FAF9F5]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center text-[#11241E] transition-colors hover:bg-[#EAE6DA]"
                            aria-label="Diminuir quantidade"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="kz-data min-w-[28px] text-center text-[13px] font-medium text-[#11241E]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center text-[#11241E] transition-colors hover:bg-[#EAE6DA]"
                            aria-label="Aumentar quantidade"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="kz-data text-right">
                          <span className="text-[14px] font-medium text-[#11241E]">
                            {formatEUR(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Shipping Mode */}
              <div className="mt-5 border-t border-[var(--kz-hairline)] pt-4">
                <p className="mb-2 text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#3D524B]">
                  Modalidade de envio
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setShippingMethod('standard')}
                    className={`min-h-11 cursor-pointer border px-3 py-2 text-left text-[12px] transition-colors ${
                      shippingMethod === 'standard'
                        ? 'border-[#7B1E32] bg-[#FAF9F5] text-[#11241E]'
                        : 'border-[var(--kz-hairline)] bg-[#F3F1EA] text-[#3D524B] hover:border-[#11241E]'
                    }`}
                  >
                    <span className="block font-semibold text-[#11241E]">
                      Gratuito · 48–72 h
                    </span>
                    <span className="kz-data">0,00 €</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShippingMethod('express')}
                    className={`min-h-11 cursor-pointer border px-3 py-2 text-left text-[12px] transition-colors ${
                      shippingMethod === 'express'
                        ? 'border-[#7B1E32] bg-[#FAF9F5] text-[#11241E]'
                        : 'border-[var(--kz-hairline)] bg-[#F3F1EA] text-[#3D524B] hover:border-[#11241E]'
                    }`}
                  >
                    <span className="block font-semibold text-[#11241E]">
                      Expresso · 24–48 h
                    </span>
                    <span className="kz-data">+1,99 €</span>
                  </button>
                </div>
              </div>

              {/* Compact Payment Method Selector (grid-cols-3) */}
              <div className="mt-4">
                <p className="mb-2 text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#3D524B]">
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
                        className={`min-h-11 cursor-pointer border px-2 py-2 text-center text-[11.5px] font-medium transition-colors ${
                          active
                            ? 'border-[#7B1E32] bg-[#7B1E32] text-[#FAF9F5]'
                            : 'border-[var(--kz-hairline)] bg-[#FAF9F5] text-[#11241E] hover:border-[#7B1E32]'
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

          {/* Dynamic 1:1 Suggestions */}
          <div className="mt-7 border-t border-[var(--kz-hairline)] pt-5">
            <p className="mb-3 text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#3D524B]">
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
                    className="flex items-center justify-between gap-3 border border-[var(--kz-hairline)] bg-[#FAF9F5] p-2.5"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <img
                        src={assetUrl(product.images[0])}
                        alt={product.shortTitle}
                        width={52}
                        height={52}
                        className="aspect-square h-13 w-13 shrink-0 border border-[var(--kz-hairline)] bg-[#F3F1EA] object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-medium text-[#11241E]">
                          {product.shortTitle}
                        </p>
                        <p className="kz-data text-[12px] text-[#3D524B]">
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
                      className="min-h-11 shrink-0 cursor-pointer border border-[#11241E] bg-[#F3F1EA] px-3.5 text-[11px] font-medium uppercase tracking-[0.06em] text-[#11241E] transition-colors hover:border-[#7B1E32] hover:bg-[#7B1E32] hover:text-[#FAF9F5]"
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
          <div className="border-t border-[var(--kz-hairline-strong)] bg-[#EAE6DA] px-6 py-4">
            <div className="space-y-1.5 text-[13px]">
              <div className="flex justify-between text-[#3D524B]">
                <span>Subtotal</span>
                <span className="kz-data">{formatEUR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#3D524B]">
                <span>Envio ({shippingMethod === 'express' ? '24–48 h' : '48–72 h'})</span>
                <span className="kz-data">
                  {shippingCost === 0 ? 'Gratuito' : formatEUR(shippingCost)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[var(--kz-hairline)] pt-2 text-[15px] font-semibold text-[#11241E]">
                <span>Total ({paymentMethod})</span>
                <span className="kz-data">{formatEUR(total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckoutClick}
              className="kz-btn mt-4 min-h-12 w-full cursor-pointer bg-[#7B1E32] px-5 py-3 text-[13px] font-medium uppercase tracking-[0.08em] text-[#FAF9F5] transition-colors hover:bg-[#5E1525]"
            >
              <span>Finalizar encomenda</span>
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
}
