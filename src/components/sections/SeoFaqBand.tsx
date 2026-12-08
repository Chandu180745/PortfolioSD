import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface SeoFaqItem {
  question: string;
  answer: string;
}

interface SeoFaqBandProps {
  heading: string;
  description?: string;
  items: readonly SeoFaqItem[];
  theme?: 'light' | 'botanical';
}

export const SeoFaqBand: React.FC<SeoFaqBandProps> = ({
  heading,
  items,
  theme = 'light',
}) => {
  const [openIdx, setOpenIdx] = useState<number>(-1);

  return (
    <section
      aria-label="Frequently Asked Questions"
      className={cn(
        'border-t border-[#173F35]/20 py-10 sm:py-14',
        theme === 'botanical' ? 'bg-[#FFFFFF] text-[#0E2821]' : 'bg-[#F4F0E6] text-[#0E2821]'
      )}
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-medium tracking-tight text-[#0E2821] sm:text-3xl">
          {heading}
        </h2>

        <div className="mt-6 divide-y divide-[#173F35]/20 border border-[#173F35] bg-[#FFFFFF]">
          {items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors hover:bg-[#F4F8F6]"
                >
                  <span className="font-display text-lg font-medium text-[#0E2821] sm:text-xl">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 shrink-0 text-[#173F35] transition-transform duration-200',
                      isOpen && 'rotate-180'
                    )}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[#173F35]/15 bg-[#F4F8F6] px-5 py-3.5 text-sm leading-relaxed text-[#173F35]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
