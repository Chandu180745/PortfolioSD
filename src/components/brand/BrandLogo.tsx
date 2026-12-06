import React from 'react';
import sdLogo from '@/assets/sd-logo.png';
import { cn } from '@/lib/utils';

export interface BrandLogoProps {
  variant?: 'wordmark' | 'monogram';
  tone?: 'dark' | 'light' | 'monochrome';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

/**
 * Centralised official SD Consulting brand mark and dynamic wordmark component.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'wordmark',
  tone = 'light',
  size = 'md',
  className,
}) => {
  const palette = {
    light: {
      badge: 'bg-[#FFFFFF] border border-[#A77B4F]/55 shadow-[0_2px_8px_rgba(0,0,0,0.28)]',
      wordmark: '#F4F0E6',
      sub: '#C2D6CD',
    },
    dark: {
      badge: 'bg-[#FFFFFF] border border-[#173F35]/20 shadow-[0_2px_8px_rgba(14,40,33,0.08)]',
      wordmark: '#101613',
      sub: '#173F35',
    },
    monochrome: {
      badge: 'bg-[#FFFFFF] border border-current/20',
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
      <span
        className={cn(
          'relative flex shrink-0 items-center justify-center overflow-hidden p-0.5 transition-transform duration-300 group-hover/brand:scale-[1.03]',
          markSizes,
          palette.badge
        )}
      >
        <img
          src={sdLogo}
          alt="SD Consulting official monogram"
          decoding="async"
          className="h-full w-full object-contain"
        />
      </span>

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
