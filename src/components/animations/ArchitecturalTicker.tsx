import React from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';

interface ArchitecturalTickerProps {
  items?: string[];
  theme?: 'dark' | 'light';
  className?: string;
}

const DEFAULT_ITEMS = [
  'PROPERTY MANAGEMENT',
  'SUPERVISED OVERSIGHT',
  'NRI PROPERTY CARE',
  'TENANT COORDINATION',
  'PERIODIC INSPECTIONS',
  'FINANCIAL TRANSPARENCY',
  'REAL ESTATE CONSULTANCY',
  'HYDERABAD · TELANGANA',
];

export const ArchitecturalTicker: React.FC<ArchitecturalTickerProps> = ({
  items = DEFAULT_ITEMS,
  theme = 'dark',
  className,
}) => {
  const reducedMotion = useReducedMotion();
  const isLight = theme === 'light';

  const trackContent = (
    <div className="flex shrink-0 items-center gap-8 pr-8">
      {items.map((item) => (
        <span key={item} className="inline-flex items-center gap-8">
          <span
            className={cn(
              'font-mono-tech text-[11px] tracking-[0.28em] whitespace-nowrap uppercase',
              isLight ? 'text-[#173F35]' : 'text-[#F4F0E6]/85'
            )}
          >
            {item}
          </span>
          <span className="h-1.5 w-1.5 rotate-45 bg-[#A77B4F]" aria-hidden="true" />
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={cn(
        'relative overflow-hidden border-y py-4 select-none',
        isLight
          ? 'border-[#173F35]/15 bg-[#ebe4d5]'
          : 'border-[#FFFFFF]/18 bg-[#0d1310]',
        className
      )}
    >
      {reducedMotion ? (
        <div className="flex flex-wrap justify-center gap-6 px-6">{trackContent}</div>
      ) : (
        <div className="group flex overflow-hidden">
          <motion.div
            className="flex shrink-0"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 34, ease: 'linear', repeat: Infinity }}
          >
            {trackContent}
            {trackContent}
          </motion.div>
        </div>
      )}
    </div>
  );
};
