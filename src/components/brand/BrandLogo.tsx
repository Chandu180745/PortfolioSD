import React from 'react';
import { cn } from '@/lib/utils';

export interface BrandLogoProps {
  variant?: 'wordmark' | 'monogram';
  tone?: 'dark' | 'light' | 'monochrome';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Centralised temporary typographic & architectural brand mark for SD Consulting.
 * Replace this component's SVG / wordmark when final brand artwork is commissioned.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'wordmark',
  tone = 'light',
  size = 'md',
  className,
}) => {
  const palette = {
    light: {
      frame: '#A77B4F',
      pillar: '#173F35',
      letters: '#F4F0E6',
      wordmark: '#F4F0E6',
      sub: '#B8AD9B',
    },
    dark: {
      frame: '#A77B4F',
      pillar: '#173F35',
      letters: '#173F35',
      wordmark: '#101613',
      sub: '#173F35',
    },
    monochrome: {
      frame: 'currentColor',
      pillar: 'currentColor',
      letters: 'currentColor',
      wordmark: 'currentColor',
      sub: 'currentColor',
    },
  }[tone];

  const markSizes = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-14 w-14',
  }[size];

  const wordmarkSizes = {
    sm: 'text-sm tracking-[0.22em]',
    md: 'text-base tracking-[0.26em]',
    lg: 'text-xl tracking-[0.3em]',
  }[size];

  return (
    <span className={cn('inline-flex items-center gap-3 select-none', className)}>
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(markSizes, 'shrink-0')}
        aria-hidden="true"
      >
        {/* Outer architectural lintel frame */}
        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          stroke={palette.frame}
          strokeWidth="1.25"
        />
        {/* Inner structural corner columns */}
        <path
          d="M9 7V41M39 7V41"
          stroke={palette.pillar}
          strokeWidth="1"
          strokeOpacity="0.65"
        />
        {/* Architectural base plinth */}
        <line x1="9" y1="41" x2="39" y2="41" stroke={palette.frame} strokeWidth="1" />
        {/* Monogram letters */}
        <text
          x="24"
          y="29.5"
          textAnchor="middle"
          fill={palette.letters}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '18.5px',
            fontWeight: 600,
            letterSpacing: '0.1em',
          }}
        >
          SD
        </text>
      </svg>

      {variant === 'wordmark' && (
        <span className="flex flex-col leading-none">
          <span
            className={cn('font-display font-semibold uppercase', wordmarkSizes)}
            style={{ color: palette.wordmark }}
          >
            SD CONSULTING
          </span>
          <span
            className="mt-1 font-mono-tech text-[0.625rem] uppercase tracking-[0.22em] opacity-85"
            style={{ color: palette.sub }}
          >
            HYDERABAD
          </span>
        </span>
      )}
    </span>
  );
};
