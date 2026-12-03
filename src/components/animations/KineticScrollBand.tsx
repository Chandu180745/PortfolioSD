import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);

interface KineticScrollBandProps {
  children: React.ReactNode;
  className?: string;
  direction?: 'up' | 'left' | 'right';
}

/**
 * Lightweight GPU-accelerated scroll-triggered wrapper (transform + opacity only for 60fps scroll).
 */
export const KineticScrollBand: React.FC<KineticScrollBandProps> = ({
  children,
  className,
  direction = 'up',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !ref.current) return;

    const fromVars =
      direction === 'left'
        ? { x: -24, opacity: 0 }
        : direction === 'right'
          ? { x: 24, opacity: 0 }
          : { y: 24, opacity: 0 };

    const toVars =
      direction === 'left' || direction === 'right' ? { x: 0, opacity: 1 } : { y: 0, opacity: 1 };

    const ctx = gsap.context(() => {
      gsap.fromTo(ref.current, fromVars, {
        ...toVars,
        duration: 0.6,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 92%',
          once: true,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, [direction, reducedMotion]);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
};
