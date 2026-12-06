import React from 'react';
import { useInViewReveal } from '@/hooks/useInViewReveal';
import { cn } from '@/lib/utils';

interface ScrollRuleProps {
  theme?: 'dark' | 'light';
  className?: string;
}

/**
 * Architectural hairline divider that draws cleanly from left-to-right via GPU scaleX.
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
              transitionDuration: '720ms',
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
            }
      }
      className={cn(
        'relative h-px w-full',
        visible || reducedMotion ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0',
        theme === 'light'
          ? 'bg-gradient-to-r from-[#173F35]/40 via-[#A77B4F]/45 to-[#173F35]/10'
          : 'bg-gradient-to-r from-[#A77B4F]/60 via-[#B8AD9B]/30 to-transparent',
        className
      )}
    />
  );
};
