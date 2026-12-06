import React from 'react';
import { useInViewReveal } from '@/hooks/useInViewReveal';
import { cn } from '@/lib/utils';

interface KineticScrollBandProps {
  children: React.ReactNode;
  className?: string;
  direction?: 'up' | 'left' | 'right';
}

/**
 * GPU-composited IntersectionObserver scroll reveal band with smooth deceleration.
 */
export const KineticScrollBand: React.FC<KineticScrollBandProps> = ({
  children,
  className,
  direction = 'up',
}) => {
  const { ref, visible, reducedMotion } = useInViewReveal<HTMLDivElement>();

  const hiddenTransform =
    direction === 'left'
      ? '-translate-x-6 scale-[0.99] opacity-0'
      : direction === 'right'
        ? 'translate-x-6 scale-[0.99] opacity-0'
        : 'translate-y-7 scale-[0.99] opacity-0';

  return (
    <div
      ref={ref}
      style={
        reducedMotion
          ? undefined
          : {
              transitionProperty: 'opacity, transform',
              transitionDuration: '620ms',
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
              willChange: visible ? 'auto' : 'transform, opacity',
            }
      }
      className={cn(
        visible || reducedMotion
          ? 'translate-x-0 translate-y-0 scale-100 opacity-100'
          : hiddenTransform,
        className
      )}
    >
      {children}
    </div>
  );
};
