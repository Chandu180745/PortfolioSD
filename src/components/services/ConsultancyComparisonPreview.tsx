import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Layers } from 'lucide-react';
import { ILLUSTRATIVE_COMPARISON_PROPERTIES } from '@/data/realEstateConsultancy';
import { cn } from '@/lib/utils';

export const ConsultancyComparisonPreview: React.FC = () => {
  const [selectedIds, setSelectedIds] = useState<string[]>(['comp-a', 'comp-b']);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((item) => item !== id) : prev;
      }
      return [...prev, id];
    });
  };

  return (
    <div id="comparison" className="liquid-glass-white overflow-hidden text-[#0E2821]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#173F35]/20 bg-[#173F35] px-6 py-3 text-[#FFFFFF]">
        <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#EBF2EE] uppercase">
          ILLUSTRATIVE COMPARISON MATRIX ONLY — FICTIONAL EXAMPLES FOR DEMONSTRATION
        </span>
        <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#C2D6CD] uppercase">
          Shortlisting &amp; Comparison Tool
        </span>
      </div>

      <div className="p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#173F35]/15 pb-4">
          <div>
            <p className="font-mono-tech text-[10px] font-medium tracking-[0.2em] text-[#265E50] uppercase">
              Compare Shortlisted Options
            </p>
            <h3 className="mt-1 font-display text-2xl text-[#0E2821] sm:text-3xl">
              Side-by-Side Characteristic Review
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {ILLUSTRATIVE_COMPARISON_PROPERTIES.map((prop) => {
              const active = selectedIds.includes(prop.id);
              return (
                <motion.button
                  key={prop.id}
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => toggleSelect(prop.id)}
                  className={cn(
                    'inline-flex items-center gap-2 border px-3 py-1.5 font-mono-tech text-[10px] tracking-[0.16em] uppercase transition-colors',
                    active
                      ? 'border-[#173F35] bg-[#173F35] font-semibold text-[#FFFFFF]'
                      : 'border-[#173F35]/25 bg-[#FFFFFF] text-[#173F35] hover:border-[#173F35]'
                  )}
                >
                  <Layers className="h-3 w-3" />
                  <span>{prop.label}</span>
                </motion.button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {ILLUSTRATIVE_COMPARISON_PROPERTIES.filter((p) => selectedIds.includes(p.id)).map(
              (prop, idx) => (
                <motion.div
                  layout
                  key={prop.id}
                  initial={{ opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className={cn(
                    'flex flex-col justify-between p-5 transition-colors',
                    idx === 1 ? 'liquid-glass-sage' : 'liquid-glass-sage'
                  )}
                >
                  <div>
                    <span className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#173F35] uppercase">
                      {prop.label}
                    </span>
                    <h4 className="mt-2 font-display text-2xl text-[#0E2821]">{prop.category}</h4>
                    <p className="mt-1 font-mono-tech text-[11px] text-[#265E50]">
                      {prop.locality}
                    </p>

                    <dl className="mt-4 space-y-2 border-t border-b border-[#173F35]/15 py-3.5 text-xs">
                      <div className="flex justify-between gap-2">
                        <dt className="text-[#265E50]">Configuration</dt>
                        <dd className="text-right font-medium text-[#0E2821]">
                          {prop.configuration}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-[#265E50]">Area (Example)</dt>
                        <dd className="text-right font-medium text-[#0E2821]">
                          {prop.builtUpArea}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-[#265E50]">Budget Basis</dt>
                        <dd className="text-right font-semibold text-[#173F35]">
                          {prop.indicativeBudgetBand}
                        </dd>
                      </div>
                    </dl>

                    <ul className="mt-4 space-y-2">
                      {prop.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2 text-xs text-[#0E2821]/90">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#173F35]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 border-t border-[#173F35]/15 pt-4">
                    <p className="font-mono-tech text-[9px] font-medium tracking-[0.18em] text-[#173F35] uppercase">
                      Evaluation Note
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#173F35]">
                      {prop.evaluationNotes}
                    </p>
                  </div>
                </motion.div>
              )
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
