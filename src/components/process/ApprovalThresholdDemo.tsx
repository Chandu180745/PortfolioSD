import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Wrench, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const SCENARIOS = [
  {
    id: 'routine',
    label: 'Routine Upkeep Request',
    trigger: 'Periodic inspection identifies minor tap washer wear or AC filter servicing.',
    steps: [
      'Observation logged with photo record during inspection',
      'Fair rate verified cleanly against agreed maintenance standards',
      'Staff manually assigns verified trade technician',
      'Before/after verification photo & invoice uploaded to statement',
    ],
    rule: 'Handled hassle-free by SD Consulting with complete photo & invoice transparency.',
  },
  {
    id: 'significant',
    label: 'Comprehensive Repair',
    trigger: 'Waterproofing, electrical panel upgrade, or major carpentry repair required.',
    steps: [
      'Technical condition observation & scope note prepared',
      'Written repair estimates collected and audited for fair pricing',
      'Transparent cost log added to property file prior to execution',
      'Manual vendor scheduling, execution check & reconciled ledger entry',
    ],
    rule: 'Supervised manually from estimate to completion; owners stay completely tension-free.',
  },
] as const;

export const ApprovalThresholdDemo: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = SCENARIOS[activeIdx];

  return (
    <div className="liquid-glass-white flex h-full flex-col justify-between p-6 text-[#0E2821] sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#173F35]/15 pb-4">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="h-4 w-4 text-[#173F35]" />
          <span className="font-mono-tech text-[10px] font-medium tracking-[0.22em] text-[#173F35] uppercase">
            Hassle-Free Maintenance &amp; Manual Vendor Scenario
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {SCENARIOS.map((sc, idx) => {
            const active = idx === activeIdx;
            return (
              <motion.button
                key={sc.id}
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => setActiveIdx(idx)}
                className={cn(
                  'relative overflow-hidden border px-3.5 py-2 font-mono-tech text-[10px] tracking-[0.16em] uppercase transition-colors',
                  active
                    ? 'border-[#173F35] text-[#FFFFFF]'
                    : 'border-[#173F35]/25 bg-[#FFFFFF] text-[#173F35] hover:border-[#173F35]'
                )}
              >
                {active && (
                  <motion.span
                    layoutId="approval-scenario-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-[#173F35]"
                  />
                )}
                <span className="relative z-10">{sc.label}</span>
              </motion.button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12"
        >
          <div className="liquid-glass-sage p-5 lg:col-span-4">
            <div className="flex items-center gap-2 font-mono-tech text-[10px] font-medium tracking-[0.18em] text-[#173F35] uppercase">
              <Wrench className="h-3.5 w-3.5 text-[#173F35]" />
              <span>Trigger Example</span>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-[#0E2821]">{current.trigger}</p>
            <p className="mt-3 border-t border-[#173F35]/15 pt-3 text-xs text-[#173F35]">
              {current.rule}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-8">
            {current.steps.map((step, i) => (
              <div key={step} className="liquid-glass-sage flex items-start gap-3 p-4">
                <span className="font-mono-tech text-xs font-semibold text-[#173F35]">
                  0{i + 1}
                </span>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#173F35]" />
                  <p className="text-xs leading-relaxed text-[#0E2821]">{step}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
