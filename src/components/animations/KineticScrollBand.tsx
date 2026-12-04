import React from 'react';
import { useInViewReveal } from '@/hooks/useInViewReveal';
import { cn } from '@/lib/utils';

interface KineticScrollBandProps {
  children: React.ReactNode;
  className?: string;
  direction?: 'up' | 'left' | 'right';
}

/**
 * Lightweight IntersectionObserver reveal wrapper (zero GSAP ScrollTrigger overhead).
 */
export const KineticScrollBand: React.FC<KineticScrollBandProps> = ({
  children,
  className,
  direction = 'up',
}) => {
  const { ref, visible, reducedMotion } = useInViewReveal<HTMLDivElement>();

  const hiddenTransform =
    direction === 'left'
      ? '-translate-x-4 opacity-0'
      : direction === 'right'
        ? 'translate-x-4 opacity-0'
        : 'translate-y-4 opacity-0';

  return (
    <div
      ref={ref}
      style={
        reducedMotion
          ? undefined
          : {
              transitionProperty: 'opacity, transform',
              transitionDuration: '420ms',
              transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
            }
      }
      className={cn(
        visible || reducedMotion ? 'translate-x-0 translate-y-0 opacity-100' : hiddenTransform,
        className
      )}
    >
      {children}
    </div>
  );
};
