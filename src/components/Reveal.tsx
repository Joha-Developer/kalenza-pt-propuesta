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
  const [animate, setAnimate] = useState(false);
  const delay = (staggerIndex % 4) * 24;

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver !== 'function') return;

    const bounds = node.getBoundingClientRect();
    if (bounds.width && bounds.height && bounds.top < window.innerHeight && bounds.bottom > 0) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;

      setAnimate(!motionQuery.matches && !node.matches(':focus-within'));
      observer.disconnect();
    });

    const handleMotionChange = () => {
      if (motionQuery.matches) setAnimate(false);
    };

    observer.observe(node);
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      observer.disconnect();
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <Element
      ref={(node) => { ref.current = node; }}
      className={className}
      data-reveal={animate ? 'active' : undefined}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) setAnimate(false);
      }}
      onFocus={() => setAnimate(false)}
      style={delay ? ({ '--kz-reveal-delay': `${delay}ms` } as CSSProperties) : undefined}
    >
      {children}
    </Element>
  );
}
