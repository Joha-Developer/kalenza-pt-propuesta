import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import Lenis from 'lenis';
import type { ScrollToOptions } from 'lenis';

interface LenisContextValue {
  lenis: Lenis | null;
  scrollTo: (target: string | number | HTMLElement, options?: ScrollToOptions) => void;
  stop: () => void;
  start: () => void;
}

const LenisContext = createContext<LenisContextValue>({
  lenis: null,
  scrollTo: () => {},
  stop: () => {},
  start: () => {},
});

export function LenisProvider({ children }: { children: ReactNode }) {
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncMotion = () => {
      if (motionQuery.matches) {
        lenisRef.current?.destroy();
        lenisRef.current = null;
      } else if (!lenisRef.current) {
        lenisRef.current = new Lenis({
          autoRaf: true,
          duration: 1.15,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          syncTouch: false,
          prevent: (node) => Boolean(node.closest('dialog')),
        });
      }

      setLenisInstance(lenisRef.current);
    };

    motionQuery.addEventListener('change', syncMotion);
    syncMotion();

    return () => {
      motionQuery.removeEventListener('change', syncMotion);
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback(
    (target: string | number | HTMLElement, options?: ScrollToOptions) => {
      const offset = options?.offset ?? 0;
      const element = typeof target === 'string' ? document.querySelector(target) : target;
      if (element === null) return;

      const top = typeof element === 'number'
        ? element
        : window.scrollY + element.getBoundingClientRect().top;

      if (lenisRef.current) {
        lenisRef.current.scrollTo(top, options);
      } else {
        window.scrollTo({ top: top + offset, behavior: 'instant' });
      }
    },
    []
  );

  const stop = useCallback(() => {
    lenisRef.current?.stop();
  }, []);
  const start = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  const value = useMemo(
    () => ({ lenis: lenisInstance, scrollTo, stop, start }),
    [lenisInstance, scrollTo, stop, start]
  );

  return <LenisContext.Provider value={value}>{children}</LenisContext.Provider>;
}

export function useLenis(): LenisContextValue {
  return useContext(LenisContext);
}
