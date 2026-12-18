import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';

export type PaymentMethod =
  | 'Pagamento na entrega'
  | 'MB WAY'
  | 'Multibanco / Cartão';

export type ShippingMethod = 'standard' | 'express';

export interface CartItem {
  id: string;
  slug: string;
  title: string;
  price: number;
  regularPrice?: number;
  image: string;
  variantLabel?: string;
  quantity: number;
}

export type AddCartItemInput = Omit<CartItem, 'quantity'> & {
  quantity?: number;
};

interface PersistedCartState {
  items: CartItem[];
  paymentMethod: PaymentMethod;
  shippingMethod: ShippingMethod;
}

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  shippingCost: number;
  total: number;
  paymentMethod: PaymentMethod;
  shippingMethod: ShippingMethod;
  setPaymentMethod: (method: PaymentMethod) => void;
  setShippingMethod: (method: ShippingMethod) => void;
  addItem: (item: AddCartItemInput) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
}

const STORAGE_KEY = 'kalenza_pt_cesto_v1';
const EXPRESS_SHIPPING_FEE = 1.99;

const VALID_PAYMENT_METHODS: PaymentMethod[] = [
  'Pagamento na entrega',
  'MB WAY',
  'Multibanco / Cartão',
];

const DEFAULT_STATE: PersistedCartState = {
  items: [],
  paymentMethod: 'Pagamento na entrega',
  shippingMethod: 'standard',
};

function loadInitialCart(): PersistedCartState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedCartState>;
    const items = Array.isArray(parsed.items)
      ? parsed.items.filter(
          (item): item is CartItem =>
            Boolean(item) &&
            typeof item.id === 'string' &&
            typeof item.slug === 'string' &&
            typeof item.title === 'string' &&
            typeof item.price === 'number' &&
            typeof item.image === 'string' &&
            typeof item.quantity === 'number' &&
            item.quantity > 0
        )
      : [];

    const paymentMethod = VALID_PAYMENT_METHODS.includes(parsed.paymentMethod as PaymentMethod)
      ? (parsed.paymentMethod as PaymentMethod)
      : 'Pagamento na entrega';

    const shippingMethod: ShippingMethod =
      parsed.shippingMethod === 'express' ? 'express' : 'standard';

    return { items, paymentMethod, shippingMethod };
  } catch {
    return DEFAULT_STATE;
  }
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistedCartState>(loadInitialCart);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignora erros de quota ou modo privado
    }
  }, [state]);

  const addItem = useCallback((input: AddCartItemInput) => {
    const qtyToAdd = Math.max(1, Math.floor(input.quantity ?? 1));
    setState((prev) => {
      const existingIndex = prev.items.findIndex((item) => item.id === input.id);
      if (existingIndex >= 0) {
        const nextItems = prev.items.map((item, idx) =>
          idx === existingIndex
            ? { ...item, quantity: item.quantity + qtyToAdd }
            : item
        );
        return { ...prev, items: nextItems };
      }

      return {
        ...prev,
        items: [
          ...prev.items,
          {
            id: input.id,
            slug: input.slug,
            title: input.title,
            price: input.price,
            regularPrice: input.regularPrice,
            image: input.image,
            variantLabel: input.variantLabel,
            quantity: qtyToAdd,
          },
        ],
      };
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== id),
    }));
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    setState((prev) => {
      if (quantity <= 0) {
        return {
          ...prev,
          items: prev.items.filter((item) => item.id !== id),
        };
      }
      return {
        ...prev,
        items: prev.items.map((item) =>
          item.id === id ? { ...item, quantity: Math.floor(quantity) } : item
        ),
      };
    });
  }, []);

  const clearCart = useCallback(() => {
    setState((prev) => ({ ...prev, items: [] }));
  }, []);

  const setPaymentMethod = useCallback((paymentMethod: PaymentMethod) => {
    setState((prev) => ({ ...prev, paymentMethod }));
  }, []);

  const setShippingMethod = useCallback((shippingMethod: ShippingMethod) => {
    setState((prev) => ({ ...prev, shippingMethod }));
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = state.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const shippingCost =
      state.items.length > 0 && state.shippingMethod === 'express'
        ? EXPRESS_SHIPPING_FEE
        : 0;
    const total = subtotal + shippingCost;

    return {
      items: state.items,
      totalItems,
      subtotal,
      shippingCost,
      total,
      paymentMethod: state.paymentMethod,
      shippingMethod: state.shippingMethod,
      setPaymentMethod,
      setShippingMethod,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    };
  }, [state, setPaymentMethod, setShippingMethod, addItem, removeItem, updateQuantity, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart deve ser utilizado dentro de <CartProvider>.');
  }
  return ctx;
}
