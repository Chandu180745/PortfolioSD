import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';

interface WorkflowStep {
  step: string;
  title: string;
  detail: string;
}

interface InteractiveWorkflowDiagramProps {
  title: string;
  eyebrow?: string;
  steps: WorkflowStep[];
  theme?: 'dark' | 'light' | 'botanical';
  footerNote?: string;
}

export const InteractiveWorkflowDiagram: React.FC<InteractiveWorkflowDiagramProps> = ({
  title,
  steps,
  theme = 'botanical',
  footerNote,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const reducedMotion = useReducedMotion();
  const isDarkGreen = theme === 'dark';
  const current = steps[activeIndex];

  useEffect(() => {
    if (!autoPlay || reducedMotion) return;
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % steps.length);
    }, 3200);
    return () => clearInterval(id);
  }, [autoPlay, reducedMotion, steps.length]);

  return (
    <div
      className={cn(
        'p-6 sm:p-7',
        isDarkGreen
          ? 'liquid-glass-forest text-[#FFFFFF]'
          : 'liquid-glass-white text-[#0E2821]'
      )}
    >
      <div
        className={cn(
          'flex flex-wrap items-center justify-between gap-4 border-b pb-4',
          isDarkGreen ? 'border-[#C2D6CD]/20' : 'border-[#173F35]/15'
        )}
      >
        <h3 className="font-display text-2xl font-medium sm:text-3xl">{title}</h3>

        <div className="flex items-center gap-3">
          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setAutoPlay((p) => !p)}
              className={cn(
                'inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono-tech text-[10px] tracking-[0.16em] uppercase transition-colors',
                isDarkGreen
                  ? 'border-[#C2D6CD]/30 text-[#D8E7E0] hover:border-[#FFFFFF] hover:text-[#FFFFFF]'
                  : 'border-[#173F35]/25 bg-[#FFFFFF] text-[#173F35] hover:border-[#173F35]'
              )}
            >
              {autoPlay ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              <span>{autoPlay ? 'Live Cycle' : 'Paused'}</span>
            </button>
          )}
          <span
            className={cn(
              'font-mono-tech text-[10px] tracking-[0.18em] uppercase',
              isDarkGreen ? 'text-[#C2D6CD]' : 'text-[#173F35]'
            )}
          >
            Step {current.step} / {String(steps.length).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Step Selector Track */}
      <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((item, idx) => {
          const active = idx === activeIndex;
          return (
            <motion.button
              key={item.step + item.title}
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.985 }}
              transition={{ type: 'spring', stiffness: 420, damping: 30 }}
              onClick={() => {
                setAutoPlay(false);
                setActiveIndex(idx);
              }}
              className={cn(
                'relative flex items-start gap-3 overflow-hidden border p-4 text-left transition-colors',
                active
                  ? isDarkGreen
                    ? 'border-[#FFFFFF] text-[#0E2821]'
                    : 'border-[#173F35] text-[#FFFFFF]'
                  : isDarkGreen
                    ? 'border-[#C2D6CD]/20 bg-[#173F35]/35 text-[#FFFFFF] hover:border-[#C2D6CD]/50'
                    : 'border-[#173F35]/15 bg-[#FFFFFF]/80 text-[#0E2821] hover:border-[#173F35]/45'
              )}
            >
              {active && (
                <motion.span
                  layoutId={`workflow-step-${title}`}
                  transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                  className={cn(
                    'absolute inset-0',
                    isDarkGreen ? 'bg-[#FFFFFF]' : 'bg-[#173F35]'
                  )}
                />
              )}
              <span
                className={cn(
                  'relative z-10 font-mono-tech text-xs font-semibold',
                  active
                    ? isDarkGreen
                      ? 'text-[#173F35]'
                      : 'text-[#C2D6CD]'
                    : isDarkGreen
                      ? 'text-[#C2D6CD]'
                      : 'text-[#265E50]'
                )}
              >
                {item.step}
              </span>
              <div className="relative z-10">
                <p className="text-sm font-medium">{item.title}</p>
                <p
                  className={cn(
                    'mt-1 text-xs leading-relaxed',
                    active
                      ? isDarkGreen
                        ? 'text-[#173F35]'
                        : 'text-[#EBF2EE]'
                      : isDarkGreen
                        ? 'text-[#D8E7E0]'
                        : 'text-[#265E50]'
                  )}
                >
                  {item.detail}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Live Animated Signal Spotlight & Progress Bar */}
      <div className="mt-5 space-y-3">
        <div
          className={cn(
            'h-1 w-full overflow-hidden',
            isDarkGreen ? 'bg-[#C2D6CD]/20' : 'bg-[#173F35]/15'
          )}
        >
          <motion.div
            className={cn('h-full', isDarkGreen ? 'bg-[#FFFFFF]' : 'bg-[#173F35]')}
            initial={false}
            animate={{ width: `${((activeIndex + 1) / steps.length) * 100}%` }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.step}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.25 }}
            className={cn(
              'flex flex-wrap items-center justify-between gap-2 border px-4 py-3 text-xs',
              isDarkGreen
                ? 'border-[#C2D6CD]/25 bg-[#0E2821]/60 text-[#FFFFFF]'
                : 'border-[#173F35]/15 bg-[#EBF2EE]/75 text-[#0E2821]'
            )}
          >
            <span
              className={cn(
                'font-mono-tech font-medium',
                isDarkGreen ? 'text-[#C2D6CD]' : 'text-[#173F35]'
              )}
            >
              ACTIVE STAGE {current.step}: {current.title.toUpperCase()}
            </span>
            <span className={isDarkGreen ? 'text-[#FFFFFF]/90' : 'text-[#173F35]'}>
              {current.detail}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>

      {footerNote && (
        <p
          className={cn(
            'mt-4 border-l-2 pl-3 text-xs leading-relaxed',
            isDarkGreen
              ? 'border-[#C2D6CD] text-[#D8E7E0]'
              : 'border-[#173F35] text-[#173F35]'
          )}
        >
          {footerNote}
        </p>
      )}
    </div>
  );
};
