import { useEffect, useRef, useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { useCart } from '../context/CartContext';
import { useRouter } from '../context/RouterContext';
import { assetUrl } from '../utils/format';

interface HeaderProps {
  onOpenCart: () => void;
  onOpenSearch: () => void;
}

export function Header({ onOpenCart, onOpenSearch }: HeaderProps) {
  const { totalItems } = useCart();
  const { currentPath, navigate, hrefFor } = useRouter();
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    setMegaMenuOpen(false);
    setMobileMenuOpen(false);
  }, [currentPath]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMegaMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMegaMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, []);

  const clearCloseTimeout = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const handleMouseEnterMega = () => {
    clearCloseTimeout();
    setMegaMenuOpen(true);
  };

  const handleMouseLeaveMega = () => {
    clearCloseTimeout();
    closeTimeoutRef.current = window.setTimeout(() => {
      setMegaMenuOpen(false);
    }, 160);
  };

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    event.preventDefault();
    setMegaMenuOpen(false);
    setMobileMenuOpen(false);
    navigate(to);
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-[var(--hairline)] bg-[#F6F5F0]/92 backdrop-blur-md"
      onMouseLeave={handleMouseLeaveMega}
    >
      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Wordmark */}
        <a
          href={hrefFor('/')}
          onClick={(e) => handleNavClick(e, '/')}
          className="inline-flex items-center gap-2 text-[var(--ink-primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-primary)]"
          aria-label="Kalenza — Página inicial"
        >
          <span className="font-editorial text-[1.65rem] font-normal leading-none tracking-[-0.03em]">
            kalenza
          </span>
          <span
            className="inline-block h-[6px] w-[6px] bg-[#1A3F7A]"
            aria-hidden="true"
          />
        </a>

        {/* Primary Desktop Nav */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-8 text-[13px] font-medium tracking-[0.02em] text-[var(--ink-primary)] lg:flex"
        >
          <div
            className="relative py-2"
            onMouseEnter={handleMouseEnterMega}
          >
            <button
              type="button"
              onClick={() => setMegaMenuOpen((prev) => !prev)}
              aria-expanded={megaMenuOpen}
              aria-controls="header-categories-megamenu"
              data-active={megaMenuOpen || currentPath.startsWith('/categoria/')}
              className="nav-link-editorial cursor-pointer bg-transparent p-0 text-[13px] font-medium tracking-[0.02em] text-[var(--ink-primary)]"
            >
              Categorias
            </button>
          </div>

          <a
            href={hrefFor('/#catalogo')}
            onClick={(e) => handleNavClick(e, '/#catalogo')}
            className="nav-link-editorial"
          >
            Catálogo
          </a>

          <a
            href={hrefFor('/#curadoria')}
            onClick={(e) => handleNavClick(e, '/#curadoria')}
            className="nav-link-editorial"
          >
            Curadoria
          </a>

          <a
            href={hrefFor('/apoio-ao-cliente')}
            onClick={(e) => handleNavClick(e, '/apoio-ao-cliente')}
            data-active={currentPath === '/apoio-ao-cliente'}
            className="nav-link-editorial"
          >
            Apoio
          </a>
        </nav>

        {/* Actions: Pesquisar + Cesto + Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-6">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-2 text-[13px] font-medium text-[var(--ink-primary)] transition-colors hover:text-[#1A3F7A]"
            aria-label="Pesquisar no catálogo"
          >
            <Search className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
            <span className="hidden sm:inline">Pesquisar</span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-2 text-[13px] font-medium text-[var(--ink-primary)] transition-colors hover:text-[#1A3F7A]"
            aria-label={`Abrir cesto (${totalItems} artigos)`}
          >
            <ShoppingBag className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
            <span>Cesto</span>
            <span
              className="inline-flex min-w-[20px] items-center justify-center border border-[var(--hairline)] bg-[var(--bg-surface)] px-1.5 py-0.5 text-[11px] font-semibold tabular-nums text-[var(--ink-primary)]"
            >
              {totalItems}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-[var(--hairline)] text-[var(--ink-primary)] lg:hidden"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Desktop 3-Column Megamenu */}
      {megaMenuOpen && (
        <div
          id="header-categories-megamenu"
          onMouseEnter={handleMouseEnterMega}
          onMouseLeave={handleMouseLeaveMega}
          className="hidden border-t border-[var(--hairline)] bg-[#F6F5F0] lg:block"
        >
          <div className="mx-auto max-w-[1380px] px-10 py-8">
            <div className="mb-5 flex items-baseline justify-between border-b border-[var(--hairline)] pb-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                Índice de categorias — Portugal
              </p>
              <a
                href={hrefFor('/#categorias')}
                onClick={(e) => handleNavClick(e, '/#categorias')}
                className="text-[12px] font-medium text-[#1A3F7A] hover:underline"
              >
                Ver índice completo
              </a>
            </div>

            <div className="grid grid-cols-3 gap-x-10 gap-y-4">
              {CATEGORIES.map((category, idx) => (
                <a
                  key={category.slug}
                  href={hrefFor(`/categoria/${category.slug}`)}
                  onClick={(e) => handleNavClick(e, `/categoria/${category.slug}`)}
                  className="group flex items-center gap-3.5 border-b border-[var(--hairline)]/60 pb-3 transition-colors hover:border-[#1A3F7A]"
                >
                  <img
                    src={assetUrl(category.image)}
                    alt=""
                    width={48}
                    height={48}
                    className="h-12 w-12 shrink-0 bg-[var(--bg-surface)] object-cover"
                    loading="lazy"
                  />
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2">
                      <span className="text-[11px] font-medium tabular-nums text-[var(--ink-muted)]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="truncate text-[14px] font-medium text-[var(--ink-primary)] group-hover:text-[#1A3F7A]">
                        {category.name}
                      </span>
                    </div>
                    <p className="truncate text-[12px] text-[var(--ink-muted)]">
                      {category.description}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Panel */}
      {mobileMenuOpen && (
        <div className="border-t border-[var(--hairline)] bg-[#F6F5F0] px-5 py-6 lg:hidden">
          <nav aria-label="Navegação móvel" className="space-y-5">
            <div className="flex flex-wrap gap-5 border-b border-[var(--hairline)] pb-4 text-[14px] font-medium">
              <a
                href={hrefFor('/#catalogo')}
                onClick={(e) => handleNavClick(e, '/#catalogo')}
                className="text-[var(--ink-primary)] hover:text-[#1A3F7A]"
              >
                Catálogo
              </a>
              <a
                href={hrefFor('/#curadoria')}
                onClick={(e) => handleNavClick(e, '/#curadoria')}
                className="text-[var(--ink-primary)] hover:text-[#1A3F7A]"
              >
                Curadoria
              </a>
              <a
                href={hrefFor('/apoio-ao-cliente')}
                onClick={(e) => handleNavClick(e, '/apoio-ao-cliente')}
                className="text-[var(--ink-primary)] hover:text-[#1A3F7A]"
              >
                Apoio ao Cliente
              </a>
            </div>

            <div>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                Categorias
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {CATEGORIES.map((category, idx) => (
                  <a
                    key={category.slug}
                    href={hrefFor(`/categoria/${category.slug}`)}
                    onClick={(e) => handleNavClick(e, `/categoria/${category.slug}`)}
                    className="flex items-center gap-3 border-b border-[var(--hairline)]/60 py-2 text-[14px] text-[var(--ink-primary)]"
                  >
                    <span className="text-[11px] tabular-nums text-[var(--ink-muted)]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{category.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
