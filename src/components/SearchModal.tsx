import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { useNativeDialog } from '../hooks/useNativeDialog';
import { useRouter } from '../context/RouterContext';
import { assetUrl, formatEUR } from '../utils/format';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const { dialogRef, open, close } = useNativeDialog({
    lightDismiss: true,
    onClose,
  });
  const { navigate, hrefFor } = useRouter();
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (isOpen) {
      open();
    } else {
      close();
    }
  }, [isOpen, open, close]);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
    }
  }, [isOpen]);

  const normalized = query.trim().toLowerCase();

  const matchingProducts = useMemo(() => {
    if (!normalized) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(normalized) ||
        p.subtitle.toLowerCase().includes(normalized) ||
        p.categoryName.toLowerCase().includes(normalized)
    );
  }, [normalized]);

  const matchingCategories = useMemo(() => {
    if (!normalized) return CATEGORIES.slice(0, 5);
    return CATEGORIES.filter(
      (c) =>
        c.name.toLowerCase().includes(normalized) ||
        c.description.toLowerCase().includes(normalized)
    );
  }, [normalized]);

  const handleSelect = (event: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    event.preventDefault();
    close();
    navigate(to);
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="search-modal-title"
      data-lenis-prevent
      className="w-[min(94vw,680px)] max-h-[85dvh] overflow-hidden bg-[#F6F5F0]"
    >
      <div className="flex max-h-[85dvh] flex-col">
        <div className="flex items-center justify-between border-b border-[var(--hairline)] px-6 py-4">
          <h1
            id="search-modal-title"
            className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--ink-muted)]"
          >
            Pesquisar no catálogo Kalenza
          </h1>
          <button
            type="button"
            onClick={() => close()}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center text-[var(--ink-muted)] transition-colors hover:text-[var(--ink-primary)]"
            aria-label="Fechar pesquisa"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="border-b border-[var(--hairline)] px-6 py-4">
          <label htmlFor="kalenza-search-input" className="sr-only">
            Pesquisar artigos ou categorias
          </label>
          <div className="flex items-center gap-3">
            <Search className="h-4 w-4 shrink-0 text-[#1A3F7A]" aria-hidden="true" />
            <input
              id="kalenza-search-input"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Procure por BlenderPro, sapatilhas, lona, berbequim..."
              autoFocus
              className="w-full bg-transparent text-[15px] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/70 focus:outline-none"
            />
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-6">
          {matchingCategories.length > 0 && (
            <div className="mb-6">
              <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                Categorias
              </p>
              <div className="flex flex-wrap gap-2">
                {matchingCategories.map((cat) => (
                  <a
                    key={cat.slug}
                    href={hrefFor(`/categoria/${cat.slug}`)}
                    onClick={(e) => handleSelect(e, `/categoria/${cat.slug}`)}
                    className="border border-[var(--hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-[12.5px] font-medium text-[var(--ink-primary)] transition-colors hover:border-[#1A3F7A] hover:text-[#1A3F7A]"
                  >
                    {cat.name}
                  </a>
                ))}
              </div>
            </div>
          )}

          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              {normalized ? `Resultados (${matchingProducts.length})` : 'Sugestões em destaque'}
            </p>

            {matchingProducts.length === 0 ? (
              <p className="py-8 text-center text-[14px] text-[var(--ink-muted)]">
                Não encontrámos artigos para "{query}". Experimente outro termo ou explore as categorias acima.
              </p>
            ) : (
              <ul className="divide-y divide-[var(--hairline)]">
                {matchingProducts.map((product) => (
                  <li key={product.slug}>
                    <a
                      href={hrefFor(`/${product.slug}`)}
                      onClick={(e) => handleSelect(e, `/${product.slug}`)}
                      className="group flex items-center justify-between gap-4 py-3"
                    >
                      <div className="flex min-w-0 items-center gap-4">
                        <img
                          src={assetUrl(product.images[0])}
                          alt=""
                          width={56}
                          height={56}
                          className="h-14 w-14 shrink-0 bg-[var(--bg-surface)] object-cover"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-[14px] font-medium text-[var(--ink-primary)] group-hover:text-[#1A3F7A]">
                            {product.title}
                          </p>
                          <p className="truncate text-[12.5px] text-[var(--ink-muted)]">
                            {product.categoryName} · {formatEUR(product.price)}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform group-hover:translate-x-1 group-hover:text-[#1A3F7A]" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}
