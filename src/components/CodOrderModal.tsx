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

const COMPACT_PAYMENT_OPTIONS: { value: PaymentMethod; shortLabel: string }[] = [
  { value: 'Pagamento na entrega', shortLabel: 'Na entrega' },
  { value: 'MB WAY', shortLabel: 'MB WAY' },
  { value: 'Multibanco / Cartão', shortLabel: 'Cartão' },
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
      className="w-[min(95vw,780px)] max-h-[90dvh] overflow-hidden bg-[#F3F1EA]"
    >
      <div className="flex max-h-[90dvh] flex-col">
        {/* Header (sem eyebrow acima de H2) */}
        <div className="flex items-center justify-between border-b border-[var(--kz-hairline)] bg-[#F3F1EA] px-6 py-4">
          <div>
            <h2
              id="cod-modal-title"
              className="kz-display text-[1.5rem] font-normal tracking-[-0.02em] text-[#11241E]"
            >
              {confirmedSnapshot ? 'Encomenda registada com sucesso' : 'Dados de entrega e pagamento'}
            </h2>
            <p className="mt-0.5 text-[12.5px] text-[#3D524B]">
              Portugal Continental e Ilhas · Pagamento na entrega, MB WAY ou Cartão
            </p>
          </div>
          <button
            type="button"
            onClick={() => close()}
            className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center text-[#3D524B] transition-colors hover:text-[#11241E]"
            aria-label="Fechar formulário de encomenda"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-6">
          {confirmedSnapshot ? (
            <div className="space-y-6 py-2">
              <div className="flex items-start gap-4 border border-[var(--kz-hairline-strong)] bg-[#FAF9F5] p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#7B1E32] text-[#FAF9F5]">
                  <Check className="h-4 w-4" />
                </div>
                <div>
                  <p className="kz-data text-[12px] font-medium uppercase tracking-[0.1em] text-[#7B1E32]">
                    Referência #{confirmedSnapshot.ref}
                  </p>
                  <p className="kz-display mt-1 text-2xl text-[#11241E]">
                    Obrigado pela sua preferência, {fullName || 'estimado cliente'}.
                  </p>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#3D524B]">
                    A sua encomenda ({confirmedSnapshot.itemCount}{' '}
                    {confirmedSnapshot.itemCount === 1 ? 'artigo' : 'artigos'}) entrou em preparação para{' '}
                    <strong className="text-[#11241E]">{city || 'Portugal'}</strong> ({postalCode}). Receberá notificação da transportadora com entrega prevista entre{' '}
                    <strong className="text-[#11241E]">{timeline.estimatedRange}</strong>.
                  </p>
                </div>
              </div>

              <div className="border border-[var(--kz-hairline)] bg-[#FAF9F5] p-5 text-[13.5px]">
                <div className="flex justify-between py-1.5">
                  <span className="text-[#3D524B]">Método selecionado</span>
                  <span className="font-medium text-[#11241E]">{confirmedSnapshot.paymentMethod}</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-[#3D524B]">Envio</span>
                  <span className="font-medium text-[#11241E]">{confirmedSnapshot.shippingLabel}</span>
                </div>
                <div className="mt-2 flex justify-between border-t border-[var(--kz-hairline)] pt-3 text-[15px] font-semibold text-[#11241E]">
                  <span>Montante total</span>
                  <span className="kz-data">{formatEUR(confirmedSnapshot.total)}</span>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => close()}
                  className="kz-btn min-h-11 cursor-pointer bg-[#11241E] px-6 py-3 text-[12.5px] font-medium uppercase tracking-[0.08em] text-[#FAF9F5] transition-colors hover:bg-[#7B1E32]"
                >
                  <span>Continuar a navegar</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-8 md:grid-cols-12">
              <div className="space-y-4 md:col-span-7">
                <div>
                  <label htmlFor="cod-name" className="block text-[12.5px] font-medium text-[#11241E]">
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
                    className="mt-1.5 min-h-11 w-full border border-[var(--kz-control-border)] bg-[#FAF9F5] px-3.5 py-2.5 text-[14px] text-[#11241E] placeholder:text-[#3D524B]/70 focus:border-[#7B1E32] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cod-phone" className="block text-[12.5px] font-medium text-[#11241E]">
                      Telemóvel *
                    </label>
                    <input
                      id="cod-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="912 345 678"
                      className="mt-1.5 min-h-11 w-full border border-[var(--kz-control-border)] bg-[#FAF9F5] px-3.5 py-2.5 text-[14px] text-[#11241E] placeholder:text-[#3D524B]/70 focus:border-[#7B1E32] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="cod-email" className="block text-[12.5px] font-medium text-[#11241E]">
                      Correio eletrónico *
                    </label>
                    <input
                      id="cod-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nome@exemplo.pt"
                      className="mt-1.5 min-h-11 w-full border border-[var(--kz-control-border)] bg-[#FAF9F5] px-3.5 py-2.5 text-[14px] text-[#11241E] placeholder:text-[#3D524B]/70 focus:border-[#7B1E32] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="cod-address" className="block text-[12.5px] font-medium text-[#11241E]">
                    Morada completa *
                  </label>
                  <input
                    id="cod-address"
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Rua, número, andar ou fração"
                    className="mt-1.5 min-h-11 w-full border border-[var(--kz-control-border)] bg-[#FAF9F5] px-3.5 py-2.5 text-[14px] text-[#11241E] placeholder:text-[#3D524B]/70 focus:border-[#7B1E32] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="cod-postal" className="block text-[12.5px] font-medium text-[#11241E]">
                      Código Postal *
                    </label>
                    <input
                      id="cod-postal"
                      type="text"
                      required
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder="1000-001"
                      className="mt-1.5 min-h-11 w-full border border-[var(--kz-control-border)] bg-[#FAF9F5] px-3.5 py-2.5 text-[14px] text-[#11241E] placeholder:text-[#3D524B]/70 focus:border-[#7B1E32] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="cod-city" className="block text-[12.5px] font-medium text-[#11241E]">
                      Localidade *
                    </label>
                    <input
                      id="cod-city"
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Lisboa"
                      className="mt-1.5 min-h-11 w-full border border-[var(--kz-control-border)] bg-[#FAF9F5] px-3.5 py-2.5 text-[14px] text-[#11241E] placeholder:text-[#3D524B]/70 focus:border-[#7B1E32] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="cod-notes" className="block text-[12.5px] font-medium text-[#11241E]">
                    Observações para o estafeta (opcional)
                  </label>
                  <input
                    id="cod-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Horário preferencial ou indicações de acesso"
                    className="mt-1.5 min-h-11 w-full border border-[var(--kz-control-border)] bg-[#FAF9F5] px-3.5 py-2.5 text-[14px] text-[#11241E] placeholder:text-[#3D524B]/70 focus:border-[#7B1E32] focus:outline-none"
                  />
                </div>
              </div>

              {/* Order Summary Column */}
              <div className="space-y-5 border border-[var(--kz-hairline)] bg-[#EAE6DA] p-5 md:col-span-5">
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#3D524B]">
                  Resumo da encomenda
                </p>

                <ul className="divide-y divide-[var(--kz-hairline)]">
                  {orderItems.map((item) => (
                    <li key={item.id} className="flex items-center gap-3 py-2.5">
                      <img
                        src={item.image}
                        alt={item.title}
                        width={48}
                        height={48}
                        className="aspect-square h-12 w-12 shrink-0 border border-[var(--kz-hairline)] bg-[#FAF9F5] object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13px] font-medium text-[#11241E]">
                          {item.title}
                        </p>
                        <p className="text-[11.5px] text-[#3D524B]">
                          Qtd. {item.quantity}
                          {item.variantLabel ? ` · ${item.variantLabel}` : ''}
                        </p>
                      </div>
                      <span className="kz-data text-[13px] font-medium text-[#11241E]">
                        {formatEUR(item.price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="space-y-2 border-t border-[var(--kz-hairline)] pt-3">
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#3D524B]">
                    Envio
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setShippingMethod('standard')}
                      className={`min-h-11 cursor-pointer border px-2.5 py-2 text-left text-[11.5px] transition-colors ${
                        shippingMethod === 'standard'
                          ? 'border-[#7B1E32] bg-[#FAF9F5] font-semibold text-[#11241E]'
                          : 'border-[var(--kz-hairline)] bg-[#F3F1EA] text-[#3D524B]'
                      }`}
                    >
                      48–72 h (Gratuito)
                    </button>
                    <button
                      type="button"
                      onClick={() => setShippingMethod('express')}
                      className={`min-h-11 cursor-pointer border px-2.5 py-2 text-left text-[11.5px] transition-colors ${
                        shippingMethod === 'express'
                          ? 'border-[#7B1E32] bg-[#FAF9F5] font-semibold text-[#11241E]'
                          : 'border-[var(--kz-hairline)] bg-[#F3F1EA] text-[#3D524B]'
                      }`}
                    >
                      24–48 h (+1,99 €)
                    </button>
                  </div>
                </div>

                <div className="space-y-2 border-t border-[var(--kz-hairline)] pt-3">
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#3D524B]">
                    Pagamento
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

                <div className="space-y-1.5 border-t border-[var(--kz-hairline)] pt-3 text-[13px]">
                  <div className="flex justify-between text-[#3D524B]">
                    <span>Subtotal</span>
                    <span className="kz-data">{formatEUR(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#3D524B]">
                    <span>Envio</span>
                    <span className="kz-data">
                      {shippingFee === 0 ? 'Gratuito' : formatEUR(shippingFee)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[var(--kz-hairline)] pt-2 text-[15px] font-semibold text-[#11241E]">
                    <span>Total a pagar</span>
                    <span className="kz-data">{formatEUR(total)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="kz-btn flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 bg-[#7B1E32] px-5 py-3 text-[13px] font-medium uppercase tracking-[0.08em] text-[#FAF9F5] transition-colors hover:bg-[#5E1525]"
                >
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Confirmar encomenda</span>
                </button>

                <p className="flex items-center justify-center gap-1.5 text-[11.5px] text-[#3D524B]">
                  <Truck className="h-3.5 w-3.5 text-[#7B1E32]" aria-hidden="true" />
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
