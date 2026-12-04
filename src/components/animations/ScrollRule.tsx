import React from 'react';
import { useInViewReveal } from '@/hooks/useInViewReveal';
import { cn } from '@/lib/utils';

interface ScrollRuleProps {
  theme?: 'dark' | 'light';
  className?: string;
}

/**
 * Architectural hairline divider that reveals smoothly via GPU scaleX without ScrollTrigger overhead.
 */
export const ScrollRule: React.FC<ScrollRuleProps> = ({ theme = 'dark', className }) => {
  const { ref, visible, reducedMotion } = useInViewReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={
        reducedMotion
          ? undefined
          : {
              transformOrigin: 'left center',
              transitionProperty: 'transform, opacity',
              transitionDuration: '480ms',
              transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
            }
      }
      className={cn(
        'h-px w-full',
        visible || reducedMotion ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0',
        theme === 'light' ? 'bg-[#173F35]/20' : 'bg-[#B8AD9B]/25',
        className
      )}
    />
  );
};
