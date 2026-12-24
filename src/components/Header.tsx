import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS, getProductsByCategory } from '../data/products';
import { useCart } from '../context/CartContext';
import { useRouter } from '../context/RouterContext';
import { assetUrl, formatEUR } from '../utils/format';

interface HeaderProps {
  onOpenCart: () => void;
}

export function Header({ onOpenCart }: HeaderProps) {
  const { totalItems } = useCart();
  const { currentPath, navigate, hrefFor } = useRouter();
  const [collectionOpen, setCollectionOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [hoveredCategorySlug, setHoveredCategorySlug] = useState<string>(CATEGORIES[0].slug);

  const headerRef = useRef<HTMLElement | null>(null);
  const mobileMenuRef = useRef<HTMLButtonElement | null>(null);
  const desktopMenuRef = useRef<HTMLButtonElement | null>(null);
  const mobileNavStartRef = useRef<HTMLAnchorElement | null>(null);
  const searchButtonRef = useRef<HTMLButtonElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setCollectionOpen(false);
    setSearchOpen(false);
    setQuery('');
  }, [currentPath]);

  useEffect(() => {
    if (searchOpen) {
      window.requestAnimationFrame(() => {
        searchInputRef.current?.focus();
      });
    }
  }, [searchOpen]);

  useEffect(() => {
    if (collectionOpen && mobileMenuRef.current?.offsetParent) {
      mobileNavStartRef.current?.focus();
    }
  }, [collectionOpen]);

  useEffect(() => {
    if (!collectionOpen && !searchOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;

      if (searchOpen) {
        setSearchOpen(false);
        setQuery('');
        searchButtonRef.current?.focus();
      } else {
        setCollectionOpen(false);
        const trigger = mobileMenuRef.current?.offsetParent ? mobileMenuRef : desktopMenuRef;
        trigger.current?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setCollectionOpen(false);
        setSearchOpen(false);
        setQuery('');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [collectionOpen, searchOpen]);

  const previewCategory = useMemo(
    () => CATEGORIES.find((c) => c.slug === hoveredCategorySlug) ?? CATEGORIES[0],
    [hoveredCategorySlug]
  );

  const normalizedQuery = query.trim().toLowerCase();

  const matchingProducts = useMemo(() => {
    if (!normalizedQuery) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(normalizedQuery) ||
        p.shortTitle.toLowerCase().includes(normalizedQuery) ||
        p.subtitle.toLowerCase().includes(normalizedQuery) ||
        p.categoryName.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const matchingCategories = useMemo(() => {
    if (!normalizedQuery) return [];
    return CATEGORIES.filter(
      (c) =>
        c.name.toLowerCase().includes(normalizedQuery) ||
        c.description.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const leftCategories = CATEGORIES.slice(0, 5);
  const rightCategories = CATEGORIES.slice(5, 10);

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    event.preventDefault();
    setCollectionOpen(false);
    setSearchOpen(false);
    setQuery('');
    navigate(to);
  };

  const toggleCollection = () => {
    setSearchOpen(false);
    setQuery('');
    setCollectionOpen((prev) => !prev);
  };

  const toggleSearch = () => {
    setCollectionOpen(false);
    setSearchOpen((prev) => {
      if (prev) setQuery('');
      return !prev;
    });
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-[var(--kz-hairline)] bg-[#F3F1EA]"
    >
      <div className="mx-auto grid h-14 max-w-[1380px] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center px-4 sm:px-8 lg:h-16 lg:px-10">
        <button
          ref={mobileMenuRef}
          type="button"
          onClick={toggleCollection}
          aria-label={collectionOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={collectionOpen}
          aria-controls="header-collection-panel"
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center justify-self-start text-[#11241E] hover:text-[#7B1E32] lg:hidden"
        >
          {collectionOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>

        <nav aria-label="Navegação principal" className="hidden items-center gap-6 lg:flex">
          <button
            ref={desktopMenuRef}
            type="button"
            onClick={toggleCollection}
            aria-expanded={collectionOpen}
            aria-controls="header-collection-panel"
            data-active={collectionOpen || currentPath.startsWith('/categoria/')}
            className="nav-link-editorial inline-flex min-h-11 cursor-pointer items-center gap-1.5 bg-transparent px-1 text-[13px] font-medium tracking-[0.02em] text-[#11241E] transition-colors hover:text-[#7B1E32]"
          >
            <span>Coleção</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                collectionOpen ? 'rotate-180 text-[#7B1E32]' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          <a
            href={hrefFor('/#catalogo')}
            onClick={(e) => handleNavClick(e, '/#catalogo')}
            className="nav-link-editorial hidden min-h-11 items-center px-1 text-[13px] font-medium tracking-[0.02em] text-[#11241E] transition-colors hover:text-[#7B1E32] md:inline-flex"
          >
            Novidades
          </a>
        </nav>

        {/* Centro: Wordmark KALENZA */}
        <a
          href={hrefFor('/')}
          onClick={(e) => handleNavClick(e, '/')}
          className="inline-flex min-h-11 items-center justify-center px-2 text-[#11241E]"
          aria-label="Kalenza — Página inicial"
        >
          <span className="kz-display text-[1.35rem] font-medium leading-none tracking-[0.14em] uppercase">
            KALENZA
          </span>
        </a>

        {/* Direita: Pesquisar + Cesto */}
        <div className="flex items-center justify-end lg:gap-4">
          <button
            ref={searchButtonRef}
            type="button"
            onClick={toggleSearch}
            aria-expanded={searchOpen}
            aria-controls="header-inline-search"
            className={`inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-2 px-2 text-[13px] font-medium transition-colors ${
              searchOpen ? 'text-[#7B1E32]' : 'text-[#11241E] hover:text-[#7B1E32]'
            }`}
            aria-label={searchOpen ? 'Fechar pesquisa' : 'Pesquisar no catálogo'}
          >
            {searchOpen ? (
              <X className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
            ) : (
              <Search className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
            )}
            <span className="hidden lg:inline">Pesquisar</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setCollectionOpen(false);
              setSearchOpen(false);
              onOpenCart();
            }}
            className="relative inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-2 px-2 text-[13px] font-medium text-[#11241E] transition-colors hover:text-[#7B1E32]"
            aria-label={`Abrir cesto (${totalItems} artigos)`}
          >
            <ShoppingBag className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
            <span className="hidden lg:inline">Cesto</span>
            <span
              aria-hidden="true"
              className={`kz-data absolute top-0.5 right-0 inline-flex min-w-4 items-center justify-center border px-0.5 text-[9px] leading-4 font-medium transition-colors lg:static lg:min-w-[22px] lg:px-1.5 lg:py-0.5 lg:text-[11px] ${
                totalItems > 0
                  ? 'border-[#7B1E32] bg-[#7B1E32] text-[#FAF9F5]'
                  : 'border-[var(--kz-hairline-strong)] bg-[#FAF9F5] text-[#11241E]'
              }`}
            >
              {totalItems > 99 ? '99+' : totalItems}
            </span>
          </button>
        </div>
      </div>

      {/* Painel Full-Bleed Coleção (#EAE6DA) */}
      {collectionOpen && (
        <nav
          id="header-collection-panel"
          aria-label="Coleção"
          data-lenis-prevent
          className="absolute top-full right-0 left-0 z-40 max-h-[calc(100dvh-3.5rem)] overflow-y-auto overscroll-contain border-t border-[var(--kz-hairline)] border-b border-b-[var(--kz-hairline-strong)] bg-[#EAE6DA] shadow-[var(--kz-shadow-float)] lg:max-h-[calc(100dvh-4rem)]"
        >
          <div className="mx-auto max-w-[1380px] px-4 py-6 sm:px-8 lg:px-10 lg:py-8">
            <a
              ref={mobileNavStartRef}
              href={hrefFor('/#catalogo')}
              onClick={(e) => handleNavClick(e, '/#catalogo')}
              className="mb-5 flex min-h-11 items-center justify-between gap-3 border border-[var(--kz-hairline-strong)] bg-[#FAF9F5] px-4 text-[13px] font-medium text-[#7B1E32] lg:hidden"
            >
              <span>Novidades — Coleção completa (17 peças)</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
              {/* 10 Categorias em 2 colunas 5+5 separadas por filetes 1px */}
              <div className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:col-span-8">
                {[leftCategories, rightCategories].map((group, groupIdx) => (
                  <ul
                    key={groupIdx}
                    className={`divide-y divide-[var(--kz-hairline)] border-t border-[var(--kz-hairline)] ${
                      groupIdx === 1 ? 'sm:border-t sm:border-b border-b' : 'sm:border-b'
                    }`}
                  >
                    {group.map((category) => {
                      const count = getProductsByCategory(category.slug).length;
                      const isActive =
                        currentPath === `/categoria/${category.slug}` ||
                        hoveredCategorySlug === category.slug;
                      return (
                        <li key={category.slug}>
                          <a
                            href={hrefFor(`/categoria/${category.slug}`)}
                            onClick={(e) => handleNavClick(e, `/categoria/${category.slug}`)}
                            aria-current={currentPath === `/categoria/${category.slug}` ? 'page' : undefined}
                            onMouseEnter={() => setHoveredCategorySlug(category.slug)}
                            onFocus={() => setHoveredCategorySlug(category.slug)}
                            className="group flex min-h-11 items-center justify-between gap-3 py-3 text-[#11241E] transition-colors hover:text-[#7B1E32]"
                          >
                            <span
                              className={`text-[14.5px] font-medium transition-colors ${
                                isActive ? 'text-[#7B1E32]' : 'text-[#11241E] group-hover:text-[#7B1E32]'
                              }`}
                            >
                              {category.name}
                            </span>
                            <span className="flex items-center gap-2.5">
                              <span className="kz-data text-[11.5px] text-[#3D524B]">
                                {count} {count === 1 ? 'peça' : 'peças'}
                              </span>
                              <ArrowRight
                                className="h-3.5 w-3.5 text-[#3D524B] transition-transform group-hover:translate-x-0.5 group-hover:text-[#7B1E32]"
                                aria-hidden="true"
                              />
                            </span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                ))}
              </div>

              {/* Preview 1:1 à direita em Desktop */}
              <div className="hidden lg:col-span-4 lg:flex lg:flex-col lg:border-l lg:border-[var(--kz-hairline)] lg:pl-8">
                <a
                  href={hrefFor(`/categoria/${previewCategory.slug}`)}
                  onClick={(e) => handleNavClick(e, `/categoria/${previewCategory.slug}`)}
                  className="group block"
                >
                  <div className="aspect-square w-full max-w-[240px] overflow-hidden border border-[var(--kz-hairline)] bg-[#FAF9F5]">
                    <img
                      src={assetUrl(previewCategory.image)}
                      alt={previewCategory.name}
                      width={240}
                      height={240}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="kz-display mt-3.5 text-[1.25rem] font-normal text-[#11241E] group-hover:text-[#7B1E32]">
                    {previewCategory.name}
                  </p>
                  <p className="mt-1 line-clamp-2 text-[12.5px] leading-relaxed text-[#3D524B]">
                    {previewCategory.description}
                  </p>
                  <span className="mt-2.5 inline-flex items-center gap-1.5 text-[12px] font-medium text-[#7B1E32] underline underline-offset-4">
                    Explorar divisão
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </nav>
      )}

      {/* Barra de Pesquisa Instantânea Inline */}
      {searchOpen && (
        <div
          id="header-inline-search"
          className="absolute top-full right-0 left-0 z-40 border-t border-[var(--kz-hairline)] border-b border-b-[var(--kz-hairline-strong)] bg-[#F3F1EA] shadow-[var(--kz-shadow-float)]"
        >
          <div className="border-b border-[var(--kz-hairline)] bg-[#FAF9F5]">
            <div className="mx-auto flex max-w-[1380px] items-center gap-3 px-4 py-2 sm:px-8 lg:px-10">
              <Search className="h-4 w-4 shrink-0 text-[#7B1E32]" aria-hidden="true" />
              <label htmlFor="header-search-input" className="sr-only">
                Pesquisar no catálogo Kalenza
              </label>
              <input
                ref={searchInputRef}
                id="header-search-input"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Procure por ByeMold, Amparo, Brasa, calçado, jardim..."
                className="min-h-11 w-full min-w-0 bg-transparent text-[16px] text-[#11241E] placeholder:text-[#3D524B]/80 focus:outline-none"
              />
              <span className="kz-data hidden shrink-0 text-[11.5px] text-[#3D524B] sm:inline">
                {matchingProducts.length} / {PRODUCTS.length}
              </span>
              <button
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  setQuery('');
                  searchButtonRef.current?.focus();
                }}
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center text-[#3D524B] hover:text-[#11241E]"
                aria-label="Fechar barra de pesquisa"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div data-lenis-prevent className="mx-auto max-h-[62dvh] max-w-[1380px] overflow-y-auto px-4 py-5 sm:px-8 lg:px-10">
            {matchingCategories.length > 0 && (
              <div className="mb-5 flex flex-wrap items-center gap-2 border-b border-[var(--kz-hairline)] pb-4">
                <span className="mr-1 text-[12px] font-medium text-[#3D524B]">Divisões:</span>
                {matchingCategories.map((cat) => (
                  <a
                    key={cat.slug}
                    href={hrefFor(`/categoria/${cat.slug}`)}
                    onClick={(e) => handleNavClick(e, `/categoria/${cat.slug}`)}
                    className="inline-flex min-h-11 items-center border border-[var(--kz-hairline-strong)] bg-[#FAF9F5] px-3.5 text-[12.5px] font-medium text-[#11241E] transition-colors hover:border-[#7B1E32] hover:text-[#7B1E32]"
                  >
                    {cat.name}
                  </a>
                ))}
              </div>
            )}

            {matchingProducts.length === 0 ? (
              <p className="py-6 text-[14px] text-[#3D524B]">
                Não encontrámos artigos para “{query}”. Experimente outro termo ou explore todas as peças em{' '}
                <a
                  href={hrefFor('/#catalogo')}
                  onClick={(e) => handleNavClick(e, '/#catalogo')}
                  className="text-[#7B1E32] underline underline-offset-4"
                >
                  Coleção completa
                </a>
                .
              </p>
            ) : (
              <ul className="grid grid-cols-1 gap-px bg-[var(--kz-hairline)] border border-[var(--kz-hairline)] sm:grid-cols-2 lg:grid-cols-3">
                {matchingProducts.map((product) => (
                  <li key={product.slug} className="bg-[#FAF9F5]">
                    <a
                      href={hrefFor(`/${product.slug}`)}
                      onClick={(e) => handleNavClick(e, `/${product.slug}`)}
                      className="group flex min-h-11 items-center justify-between gap-3 p-3.5 transition-colors hover:bg-[#EAE6DA]"
                    >
                      <div className="flex min-w-0 items-center gap-3.5">
                        <img
                          src={assetUrl(product.images[0])}
                          alt=""
                          width={56}
                          height={56}
                          className="h-14 w-14 shrink-0 border border-[var(--kz-hairline)] bg-[#F3F1EA] object-cover"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-[14px] font-medium text-[#11241E] group-hover:text-[#7B1E32]">
                            {product.shortTitle}
                          </p>
                          <p className="truncate text-[12px] text-[#3D524B]">
                            {product.categoryName}
                          </p>
                        </div>
                      </div>
                      <span className="kz-data shrink-0 text-[13px] font-medium text-[#11241E]">
                        {formatEUR(product.price)}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
