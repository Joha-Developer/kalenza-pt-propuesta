const eurFormatter = new Intl.NumberFormat('pt-PT', {
  style: 'currency',
  currency: 'EUR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const dateFormatter = new Intl.DateTimeFormat('pt-PT', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
});

/**
 * Formata um valor numérico em Euros segundo a norma pt-PT (ex.: 34,99 €).
 */
export function formatEUR(amount: number): string {
  return eurFormatter.format(amount);
}

/**
 * Resolve o caminho completo de um recurso em public/, respeitando o base do Vite.
 */
export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = path.replace(/^\/+/, '');
  return `${normalizedBase}${normalizedPath}`;
}

function addBusinessDays(startDate: Date, businessDays: number): Date {
  const result = new Date(startDate);
  let remaining = businessDays;

  while (remaining > 0) {
    result.setDate(result.getDate() + 1);
    const day = result.getDay();
    if (day !== 0 && day !== 6) {
      remaining -= 1;
    }
  }

  return result;
}

export interface ShippingTimeline {
  mode: 'standard' | 'express';
  label: string;
  windowHours: string;
  estimatedRange: string;
  minDate: Date;
  maxDate: Date;
}

/**
 * Calcula a janela estimada de entrega em dias úteis para Portugal.
 */
export function getPortugalShippingTimeline(
  mode: 'standard' | 'express' = 'standard',
  referenceDate: Date = new Date()
): ShippingTimeline {
  const minDays = mode === 'express' ? 1 : 2;
  const maxDays = mode === 'express' ? 2 : 3;

  const minDate = addBusinessDays(referenceDate, minDays);
  const maxDate = addBusinessDays(referenceDate, maxDays);

  return {
    mode,
    label: mode === 'express' ? 'Envio Expresso 24–48h' : 'Envio Gratuito 48–72h',
    windowHours: mode === 'express' ? '24–48 horas úteis' : '48–72 horas úteis',
    estimatedRange: `${dateFormatter.format(minDate)} – ${dateFormatter.format(maxDate)}`,
    minDate,
    maxDate,
  };
}
