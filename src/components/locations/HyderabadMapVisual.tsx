import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Building2, Compass, Info, MapPin, Search, ShieldCheck } from 'lucide-react';
import { HYDERABAD_LOCATIONS_DATA } from '@/data/locations';
import { cn } from '@/lib/utils';
import type { HyderabadLocality } from '@/types';

export type CorridorFilter =
  | 'All Corridors'
  | 'West Corridor'
  | 'Central Core'
  | 'North Corridor'
  | 'East Corridor'
  | 'South Corridor';

const CORRIDORS: readonly CorridorFilter[] = [
  'All Corridors',
  'West Corridor',
  'Central Core',
  'North Corridor',
  'East Corridor',
  'South Corridor',
];

interface HyderabadMapVisualProps {
  selectedCorridor?: CorridorFilter;
  onCorridorChange?: (corridor: CorridorFilter) => void;
}

export const HyderabadMapVisual: React.FC<HyderabadMapVisualProps> = ({
  selectedCorridor: controlledCorridor,
  onCorridorChange,
}) => {
  const [internalCorridor, setInternalCorridor] = useState<CorridorFilter>('All Corridors');
  const selectedCorridor = controlledCorridor ?? internalCorridor;

  const [activeLocality, setActiveLocality] = useState<HyderabadLocality>(
    HYDERABAD_LOCATIONS_DATA.localities[0]
  );
  const [searchQuery, setSearchQuery] = useState('');

  const handleSelectCorridor = (corridor: CorridorFilter) => {
    if (onCorridorChange) {
      onCorridorChange(corridor);
    } else {
      setInternalCorridor(corridor);
    }
    const firstMatch =
      corridor === 'All Corridors'
        ? HYDERABAD_LOCATIONS_DATA.localities[0]
        : HYDERABAD_LOCATIONS_DATA.localities.find((l) => l.corridor === corridor);
    if (firstMatch) setActiveLocality(firstMatch);
  };

  // Ensure activeLocality stays synced when controlled corridor changes externally
  const displayedLocality = useMemo(() => {
    if (selectedCorridor === 'All Corridors' || activeLocality.corridor === selectedCorridor) {
      return activeLocality;
    }
    return (
      HYDERABAD_LOCATIONS_DATA.localities.find((l) => l.corridor === selectedCorridor) ??
      activeLocality
    );
  }, [activeLocality, selectedCorridor]);

  const visibleLocalities = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return HYDERABAD_LOCATIONS_DATA.localities.filter((l) => {
      const corridorMatch =
        selectedCorridor === 'All Corridors' || l.corridor === selectedCorridor;
      const queryMatch =
        !q ||
        l.name.toLowerCase().includes(q) ||
        l.character.toLowerCase().includes(q) ||
        l.corridor.toLowerCase().includes(q);
      return corridorMatch && queryMatch;
    });
  }, [selectedCorridor, searchQuery]);

  const ctrlX = (48 + displayedLocality.x) / 2;
  const ctrlY = Math.min(48, displayedLocality.y) - 10;

  return (
    <div className="space-y-6">
      {/* Corridor Filter Rail + Search + Active Count */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#173F35]/20 pb-4 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-2">
          {CORRIDORS.map((corridor) => {
            const active = selectedCorridor === corridor;
            return (
              <motion.button
                key={corridor}
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => handleSelectCorridor(corridor)}
                className={cn(
                  'relative overflow-hidden border px-3.5 py-2 font-mono-tech text-[10px] tracking-[0.16em] uppercase transition-colors',
                  active
                    ? 'border-[#0E2821] font-semibold text-[#FFFFFF]'
                    : 'bg-[#FFFFFF] border-[#173F35]/20 text-[#173F35] hover:border-[#173F35] hover:text-[#0E2821]'
                )}
              >
                {active && (
                  <motion.span
                    layoutId="corridor-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-[#0E2821]"
                  />
                )}
                <span className="relative z-10">{corridor}</span>
              </motion.button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[210px] flex-1 sm:flex-initial">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#173F35]/70" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter area..."
              aria-label="Filter Hyderabad localities"
              className="w-full border border-[#173F35]/20 bg-[#FFFFFF] py-2 pr-3 pl-8 font-mono-tech text-[11px] text-[#0E2821] placeholder:text-[#265E50]/60 focus:border-[#0E2821] focus:outline-none"
            />
          </div>

          <span className="bg-[#0E2821] px-3 py-2 font-mono-tech text-[10px] font-semibold tracking-[0.18em] text-[#D9B68C] uppercase">
            {visibleLocalities.length} PIN{visibleLocalities.length === 1 ? '' : 'S'} ACTIVE
          </span>
        </div>
      </div>

      {/* Equal-Height Map Schematic (7 cols) + Locality Telemetry Inspector (5 cols) */}
      <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12">
        {/* Interactive Obsidian-Emerald Geodesic Map Canvas */}
        <div className="relative flex min-h-[330px] flex-col justify-between overflow-hidden border border-[#0E2821] bg-gradient-to-br from-[#081612] via-[#0D231C] to-[#13382E] p-4 shadow-[0_24px_60px_-24px_rgba(8,22,18,0.45)] sm:min-h-[440px] lg:col-span-7">
          {/* Fine Architectural Coordinate Grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(217, 182, 140, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(217, 182, 140, 0.08) 1px, transparent 1px)',
              backgroundSize: '42px 42px',
            }}
          />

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
              stroke="#A77B4F"
              strokeOpacity="0.45"
              strokeWidth="0.45"
              strokeDasharray="1.8 1.4"
            />
            {/* Inner urban boundary */}
            <ellipse
              cx="48"
              cy="52"
              rx="23"
              ry="19"
              fill="none"
              stroke="#C2D6CD"
              strokeOpacity="0.32"
              strokeWidth="0.4"
            />
            {/* Expanding Pulse Radar from Central Core */}
            <motion.circle
              cx="48"
              cy="53"
              r="18"
              fill="none"
              stroke="#D9B68C"
              strokeWidth="0.35"
              initial={{ opacity: 0.45, scale: 0.65 }}
              animate={{ opacity: 0, scale: 2.05 }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeOut' }}
              style={{ transformOrigin: '48px 53px' }}
            />
            {/* Meridian & Axis Crosshairs */}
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
            {/* Musi River Path Silhouette */}
            <path
              d="M 8 64 Q 32 61, 49 60 T 92 57"
              fill="none"
              stroke="#9CB3A4"
              strokeOpacity="0.28"
              strokeWidth="1.1"
            />
            {/* Curved Bezier Telemetry Beam to Selected Locality */}
            <motion.path
              key={displayedLocality.id}
              d={`M 48 53 Q ${ctrlX} ${ctrlY} ${displayedLocality.x} ${displayedLocality.y}`}
              fill="none"
              stroke="#E8CFA9"
              strokeWidth="0.7"
              strokeDasharray="1.6 1"
              initial={{ opacity: 0, strokeDashoffset: 28 }}
              animate={{ opacity: 0.95, strokeDashoffset: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>

          {/* Top Canvas Corner Overlay */}
          <div className="pointer-events-none relative z-10 flex items-center justify-between gap-2 font-mono-tech text-[9px] tracking-[0.2em] text-[#D9B68C] uppercase">
            <span>ORR 158 KM CORRIDOR SCHEMATIC</span>
            <span className="text-[#C2D6CD]">CENTRAL HUB → {displayedLocality.name}</span>
          </div>

          {/* Locality Coordinate Pins */}
          {HYDERABAD_LOCATIONS_DATA.localities.map((locality) => {
            const isMatch = visibleLocalities.some((v) => v.id === locality.id);
            const isSelected = displayedLocality.id === locality.id;

            return (
              <button
                key={locality.id}
                type="button"
                onClick={() => setActiveLocality(locality)}
                onMouseEnter={() => setActiveLocality(locality)}
                aria-label={`Inspect ${locality.name}`}
                style={{ left: `${locality.x}%`, top: `${locality.y}%` }}
                className={cn(
                  'group absolute z-10 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 focus:outline-none',
                  isMatch ? 'opacity-100' : 'pointer-events-none opacity-20'
                )}
              >
                {isSelected && (
                  <span className="absolute -inset-2.5 animate-ping rounded-full bg-[#D9B68C]/40" />
                )}
                <span
                  className={cn(
                    'relative flex h-3.5 w-3.5 items-center justify-center rounded-full border transition-transform duration-200',
                    isSelected
                      ? 'scale-125 border-[#081612] bg-[#E8CFA9] shadow-[0_0_0_5px_rgba(232,207,169,0.28)]'
                      : 'border-[#C2D6CD] bg-[#0D231C] group-hover:scale-125 group-hover:bg-[#E8CFA9]'
                  )}
                />
                <span
                  className={cn(
                    'pointer-events-none absolute left-1/2 -translate-x-1/2 px-1.5 py-0.5 font-mono-tech text-[9px] tracking-wider whitespace-nowrap uppercase transition-colors',
                    locality.y > 76 ? 'bottom-5' : 'top-4',
                    isSelected
                      ? 'z-20 block border border-[#A77B4F]/60 bg-[#FFFFFF] font-semibold text-[#0E2821] shadow-md'
                      : 'hidden bg-[#081612]/90 text-[#D8E7E0] group-hover:block sm:block'
                  )}
                >
                  {locality.name}
                </span>
              </button>
            );
          })}

          {/* Bottom Schematic Legend */}
          <div className="pointer-events-none relative z-10 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[9px] tracking-[0.18em] text-[#C2D6CD]/85 uppercase">
            <span>17.3850° N · 78.4867° E · HYDERABAD</span>
            <span>HOVER OR CLICK PIN TO INSPECT</span>
          </div>
        </div>

        {/* Right Telemetry Inspector + Corridor Quick Directory (Matches Map Height) */}
        <div className="flex flex-col justify-between gap-4 lg:col-span-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={displayedLocality.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="border border-[#173F35]/20 bg-[#FFFFFF] p-6 text-[#0E2821] shadow-[0_14px_34px_-16px_rgba(14,40,33,0.12)]"
            >
              <div className="flex items-center justify-between gap-3 border-b border-[#173F35]/15 pb-3.5">
                <span className="bg-[#0E2821] px-2.5 py-1 font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#E8CFA9] uppercase">
                  {displayedLocality.corridor}
                </span>
                <div className="flex items-center gap-1.5 font-mono-tech text-[10px] text-[#265E50]">
                  <MapPin className="h-3.5 w-3.5 text-[#A77B4F]" />
                  <span>GRID {displayedLocality.x}.{displayedLocality.y}</span>
                </div>
              </div>

              <h3 className="mt-4 font-display text-3xl font-medium text-[#0E2821] sm:text-4xl">
                {displayedLocality.name}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#173F35]">
                {displayedLocality.character}
              </p>

              <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-[#173F35]/15 pt-4 sm:grid-cols-2">
                <div className="border border-[#173F35]/15 bg-[#F4F8F6] p-3">
                  <div className="flex items-center gap-1.5 font-mono-tech text-[9px] font-semibold tracking-[0.14em] text-[#173F35] uppercase">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#A77B4F]" />
                    <span>Stewardship</span>
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-[#265E50]">
                    Onboarding, inspections, leasing &amp; monthly ledgers
                  </p>
                </div>
                <div className="border border-[#173F35]/15 bg-[#F4F8F6] p-3">
                  <div className="flex items-center gap-1.5 font-mono-tech text-[9px] font-semibold tracking-[0.14em] text-[#173F35] uppercase">
                    <Building2 className="h-3.5 w-3.5 text-[#A77B4F]" />
                    <span>Consultancy</span>
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-[#265E50]">
                    Shortlisting, site visits &amp; transaction support
                  </p>
                </div>
              </div>

              {/* Dual Targeted Routing CTAs */}
              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <Link
                  to={`/contact?tab=property-management&locality=${encodeURIComponent(displayedLocality.name)}`}
                  className="inline-flex items-center justify-center gap-2 border border-[#0E2821] bg-[#0E2821] px-4 py-2.5 text-[11px] font-semibold tracking-[0.14em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#173F35]"
                >
                  <span>Manage Here</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to={`/contact?tab=consultancy&locality=${encodeURIComponent(displayedLocality.name)}`}
                  className="inline-flex items-center justify-center gap-2 border border-[#173F35]/30 bg-[#F4F8F6] px-4 py-2.5 text-[11px] font-semibold tracking-[0.14em] text-[#0E2821] uppercase transition-colors hover:border-[#0E2821] hover:bg-[#FFFFFF]"
                >
                  <span>Buy / Lease</span>
                  <Compass className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Compact Locality Quick Selector Pills */}
          <div className="border border-[#173F35]/20 bg-[#EBF2EE] p-5 text-[#0E2821]">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-tech text-[10px] font-semibold tracking-[0.18em] text-[#173F35] uppercase">
                Quick Jump Directory ({visibleLocalities.length})
              </span>
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="font-mono-tech text-[9px] font-semibold text-[#A77B4F] uppercase underline"
                >
                  Clear Filter
                </button>
              )}
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {visibleLocalities.map((loc) => (
                <motion.button
                  key={loc.id}
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveLocality(loc)}
                  className={cn(
                    'border px-2.5 py-1 font-mono-tech text-[10px] tracking-wider uppercase transition-colors',
                    displayedLocality.id === loc.id
                      ? 'border-[#0E2821] bg-[#0E2821] text-[#FFFFFF]'
                      : 'border-[#173F35]/20 bg-[#FFFFFF] text-[#173F35] hover:border-[#0E2821]'
                  )}
                >
                  {loc.name}
                </motion.button>
              ))}
              {visibleLocalities.length === 0 && (
                <p className="text-xs text-[#265E50]">
                  No locality matches &ldquo;{searchQuery}&rdquo;.{' '}
                  <Link to="/contact" className="font-semibold text-[#0E2821] underline">
                    Confirm unlisted area coverage
                  </Link>
                </p>
              )}
            </div>
          </div>

          <div className="flex items-start gap-2.5 border-l-2 border-[#173F35] bg-[#FFFFFF] p-4 text-xs leading-relaxed text-[#173F35]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#A77B4F]" />
            <p>{HYDERABAD_LOCATIONS_DATA.availabilityDisclaimer}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
