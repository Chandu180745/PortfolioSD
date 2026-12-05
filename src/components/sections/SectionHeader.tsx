import React from 'react';
import { RevealText } from '@/components/animations/RevealText';
import { useInViewReveal } from '@/hooks/useInViewReveal';
import { cn } from '@/lib/utils';
import type { ThemeEnvironment } from '@/types';

interface SectionHeaderProps {
  index?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  theme?: ThemeEnvironment | 'botanical';
  align?: 'left' | 'split';
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  index,
  eyebrow,
  title,
  description,
  theme = 'dark',
  align = 'left',
  className,
}) => {
  const isLight = theme === 'light';
  const isBotanical = theme === 'botanical';
  const { ref, visible, reducedMotion } = useInViewReveal<HTMLDivElement>();

  return (
    <div ref={ref} className={cn('relative', className)}>
      <div
        className={cn(
          align === 'split'
            ? 'grid grid-cols-1 items-end gap-6 pb-7 lg:grid-cols-12'
            : 'max-w-3xl pb-2'
        )}
      >
        <div className={cn(align === 'split' && 'lg:col-span-7')}>
          {(index || eyebrow) && (
            <div className="mb-3 flex items-center gap-3">
              {index && (
                <span
                  className={cn(
                    'font-display text-3xl leading-none font-semibold sm:text-4xl',
                    isBotanical ? 'text-[#173F35]' : 'text-[#A77B4F]'
                  )}
                >
                  {index}
                </span>
              )}
              {eyebrow && (
                <span
                  className={cn(
                    'font-mono-tech text-[0.6875rem] tracking-[0.22em] uppercase',
                    isBotanical
                      ? 'text-[#265E50]'
                      : isLight
                        ? 'text-[#173F35]'
                        : 'text-[#A77B4F]'
                  )}
                >
                  {eyebrow}
                </span>
              )}
            </div>
          )}

          <RevealText
            as="h2"
            className={cn(
              'text-section-fluid font-display font-medium tracking-tight',
              isBotanical ? 'text-[#0E2821]' : isLight ? 'text-[#101613]' : 'text-[#F4F0E6]'
            )}
          >
            {title}
          </RevealText>
        </div>

        {description && (
          <div className={cn(align === 'split' ? 'lg:col-span-5' : 'mt-5')}>
            <RevealText
              as="p"
              delay={0.08}
              className={cn(
                'text-base leading-relaxed',
                isBotanical
                  ? 'text-[#173F35]'
                  : isLight
                    ? 'text-[#173F35]/85'
                    : 'text-[#B8AD9B]'
              )}
            >
              {description}
            </RevealText>
          </div>
        )}
      </div>

      {align === 'split' && (
        <div
          aria-hidden="true"
          style={
            reducedMotion
              ? undefined
              : {
                  transformOrigin: 'left center',
                  transitionProperty: 'transform, opacity',
                  transitionDuration: '500ms',
                  transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                }
          }
          className={cn(
            'h-px w-full',
            visible || reducedMotion ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0',
            isBotanical
              ? 'bg-[#173F35]/20'
              : isLight
                ? 'bg-[#B8AD9B]/55'
                : 'bg-[#B8AD9B]/20'
          )}
        />
      )}
    </div>
  );
};
