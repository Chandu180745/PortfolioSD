import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { MapPin, Info, ArrowRight } from 'lucide-react';
import { HYDERABAD_LOCATIONS_DATA } from '@/data/locations';
import { cn } from '@/lib/utils';
import type { HyderabadLocality } from '@/types';

const CORRIDORS = [
  'All Corridors',
  'West Corridor',
  'Central Core',
  'North Corridor',
  'East Corridor',
  'South Corridor',
] as const;

export const HyderabadMapVisual: React.FC = () => {
  const [selectedCorridor, setSelectedCorridor] =
    useState<(typeof CORRIDORS)[number]>('All Corridors');
  const [activeLocality, setActiveLocality] = useState<HyderabadLocality>(
    HYDERABAD_LOCATIONS_DATA.localities[0]
  );

  const visibleLocalities =
    selectedCorridor === 'All Corridors'
      ? HYDERABAD_LOCATIONS_DATA.localities
      : HYDERABAD_LOCATIONS_DATA.localities.filter((l) => l.corridor === selectedCorridor);

  const ctrlX = (48 + activeLocality.x) / 2;
  const ctrlY = Math.min(48, activeLocality.y) - 10;

  return (
    <div className="space-y-6">
      {/* Corridor Filter */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#173F35]/20 pb-4">
        <div className="flex flex-wrap gap-2">
          {CORRIDORS.map((corridor) => {
            const active = selectedCorridor === corridor;
            return (
              <motion.button
                key={corridor}
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  setSelectedCorridor(corridor);
                  const first =
                    corridor === 'All Corridors'
                      ? HYDERABAD_LOCATIONS_DATA.localities[0]
                      : HYDERABAD_LOCATIONS_DATA.localities.find((l) => l.corridor === corridor);
                  if (first) setActiveLocality(first);
                }}
                className={cn(
                  'relative overflow-hidden border px-3.5 py-2 font-mono-tech text-[10px] tracking-[0.18em] uppercase transition-colors',
                  active
                    ? 'border-[#173F35] font-medium text-[#FFFFFF]'
                    : 'liquid-glass-white border-[#173F35]/20 text-[#173F35] hover:border-[#173F35] hover:text-[#0E2821]'
                )}
              >
                {active && (
                  <motion.span
                    layoutId="corridor-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-[#173F35]"
                  />
                )}
                <span className="relative z-10">{corridor}</span>
              </motion.button>
            );
          })}
        </div>

        <span className="bg-[#EBF2EE] px-3 py-1 font-mono-tech text-[10px] font-medium tracking-[0.2em] text-[#173F35] uppercase">
          {visibleLocalities.length} Localities Shown
        </span>
      </div>

      {/* Stylized Botanical Drafting Schematic + Light Frosted Locality Inspector */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Multi-Shade Green Drafting Map Canvas */}
        <div className="liquid-glass-forest relative aspect-[4/3] min-h-[280px] overflow-hidden p-4 sm:aspect-[16/11] sm:min-h-[360px] lg:col-span-7">
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            {/* Outer Ring Road loop */}
            <ellipse
              cx="48"
              cy="53"
              rx="42"
              ry="40"
              fill="none"
              stroke="#C2D6CD"
              strokeOpacity="0.35"
              strokeWidth="0.45"
              strokeDasharray="1.5 1.5"
            />
            {/* Animated concentric radar ring */}
            <motion.circle
              cx="48"
              cy="53"
              r="20"
              fill="none"
              stroke="#D8E7E0"
              strokeWidth="0.35"
              initial={{ opacity: 0.45, scale: 0.6 }}
              animate={{ opacity: 0, scale: 1.9 }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeOut' }}
              style={{ transformOrigin: '48px 53px' }}
            />
            <ellipse
              cx="48"
              cy="52"
              rx="23"
              ry="19"
              fill="none"
              stroke="#265E50"
              strokeOpacity="0.7"
              strokeWidth="0.45"
            />
            <line
              x1="5"
              y1="53"
              x2="95"
              y2="53"
              stroke="#D8E7E0"
              strokeOpacity="0.16"
              strokeWidth="0.3"
            />
            <line
              x1="48"
              y1="5"
              x2="48"
              y2="95"
              stroke="#D8E7E0"
              strokeOpacity="0.16"
              strokeWidth="0.3"
            />
            <path
              d="M 8 64 Q 32 61, 49 60 T 92 57"
              fill="none"
              stroke="#9CB3A4"
              strokeOpacity="0.35"
              strokeWidth="1.1"
            />
            {/* Curved Bezier trajectory arc to active locality */}
            <motion.path
              key={activeLocality.id}
              d={`M 48 53 Q ${ctrlX} ${ctrlY} ${activeLocality.x} ${activeLocality.y}`}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="0.65"
              strokeDasharray="1.6 1"
              initial={{ opacity: 0, strokeDashoffset: 24 }}
              animate={{ opacity: 0.9, strokeDashoffset: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>

          <div className="pointer-events-none absolute top-3 left-3 font-mono-tech text-[8px] tracking-[0.18em] text-[#D8E7E0] uppercase sm:top-4 sm:left-4 sm:text-[9px] sm:tracking-[0.22em]">
            HYDERABAD METROPOLITAN SCHEMATIC · ORR CORRIDORS
          </div>
          <div className="pointer-events-none absolute right-3 bottom-3 font-mono-tech text-[8px] tracking-[0.16em] text-[#C2D6CD] uppercase sm:right-4 sm:bottom-4 sm:text-[9px] sm:tracking-[0.2em]">
            17.3850° N · 78.4867° E
          </div>

          {HYDERABAD_LOCATIONS_DATA.localities.map((locality) => {
            const inFilter =
              selectedCorridor === 'All Corridors' || locality.corridor === selectedCorridor;
            const isSelected = activeLocality.id === locality.id;

            return (
              <button
                key={locality.id}
                type="button"
                onClick={() => setActiveLocality(locality)}
                onMouseEnter={() => setActiveLocality(locality)}
                aria-label={`Inspect ${locality.name}`}
                style={{ left: `${locality.x}%`, top: `${locality.y}%` }}
                className={cn(
                  'group absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-300 focus:outline-none',
                  inFilter ? 'opacity-100' : 'pointer-events-none opacity-20'
                )}
              >
                {isSelected && (
                  <span className="absolute -inset-2 animate-ping rounded-full bg-[#FFFFFF]/35" />
                )}
                <span
                  className={cn(
                    'relative flex h-3.5 w-3.5 items-center justify-center rounded-full border transition-transform duration-200',
                    isSelected
                      ? 'scale-125 border-[#173F35] bg-[#FFFFFF] shadow-[0_0_0_6px_rgba(255,255,255,0.28)]'
                      : 'border-[#C2D6CD] bg-[#0E2821] group-hover:scale-125 group-hover:bg-[#FFFFFF]'
                  )}
                />
                <span
                  className={cn(
                    'pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 px-1.5 py-0.5 font-mono-tech text-[9px] tracking-wider whitespace-nowrap uppercase transition-colors',
                    isSelected
                      ? 'z-20 block bg-[#FFFFFF] font-semibold text-[#0E2821]'
                      : 'hidden bg-[#0E2821]/90 text-[#FFFFFF]/85 group-hover:text-[#FFFFFF] sm:block'
                  )}
                >
                  {locality.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Frosted White & Cream Locality Inspector */}
        <div className="flex flex-col justify-between gap-5 lg:col-span-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeLocality.id}
              initial={{ opacity: 0, y: 12, clipPath: 'inset(0 0 12% 0)' }}
              animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28 }}
              className="liquid-glass-white p-6 text-[#0E2821]"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="bg-[#EBF2EE] px-2.5 py-1 font-mono-tech text-[10px] font-medium tracking-[0.22em] text-[#173F35] uppercase">
                  {activeLocality.corridor}
                </span>
                <MapPin className="h-4 w-4 text-[#173F35]" />
              </div>

              <h3 className="mt-3 font-display text-3xl text-[#0E2821] sm:text-4xl">
                {activeLocality.name}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#173F35]">
                {activeLocality.character}
              </p>

              <div className="mt-4 border-t border-[#173F35]/15 pt-4">
                <p className="font-mono-tech text-[10px] font-medium tracking-[0.18em] text-[#173F35] uppercase">
                  Available Support
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#265E50]">
                  Property management onboarding, periodic inspections, rental administration, and
                  consultancy shortlisting scoped to your property requirements.
                </p>
              </div>

              <div className="mt-5">
                <Link
                  to={`/contact?locality=${encodeURIComponent(activeLocality.name)}`}
                  className="inline-flex items-center gap-2 border border-[#173F35] bg-[#173F35] px-4 py-2.5 text-xs font-semibold tracking-[0.18em] text-[#FFFFFF] uppercase transition-all hover:bg-[#FFFFFF] hover:text-[#173F35] active:scale-[0.98]"
                >
                  <span>Enquire for {activeLocality.name}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* All Localities Quick Select */}
          <div className="liquid-glass-sage p-5 text-[#0E2821]">
            <p className="font-mono-tech text-[10px] font-medium tracking-[0.2em] text-[#173F35] uppercase">
              Service Coverage Directory
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {visibleLocalities.map((loc) => (
                <motion.button
                  key={loc.id}
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveLocality(loc)}
                  className={cn(
                    'border px-2.5 py-1 font-mono-tech text-[10px] tracking-wider uppercase transition-colors',
                    activeLocality.id === loc.id
                      ? 'border-[#173F35] bg-[#173F35] text-[#FFFFFF]'
                      : 'border-[#173F35]/20 bg-[#FFFFFF]/85 text-[#173F35] hover:border-[#173F35] hover:text-[#0E2821]'
                  )}
                >
                  {loc.name}
                </motion.button>
              ))}
            </div>
          </div>

          <div className="liquid-glass-sage flex items-start gap-3 border-l-2 border-l-[#173F35] p-4 text-xs leading-relaxed text-[#173F35]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#173F35]" />
            <p>{HYDERABAD_LOCATIONS_DATA.availabilityDisclaimer}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
