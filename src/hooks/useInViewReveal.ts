import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Lightweight IntersectionObserver-backed reveal hook tuned for both
 * responsive mobile scroll reveals and wide desktop grids.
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

    const checkInViewport = () => {
      const rect = el.getBoundingClientRect();
      return rect.top < window.innerHeight * 0.98 && rect.bottom > 0;
    };

    if (checkInViewport()) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: '40px 0px -4px 0px', threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate, reducedMotion]);

  return { ref, visible, reducedMotion };
}
