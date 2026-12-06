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
 * Lightweight IntersectionObserver grid reveal container applying genuine
 * GPU-composited sequential CSS stagger delays to direct grid children.
 */
export const StaggerGrid: React.FC<StaggerGridProps> = ({
  children,
  className,
  stagger = 0.06,
}) => {
  const { ref, visible, reducedMotion } = useInViewReveal<HTMLDivElement>();

  return (
    <div ref={ref} className={className}>
      {React.Children.map(children, (child, idx) => {
        if (!React.isValidElement(child)) return child;

        const delaySeconds = Math.min(idx * stagger, 0.42);
        return (
          <div
            style={
              reducedMotion
                ? undefined
                : {
                    transitionProperty: 'opacity, transform',
                    transitionDuration: '520ms',
                    transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                    transitionDelay: `${delaySeconds}s`,
                  }
            }
            className={cn(
              'h-full',
              visible || reducedMotion ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
            )}
          >
            {child}
          </div>
        );
      })}
    </div>
  );
};
