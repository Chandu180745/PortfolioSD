import React from 'react';
import { useInViewReveal } from '@/hooks/useInViewReveal';
import { cn } from '@/lib/utils';

interface StaggerGridProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  yOffset?: number;
}

/**
 * Lightweight IntersectionObserver grid reveal container using CSS transitions.
 */
export const StaggerGrid: React.FC<StaggerGridProps> = ({ children, className }) => {
  const { ref, visible, reducedMotion } = useInViewReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      style={
        reducedMotion
          ? undefined
          : {
              transitionProperty: 'opacity, transform',
              transitionDuration: '400ms',
              transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
            }
      }
      className={cn(
        visible || reducedMotion ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0',
        className
      )}
    >
      {children}
    </div>
  );
};
