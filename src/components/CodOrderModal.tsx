import { useEffect, useState } from 'react';
import { Check, Lock, Truck, X } from 'lucide-react';
import { useCart, type CartItem, type PaymentMethod } from '../context/CartContext';
import { useNativeDialog } from '../hooks/useNativeDialog';
import { formatEUR, getPortugalShippingTimeline } from '../utils/format';

export interface DirectCheckoutItem {
  id: string;
  slug: string;
  title: string;
  price: number;
  image: string;
  variantLabel?: string;
  quantity: number;
}

interface CodOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  directItem?: DirectCheckoutItem | null;
}

const PAYMENT_OPTIONS: PaymentMethod[] = [
  'Pagamento na entrega',
  'MB WAY',
  'Multibanco / Cartão',
];

interface ConfirmedOrderSnapshot {
  ref: string;
  total: number;
  paymentMethod: string;
  shippingLabel: string;
  itemCount: number;
}

export function CodOrderModal({ isOpen, onClose, directItem }: CodOrderModalProps) {
  const {
    items: cartItems,
    paymentMethod,
    shippingMethod,
    setPaymentMethod,
    setShippingMethod,
    clearCart,
  } = useCart();

  const { dialogRef, open, close } = useNativeDialog({
    lightDismiss: true,
    onClose,
  });

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [city, setCity] = useState('');
  const [notes, setNotes] = useState('');
  const [confirmedSnapshot, setConfirmedSnapshot] = useState<ConfirmedOrderSnapshot | null>(null);

  useEffect(() => {
    if (isOpen) {
      open();
    } else {
      close();
    }
  }, [isOpen, open, close]);

  useEffect(() => {
    if (!isOpen) {
      setConfirmedSnapshot(null);
    }
  }, [isOpen]);

  const orderItems: (CartItem | DirectCheckoutItem)[] = directItem ? [directItem] : cartItems;
  const subtotal = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingFee = orderItems.length > 0 && shippingMethod === 'express' ? 1.99 : 0;
  const total = subtotal + shippingFee;
  const timeline = getPortugalShippingTimeline(shippingMethod);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const randomRef = `KLZ-${Math.floor(100000 + Math.random() * 900000)}`;
    const itemCount = orderItems.reduce((sum, item) => sum + item.quantity, 0);
    setConfirmedSnapshot({
      ref: randomRef,
      total,
      paymentMethod,
      shippingLabel: timeline.label,
      itemCount,
    });
    if (!directItem) {
      clearCart();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="cod-modal-title"
      data-lenis-prevent
      className="w-[min(95vw,760px)] max-h-[90dvh] overflow-hidden bg-[#F6F5F0]"
    >
      <div className="flex max-h-[90dvh] flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[var(--hairline)] px-6 py-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1A3F7A]">
              Encomenda Portugal
            </p>
            <h2
              id="cod-modal-title"
              className="font-editorial text-[1.45rem] font-normal tracking-[-0.02em] text-[var(--ink-primary)]"
            >
              {confirmedSnapshot ? 'Encomenda registada com sucesso' : 'Dados de entrega e pagamento'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => close()}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
            aria-label="Fechar formulário de encomenda"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-6">
          {confirmedSnapshot ? (
            <div className="space-y-6 py-4">
              <div className="flex items-start gap-4 border border-[#1A3F7A]/30 bg-[var(--bg-surface)] p-5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#1A3F7A] text-[#F6F5F0]">
                  <Check className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1A3F7A]">
                    Referência #{confirmedSnapshot.ref}
                  </p>
                  <p className="mt-1 font-editorial text-2xl text-[var(--ink-primary)]">
                    Obrigado pela sua preferência, {fullName || 'estimado cliente'}.
                  </p>
                  <p className="mt-2 text-[14px] text-[var(--ink-muted)]">
                    A sua encomenda ({confirmedSnapshot.itemCount} {confirmedSnapshot.itemCount === 1 ? 'artigo' : 'artigos'}) entrou em preparação para <strong>{city || 'Portugal'}</strong> ({postalCode}). Receberá notificação da transportadora com entrega prevista entre <strong>{timeline.estimatedRange}</strong>.
                  </p>
                </div>
              </div>

              <div className="border border-[var(--hairline)] p-5 text-[13.5px]">
                <div className="flex justify-between py-1">
                  <span className="text-[var(--ink-muted)]">Método selecionado</span>
                  <span className="font-medium text-[var(--ink-primary)]">{confirmedSnapshot.paymentMethod}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-[var(--ink-muted)]">Envio</span>
                  <span className="font-medium text-[var(--ink-primary)]">{confirmedSnapshot.shippingLabel}</span>
                </div>
                <div className="mt-2 flex justify-between border-t border-[var(--hairline)] pt-3 text-[15px] font-semibold text-[var(--ink-primary)]">
                  <span>Montante total</span>
                  <span className="tabular-nums">{formatEUR(confirmedSnapshot.total)}</span>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => close()}
                  className="cursor-pointer rounded-[2px] bg-[#141923] px-6 py-3 text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#F6F5F0]"
                >
                  Continuar a navegar
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-8 md:grid-cols-12">
              <div className="space-y-4 md:col-span-7">
                <div>
                  <label htmlFor="cod-name" className="block text-[12px] font-medium text-[var(--ink-primary)]">
                    Nome completo *
                  </label>
                  <input
                    id="cod-name"
                    type="text"
                    required
                    autoFocus
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ex.: Mariana Ferreira"
                    className="mt-1.5 w-full border border-[var(--hairline)] bg-[#F6F5F0] px-3.5 py-2.5 text-[14px] focus:border-[#1A3F7A] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cod-phone" className="block text-[12px] font-medium text-[var(--ink-primary)]">
                      Telemóvel *
                    </label>
                    <input
                      id="cod-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="912 345 678"
                      className="mt-1.5 w-full border border-[var(--hairline)] bg-[#F6F5F0] px-3.5 py-2.5 text-[14px] focus:border-[#1A3F7A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="cod-email" className="block text-[12px] font-medium text-[var(--ink-primary)]">
                      E-mail *
                    </label>
                    <input
                      id="cod-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nome@exemplo.pt"
                      className="mt-1.5 w-full border border-[var(--hairline)] bg-[#F6F5F0] px-3.5 py-2.5 text-[14px] focus:border-[#1A3F7A] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="cod-address" className="block text-[12px] font-medium text-[var(--ink-primary)]">
                    Morada completa *
                  </label>
                  <input
                    id="cod-address"
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Rua, número, andar ou fração"
                    className="mt-1.5 w-full border border-[var(--hairline)] bg-[#F6F5F0] px-3.5 py-2.5 text-[14px] focus:border-[#1A3F7A] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="cod-postal" className="block text-[12px] font-medium text-[var(--ink-primary)]">
                      Código Postal *
                    </label>
                    <input
                      id="cod-postal"
                      type="text"
                      required
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder="1000-001"
                      className="mt-1.5 w-full border border-[var(--hairline)] bg-[#F6F5F0] px-3.5 py-2.5 text-[14px] focus:border-[#1A3F7A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="cod-city" className="block text-[12px] font-medium text-[var(--ink-primary)]">
                      Localidade *
                    </label>
                    <input
                      id="cod-city"
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Lisboa"
                      className="mt-1.5 w-full border border-[var(--hairline)] bg-[#F6F5F0] px-3.5 py-2.5 text-[14px] focus:border-[#1A3F7A] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="cod-notes" className="block text-[12px] font-medium text-[var(--ink-primary)]">
                    Observações para o estafeta (opcional)
                  </label>
                  <input
                    id="cod-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Horário preferencial ou indicações de acesso"
                    className="mt-1.5 w-full border border-[var(--hairline)] bg-[#F6F5F0] px-3.5 py-2.5 text-[14px] focus:border-[#1A3F7A] focus:outline-none"
                  />
                </div>
              </div>

              {/* Order Summary Column */}
              <div className="space-y-5 border border-[var(--hairline)] bg-[var(--bg-surface)] p-5 md:col-span-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  Resumo da encomenda
                </p>

                <ul className="divide-y divide-[var(--hairline)]">
                  {orderItems.map((item) => (
                    <li key={item.id} className="flex items-center gap-3 py-2.5">
                      <img
                        src={item.image}
                        alt={item.title}
                        width={44}
                        height={44}
                        className="h-11 w-11 shrink-0 object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13px] font-medium text-[var(--ink-primary)]">
                          {item.title}
                        </p>
                        <p className="text-[11.5px] text-[var(--ink-muted)]">
                          Qtd. {item.quantity}
                          {item.variantLabel ? ` · ${item.variantLabel}` : ''}
                        </p>
                      </div>
                      <span className="text-[13px] font-semibold tabular-nums">
                        {formatEUR(item.price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="space-y-2 border-t border-[var(--hairline)] pt-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                    Envio
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setShippingMethod('standard')}
                      className={`cursor-pointer border px-2.5 py-2 text-left text-[11.5px] ${
                        shippingMethod === 'standard'
                          ? 'border-[#1A3F7A] bg-[#F6F5F0] font-semibold'
                          : 'border-[var(--hairline)] text-[var(--ink-muted)]'
                      }`}
                    >
                      48–72h (Gratuito)
                    </button>
                    <button
                      type="button"
                      onClick={() => setShippingMethod('express')}
                      className={`cursor-pointer border px-2.5 py-2 text-left text-[11.5px] ${
                        shippingMethod === 'express'
                          ? 'border-[#1A3F7A] bg-[#F6F5F0] font-semibold'
                          : 'border-[var(--hairline)] text-[var(--ink-muted)]'
                      }`}
                    >
                      24–48h (+1,99 €)
                    </button>
                  </div>
                </div>

                <div className="space-y-2 border-t border-[var(--hairline)] pt-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                    Pagamento
                  </p>
                  <div className="space-y-1.5">
                    {PAYMENT_OPTIONS.map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        className={`flex w-full cursor-pointer items-center justify-between border px-3 py-2 text-[12.5px] ${
                          paymentMethod === method
                            ? 'border-[#1A3F7A] bg-[#1A3F7A] font-medium text-[#F6F5F0]'
                            : 'border-[var(--hairline)] bg-[#F6F5F0] text-[var(--ink-primary)]'
                        }`}
                      >
                        <span>{method}</span>
                        {paymentMethod === method && <Check className="h-3.5 w-3.5" />}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5 border-t border-[var(--hairline)] pt-3 text-[13px]">
                  <div className="flex justify-between text-[var(--ink-muted)]">
                    <span>Subtotal</span>
                    <span className="tabular-nums">{formatEUR(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[var(--ink-muted)]">
                    <span>Envio</span>
                    <span className="tabular-nums">
                      {shippingFee === 0 ? 'Gratuito' : formatEUR(shippingFee)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-1 text-[15px] font-semibold text-[var(--ink-primary)]">
                    <span>Total a pagar</span>
                    <span className="tabular-nums">{formatEUR(total)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-[2px] bg-[#1A3F7A] px-5 py-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#F6F5F0] transition-colors hover:bg-[#132F5C]"
                >
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Confirmar encomenda</span>
                </button>

                <p className="flex items-center justify-center gap-1.5 text-[11.5px] text-[var(--ink-muted)]">
                  <Truck className="h-3.5 w-3.5 text-[#1A3F7A]" aria-hidden="true" />
                  <span>Entrega estimada: {timeline.estimatedRange}</span>
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </dialog>
  );
}
