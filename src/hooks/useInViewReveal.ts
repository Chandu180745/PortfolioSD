import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Lightweight IntersectionObserver-backed reveal hook.
 * Avoids ScrollTrigger synchronous layout recalculations on route switches.
 */
export function useInViewReveal<T extends HTMLElement = HTMLDivElement>(immediate = false) {
  const ref = useRef<T>(null);
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(immediate || reducedMotion);

  useEffect(() => {
    if (immediate || reducedMotion) {
      setVisible(true);
      return;
    }

    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: '0px 0px -32px 0px', threshold: 0.02 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate, reducedMotion]);

  return { ref, visible, reducedMotion };
}
