import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver !== 'function') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;

      setAnimate(!motionQuery.matches);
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
    <div ref={ref} className={className} data-reveal={animate ? 'active' : undefined}>
      {children}
    </div>
  );
}
