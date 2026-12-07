import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface SeoFaqItem {
  question: string;
  answer: string;
}

interface SeoFaqBandProps {
  sectionIndex?: string;
  heading: string;
  description: string;
  items: readonly SeoFaqItem[];
  theme?: 'light' | 'botanical';
}

export const SeoFaqBand: React.FC<SeoFaqBandProps> = ({
  sectionIndex = '04',
  heading,
  description,
  items,
  theme = 'light',
}) => {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <section
      aria-label="Frequently Asked Questions"
      className={cn(
        'border-t border-[#173F35]/15 py-14 sm:py-18',
        theme === 'botanical' ? 'bg-[#FFFFFF] text-[#0E2821]' : 'bg-[#F4F0E6] text-[#0E2821]'
      )}
    >
      <div className="mx-auto max-w-[96rem] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#A77B4F] uppercase">
              {sectionIndex} · Common Questions
            </span>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#0E2821] sm:text-4xl">
              {heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#173F35]">{description}</p>
          </div>

          <div className="divide-y divide-[#173F35]/15 border border-[#173F35]/20 bg-[#FFFFFF] lg:col-span-8">
            {items.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#F4F8F6] sm:px-6 sm:py-5"
                  >
                    <span className="font-display text-xl font-medium text-[#0E2821] sm:text-2xl">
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
                    <div className="border-t border-[#173F35]/10 bg-[#F4F8F6]/70 px-5 py-4 text-sm leading-relaxed text-[#173F35] sm:px-6">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
