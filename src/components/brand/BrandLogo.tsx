import React from 'react';
import sdLogoDark from '@/assets/sd-logo.png';
import sdLogoLight from '@/assets/sd-logo-light.png';
import { cn } from '@/lib/utils';

export interface BrandLogoProps {
  variant?: 'wordmark' | 'monogram';
  tone?: 'dark' | 'light' | 'monochrome';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

/**
 * Centralised official SD Consulting brand mark (transparent background) and dynamic wordmark.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'wordmark',
  tone = 'light',
  size = 'md',
  className,
}) => {
  const isLightInk = tone === 'light';
  const logoSrc = isLightInk ? sdLogoLight : sdLogoDark;

  const palette = {
    light: {
      wordmark: '#F4F0E6',
      sub: '#C2D6CD',
    },
    dark: {
      wordmark: '#101613',
      sub: '#173F35',
    },
    monochrome: {
      wordmark: 'currentColor',
      sub: 'currentColor',
    },
  }[tone];

  const markSizes = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-14 w-14',
    xl: 'h-16 w-16',
  }[size];

  const wordmarkSizes = {
    sm: 'text-sm tracking-[0.22em]',
    md: 'text-base tracking-[0.26em]',
    lg: 'text-xl tracking-[0.3em]',
    xl: 'text-2xl tracking-[0.32em]',
  }[size];

  return (
    <span className={cn('group/brand inline-flex items-center gap-3 select-none', className)}>
      <img
        src={logoSrc}
        alt="SD Consulting official monogram"
        decoding="async"
        className={cn(
          'shrink-0 object-contain transition-transform duration-300 group-hover/brand:scale-[1.04]',
          markSizes
        )}
      />

      {variant === 'wordmark' && (
        <span className="flex flex-col leading-none">
          <span
            className={cn('font-display font-semibold uppercase', wordmarkSizes)}
            style={{ color: palette.wordmark }}
          >
            SD CONSULTING
          </span>
          <span
            className="mt-1 font-mono-tech text-[9px] tracking-[0.26em] uppercase opacity-85"
            style={{ color: palette.sub }}
          >
            HYDERABAD
          </span>
        </span>
      )}
    </span>
  );
};
