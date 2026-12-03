import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);

interface RevealTextProps {
  children: React.ReactNode;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'div';
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export const RevealText: React.FC<RevealTextProps> = ({
  children,
  as: Tag = 'div',
  className,
  delay = 0,
  immediate = false,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !ref.current) return;

    const ctx = gsap.context(() => {
      if (immediate) {
        gsap.fromTo(
          ref.current,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85, delay, ease: 'power3.out' }
        );
      } else {
        gsap.fromTo(
          ref.current,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            delay,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: ref.current,
              start: 'top 90%',
              once: true,
            },
          }
        );
      }
    }, ref);

    return () => ctx.revert();
  }, [delay, immediate, reducedMotion]);

  return (
    <Tag ref={ref as React.RefObject<never>} className={cn(className)}>
      {children}
    </Tag>
  );
};
