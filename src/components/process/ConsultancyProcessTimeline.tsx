import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CONSULTANCY_PROCESS_STEPS } from '@/data/realEstateConsultancy';
import { cn } from '@/lib/utils';

export const ConsultancyProcessTimeline: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = CONSULTANCY_PROCESS_STEPS[activeIdx];

  return (
    <div className="liquid-glass-white p-6 text-[#0E2821] sm:p-7">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {CONSULTANCY_PROCESS_STEPS.map((item, idx) => {
          const active = idx === activeIdx;
          const passed = idx <= activeIdx;
          return (
            <motion.button
              key={item.step}
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveIdx(idx)}
              className={cn(
                'relative flex flex-col justify-between overflow-hidden border p-4 text-left transition-colors',
                active
                  ? 'border-[#173F35] text-[#FFFFFF]'
                  : passed
                    ? 'border-[#173F35]/50 bg-[#EBF2EE] text-[#0E2821]'
                    : 'border-[#173F35]/15 bg-[#FFFFFF] text-[#0E2821] hover:border-[#173F35]'
              )}
            >
              {active && (
                <motion.span
                  layoutId="consultancy-step-pill"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  className="absolute inset-0 bg-[#173F35]"
                />
              )}
              <span
                className={cn(
                  'relative z-10 font-display text-3xl font-semibold',
                  active ? 'text-[#C2D6CD]' : 'text-[#173F35]'
                )}
              >
                {item.step}
              </span>
              <span className="relative z-10 mt-3 font-mono-tech text-[11px] font-medium tracking-[0.16em] uppercase">
                {item.title}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Animated Progress Track */}
      <div className="mt-5 h-1 w-full overflow-hidden bg-[#173F35]/15">
        <motion.div
          className="h-full bg-[#173F35]"
          animate={{ width: `${((activeIdx + 1) / CONSULTANCY_PROCESS_STEPS.length) * 100}%` }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      {/* Active Stage Spotlight */}
      <div className="mt-5 flex flex-col items-start justify-between gap-5 border-t border-[#173F35]/15 pt-5 sm:flex-row sm:items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.step}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.25 }}
          >
            <p className="font-mono-tech text-[10px] font-medium tracking-[0.22em] text-[#265E50] uppercase">
              Stage {current.step} / 06
            </p>
            <h3 className="mt-1 font-display text-3xl text-[#0E2821]">
              {current.step} — {current.title}
            </h3>
            <p className="mt-1.5 max-w-2xl text-base text-[#173F35]">{current.description}</p>
          </motion.div>
        </AnimatePresence>

        <button
          type="button"
          onClick={() =>
            setActiveIdx((prev) => (prev + 1) % CONSULTANCY_PROCESS_STEPS.length)
          }
          className="inline-flex shrink-0 items-center gap-2 border border-[#173F35] px-4 py-2.5 font-mono-tech text-[10px] tracking-[0.18em] text-[#173F35] uppercase transition-colors hover:bg-[#173F35] hover:text-[#FFFFFF]"
        >
          <span>Next Stage</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};
