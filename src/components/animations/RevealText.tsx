import React from 'react';
import { useInViewReveal } from '@/hooks/useInViewReveal';
import { cn } from '@/lib/utils';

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
  const { ref, visible, reducedMotion } = useInViewReveal<HTMLDivElement>(immediate);

  return (
    <Tag
      ref={ref as React.RefObject<never>}
      style={
        reducedMotion
          ? undefined
          : {
              transitionProperty: 'opacity, transform',
              transitionDuration: '560ms',
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
              transitionDelay: `${Math.min(delay, 0.28)}s`,
              willChange: visible ? 'auto' : 'transform, opacity',
            }
      }
      className={cn(
        visible || reducedMotion ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0',
        className
      )}
    >
      {children}
    </Tag>
  );
};
