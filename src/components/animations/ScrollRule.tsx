import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);

interface ScrollRuleProps {
  theme?: 'dark' | 'light';
  className?: string;
}

/**
 * Architectural hairline divider that draws smoothly across on scroll.
 */
export const ScrollRule: React.FC<ScrollRuleProps> = ({ theme = 'dark', className }) => {
  const lineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !lineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0, transformOrigin: 'left center' },
        {
          scaleX: 1,
          duration: 1.05,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: lineRef.current,
            start: 'top 92%',
            once: true,
          },
        }
      );
    }, lineRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div
      ref={lineRef}
      aria-hidden="true"
      className={cn(
        'h-px w-full',
        theme === 'light' ? 'bg-[#173F35]/20' : 'bg-[#B8AD9B]/25',
        className
      )}
    />
  );
};
