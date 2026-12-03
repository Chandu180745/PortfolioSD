import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);

interface StaggerGridProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  yOffset?: number;
}

/**
 * Lightweight scroll-triggered staggered reveal container using GPU transform + opacity.
 */
export const StaggerGrid: React.FC<StaggerGridProps> = ({
  children,
  className,
  stagger = 0.055,
  yOffset = 20,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    const items = Array.from(containerRef.current.children) as HTMLElement[];
    if (items.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { y: yOffset, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 92%',
            once: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion, stagger, yOffset]);

  return (
    <div ref={containerRef} className={cn(className)}>
      {children}
    </div>
  );
};
