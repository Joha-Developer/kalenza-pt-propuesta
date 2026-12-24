import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'article';
  staggerIndex?: number;
}

export function Reveal({
  children,
  className = '',
  as: Element = 'div',
  staggerIndex = 0,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [phase, setPhase] = useState<'pending' | 'active'>();
  const stagger = staggerIndex % 4;

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver !== 'function') return;

    const bounds = node.getBoundingClientRect();
    if (bounds.width && bounds.height && bounds.top < window.innerHeight && bounds.bottom > 0) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobileQuery = window.matchMedia('(width < 768px)');
    let observer: IntersectionObserver | undefined;
    let settled = false;

    const observe = () => {
      if (settled) return;
      observer?.disconnect();
      const threshold = mobileQuery.matches ? 0.08 : 0;
      observer = new IntersectionObserver(([entry], currentObserver) => {
        if (settled || currentObserver !== observer) return;
        if (!entry?.isIntersecting || entry.intersectionRatio < threshold) return;

        settled = true;
        setPhase(!motionQuery.matches && !node.matches(':focus-within') ? 'active' : undefined);
        currentObserver.disconnect();
      }, mobileQuery.matches ? { rootMargin: '0px 0px -48px 0px', threshold } : undefined);
      observer.observe(node);
    };

    const handleMotionChange = () => {
      if (motionQuery.matches) setPhase(undefined);
    };
    const handleFocus = () => {
      settled = true;
      observer?.disconnect();
      setPhase(undefined);
    };

    if (!motionQuery.matches) setPhase('pending');
    observe();
    motionQuery.addEventListener('change', handleMotionChange);
    mobileQuery.addEventListener('change', observe);
    node.addEventListener('focusin', handleFocus);

    return () => {
      observer?.disconnect();
      motionQuery.removeEventListener('change', handleMotionChange);
      mobileQuery.removeEventListener('change', observe);
      node.removeEventListener('focusin', handleFocus);
    };
  }, []);

  return (
    <Element
      ref={(node) => { ref.current = node; }}
      className={className}
      data-reveal={phase}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) setPhase(undefined);
      }}
      style={stagger ? ({ '--kz-reveal-stagger': stagger } as CSSProperties) : undefined}
    >
      {children}
    </Element>
  );
}
