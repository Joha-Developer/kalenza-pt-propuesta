import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { getCategoryBySlug, getProductBySlug } from '../data/products';
import { getInfoPageBySlug } from '../data/infoPages';
import { useLenis } from './LenisContext';

export type ResolvedRoute =
  | { type: 'home'; path: '/'; isNotFound: false }
  | { type: 'category'; path: string; slug: string; isNotFound: false }
  | { type: 'product'; path: string; slug: string; isNotFound: false }
  | { type: 'info'; path: string; slug: string; isNotFound: false }
  | { type: 'not-found'; path: string; isNotFound: true };

interface RouterContextValue {
  route: ResolvedRoute;
  currentPath: string;
  isNotFound: boolean;
  navigate: (to: string, options?: { replace?: boolean }) => void;
  hrefFor: (to: string) => string;
}

const DEFAULT_TITLE = 'Kalenza — Objetos práticos para a sua casa | Portugal';
const DEFAULT_DESCRIPTION =
  'Kalenza — Objetos práticos para a sua casa em Portugal. Envio em 48–72h úteis e pagamento na entrega, MB WAY ou Multibanco.';

function getNormalizedBase(): string {
  const raw = import.meta.env.BASE_URL || '/';
  const withLeading = raw.startsWith('/') ? raw : `/${raw}`;
  return withLeading.endsWith('/') ? withLeading.slice(0, -1) : withLeading;
}

function stripBase(pathname: string): string {
  const base = getNormalizedBase();
  let stripped = pathname;

  if (base && pathname.startsWith(base)) {
    stripped = pathname.slice(base.length);
  }

  if (!stripped || stripped === '') {
    return '/';
  }

  const normalized = stripped.startsWith('/') ? stripped : `/${stripped}`;
  if (normalized.length > 1 && normalized.endsWith('/')) {
    return normalized.slice(0, -1);
  }
  return normalized;
}

function buildFullHref(to: string): string {
  const base = getNormalizedBase();
  const [rawPath, hashPart] = to.split('#');
  const cleanPath = !rawPath || rawPath === '/' ? '/' : rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
  const fullPath = base ? `${base}${cleanPath}` : cleanPath;
  return hashPart ? `${fullPath}#${hashPart}` : fullPath;
}

export function resolvePath(pathname: string): ResolvedRoute {
  const path = pathname === '/' ? '/' : pathname.replace(/\/+$/, '') || '/';

  if (path === '/' || path === '/index.html') {
    return { type: 'home', path: '/', isNotFound: false };
  }

  if (path.startsWith('/categoria/')) {
    const slug = path.slice('/categoria/'.length);
    if (slug && !slug.includes('/') && getCategoryBySlug(slug)) {
      return { type: 'category', path, slug, isNotFound: false };
    }
    return { type: 'not-found', path, isNotFound: true };
  }

  const cleanSlug = path.slice(1);
  if (!cleanSlug.includes('/')) {
    if (getProductBySlug(cleanSlug)) {
      return { type: 'product', path, slug: cleanSlug, isNotFound: false };
    }
    if (getInfoPageBySlug(cleanSlug)) {
      return { type: 'info', path, slug: cleanSlug, isNotFound: false };
    }
  }

  return { type: 'not-found', path, isNotFound: true };
}

function getMetadataForRoute(route: ResolvedRoute): { title: string; description: string } {
  switch (route.type) {
    case 'home':
      return { title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION };
    case 'category': {
      const cat = getCategoryBySlug(route.slug);
      return {
        title: cat ? `${cat.name} — Kalenza Portugal` : DEFAULT_TITLE,
        description: cat?.description ?? DEFAULT_DESCRIPTION,
      };
    }
    case 'product': {
      const product = getProductBySlug(route.slug);
      return {
        title: product ? `${product.title} — Kalenza Portugal` : DEFAULT_TITLE,
        description: product?.subtitle ?? DEFAULT_DESCRIPTION,
      };
    }
    case 'info': {
      const page = getInfoPageBySlug(route.slug);
      return {
        title: page ? `${page.title} — Kalenza Portugal` : DEFAULT_TITLE,
        description: page?.metaDescription ?? DEFAULT_DESCRIPTION,
      };
    }
    case 'not-found':
      return {
        title: 'Página não encontrada — Kalenza Portugal',
        description: DEFAULT_DESCRIPTION,
      };
  }
}

const RouterContext = createContext<RouterContextValue | null>(null);

export function RouterProvider({ children }: { children: ReactNode }) {
  const { scrollTo } = useLenis();
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window === 'undefined') return '/';
    return stripBase(window.location.pathname);
  });

  const route = useMemo(() => resolvePath(currentPath), [currentPath]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const { title, description } = getMetadataForRoute(route);
    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }
  }, [route]);

  const scrollToHash = useCallback((hash: string, immediate = false) => {
    const target = document.getElementById(hash);
    if (target) {
      const margin = Number.parseFloat(window.getComputedStyle(target).scrollMarginTop);
      scrollTo(target, { offset: Number.isFinite(margin) ? -margin : 0, immediate });
    }
  }, [scrollTo]);

  const scrollToHashOrTop = useCallback(
    (hash?: string) => {
      if (hash) {
        window.requestAnimationFrame(() => scrollToHash(hash));
      } else {
        scrollTo(0, { immediate: true });
      }
    },
    [scrollTo, scrollToHash]
  );

  useEffect(() => {
    const initialHash = window.location.hash.slice(1);
    const initialFrame = initialHash
      ? window.requestAnimationFrame(() => scrollToHash(initialHash, true))
      : null;

    const handlePopState = () => {
      setCurrentPath(stripBase(window.location.pathname));
      scrollToHashOrTop(window.location.hash.slice(1));
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      if (initialFrame !== null) window.cancelAnimationFrame(initialFrame);
      window.removeEventListener('popstate', handlePopState);
    };
  }, [scrollToHashOrTop, scrollToHash]);

  const navigate = useCallback(
    (to: string, options?: { replace?: boolean }) => {
      if (typeof window === 'undefined') return;

      const [rawPath, hashPart] = to.split('#');
      const targetPath = !rawPath || rawPath === '' ? currentPath : rawPath === '/' ? '/' : rawPath.startsWith('/') ? rawPath.replace(/\/+$/, '') : `/${rawPath.replace(/\/+$/, '')}`;
      const fullHref = buildFullHref(to);

      if (targetPath === currentPath && hashPart) {
        window.history.replaceState({}, '', fullHref);
        scrollToHashOrTop(hashPart);
        return;
      }

      if (options?.replace) {
        window.history.replaceState({}, '', fullHref);
      } else {
        window.history.pushState({}, '', fullHref);
      }

      setCurrentPath(targetPath);
      scrollToHashOrTop(hashPart);
    },
    [currentPath, scrollToHashOrTop]
  );

  const hrefFor = useCallback((to: string) => buildFullHref(to), []);

  const value = useMemo<RouterContextValue>(
    () => ({
      route,
      currentPath,
      isNotFound: route.isNotFound,
      navigate,
      hrefFor,
    }),
    [route, currentPath, navigate, hrefFor]
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter deve ser utilizado dentro de <RouterProvider>.');
  }
  return ctx;
}
