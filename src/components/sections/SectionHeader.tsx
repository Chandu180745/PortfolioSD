import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RevealText } from '@/components/animations/RevealText';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';
import type { ThemeEnvironment } from '@/types';

gsap.registerPlugin(ScrollTrigger);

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
  const indexRef = useRef<HTMLSpanElement>(null);
  const borderRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      if (indexRef.current) {
        gsap.fromTo(
          indexRef.current,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: indexRef.current,
              start: 'top 90%',
              once: true,
            },
          }
        );
      }

      if (borderRef.current) {
        gsap.fromTo(
          borderRef.current,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: borderRef.current,
              start: 'top 90%',
              once: true,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div className={cn('relative', className)}>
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
                  ref={indexRef}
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
                    'font-mono-tech text-[11px] tracking-[0.24em] uppercase',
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
          ref={borderRef}
          aria-hidden="true"
          className={cn(
            'h-px w-full',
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
