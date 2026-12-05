import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, SlidersHorizontal } from 'lucide-react';
import { PROPERTY_MANAGEMENT_PACKAGES } from '@/data/propertyManagement';
import { cn } from '@/lib/utils';

const ASSET_OPTIONS = [
  'Apartment / Villa',
  'Independent House',
  'Commercial Space',
  'Industrial / Plot',
] as const;
const SITUATION_OPTIONS = [
  'Occupied Rental',
  'Vacant — Seeking Tenant',
  'Vacant — Supervision Only',
  'NRI Owner Abroad',
] as const;
const PRIORITY_OPTIONS = [
  'Periodic Property Checks',
  'Tenant Sourcing & Screening',
  'Monthly Financial Ledger',
  'Supervised Maintenance',
  'Vacant Property Visits',
  'Document Organisation',
] as const;

export const ManagementScopeComposer: React.FC = () => {
  const [asset, setAsset] = useState<(typeof ASSET_OPTIONS)[number]>('Apartment / Villa');
  const [situation, setSituation] =
    useState<(typeof SITUATION_OPTIONS)[number]>('Occupied Rental');
  const [priorities, setPriorities] = useState<string[]>([
    'Periodic Property Checks',
    'Monthly Financial Ledger',
    'Supervised Maintenance',
  ]);

  const togglePriority = (item: string) => {
    setPriorities((prev) =>
      prev.includes(item)
        ? prev.length > 1
          ? prev.filter((p) => p !== item)
          : prev
        : [...prev, item]
    );
  };

  const matchedPackage = (() => {
    if (
      situation === 'NRI Owner Abroad' ||
      priorities.length >= 5 ||
      (priorities.includes('Vacant Property Visits') &&
        priorities.includes('Tenant Sourcing & Screening'))
    ) {
      return PROPERTY_MANAGEMENT_PACKAGES[2];
    }
    if (
      situation === 'Occupied Rental' ||
      situation === 'Vacant — Seeking Tenant' ||
      priorities.includes('Tenant Sourcing & Screening') ||
      priorities.includes('Monthly Financial Ledger')
    ) {
      return PROPERTY_MANAGEMENT_PACKAGES[1];
    }
    return PROPERTY_MANAGEMENT_PACKAGES[0];
  })();

  const queryServices = encodeURIComponent(
    `${asset} | ${situation} | Priorities: ${priorities.join(', ')}`
  );

  return (
    <div className="liquid-glass-white overflow-hidden text-[#0E2821]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#173F35]/20 bg-[#EBF2EE] px-6 py-4 text-[#0E2821]">
        <div className="flex items-center gap-2.5">
          <SlidersHorizontal className="h-4 w-4 text-[#173F35]" />
          <span className="font-mono-tech text-[10px] font-semibold tracking-[0.22em] text-[#173F35] uppercase">
            Interactive Scope Composer
          </span>
        </div>
        <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#265E50] uppercase">
          Indicative Package Alignment · No Fixed Pricing
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Controls */}
        <div className="space-y-6 border-b border-[#173F35]/15 bg-[#FFFFFF]/80 p-6 sm:p-7 lg:col-span-7 lg:border-r lg:border-b-0">
          <div>
            <p className="font-mono-tech text-[10px] font-medium tracking-[0.2em] text-[#173F35] uppercase">
              01 · Property Category
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {ASSET_OPTIONS.map((opt) => {
                const active = asset === opt;
                return (
                  <motion.button
                    key={opt}
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setAsset(opt)}
                    className={cn(
                      'relative overflow-hidden border px-3.5 py-2 text-xs font-medium transition-colors',
                      active
                        ? 'border-[#173F35] text-[#FFFFFF]'
                        : 'border-[#173F35]/20 bg-[#FFFFFF] text-[#0E2821] hover:border-[#173F35]'
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="composer-asset"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 bg-[#173F35]"
                      />
                    )}
                    <span className="relative z-10">{opt}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="font-mono-tech text-[10px] font-medium tracking-[0.2em] text-[#173F35] uppercase">
              02 · Ownership &amp; Occupancy Context
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {SITUATION_OPTIONS.map((opt) => {
                const active = situation === opt;
                return (
                  <motion.button
                    key={opt}
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setSituation(opt)}
                    className={cn(
                      'relative overflow-hidden border px-3.5 py-2 text-xs font-medium transition-colors',
                      active
                        ? 'border-[#173F35] text-[#FFFFFF]'
                        : 'border-[#173F35]/20 bg-[#EBF2EE] text-[#0E2821] hover:border-[#173F35]'
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="composer-situation"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 bg-[#173F35]"
                      />
                    )}
                    <span className="relative z-10">{opt}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="font-mono-tech text-[10px] font-medium tracking-[0.2em] text-[#173F35] uppercase">
              03 · Priority Oversight Needs
            </p>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {PRIORITY_OPTIONS.map((item) => {
                const active = priorities.includes(item);
                return (
                  <motion.button
                    key={item}
                    type="button"
                    whileTap={{ scale: 0.98 }}
                    onClick={() => togglePriority(item)}
                    className={cn(
                      'flex items-center justify-between border px-3.5 py-2.5 text-left text-xs transition-all',
                      active
                        ? 'border-[#173F35] bg-[#EBF2EE] font-medium text-[#0E2821]'
                        : 'border-[#173F35]/15 bg-[#FFFFFF]/70 text-[#173F35] hover:border-[#173F35]/45'
                    )}
                  >
                    <span>{item}</span>
                    <span
                      className={cn(
                        'flex h-4 w-4 items-center justify-center border',
                        active
                          ? 'border-[#173F35] bg-[#173F35] text-[#FFFFFF]'
                          : 'border-[#173F35]/30'
                      )}
                    >
                      {active && <Check className="h-3 w-3" />}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Live Matched Tier */}
        <div className="liquid-glass-forest flex flex-col justify-between p-6 text-[#FFFFFF] sm:p-7 lg:col-span-5">
          <motion.div
            key={matchedPackage.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#C2D6CD] uppercase">
              Suggested Proposed Alignment · {matchedPackage.code}
            </span>
            <h3 className="mt-2 font-display text-3xl font-medium text-[#FFFFFF]">
              {matchedPackage.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#D8E7E0]">{matchedPackage.tagline}</p>

            <div className="mt-5 border-t border-[#C2D6CD]/20 pt-4">
              <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#C2D6CD] uppercase">
                Selected Summary
              </p>
              <p className="mt-1.5 text-xs text-[#FFFFFF]">
                {asset} &middot; {situation}
              </p>
              <ul className="mt-3 space-y-1.5">
                {matchedPackage.inclusions.slice(0, 5).map((inc) => (
                  <li key={inc} className="flex items-start gap-2 text-xs text-[#EBF2EE]">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C2D6CD]" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <div className="mt-6 border-t border-[#C2D6CD]/20 pt-4">
            <Link
              to={`/contact?tab=property-management&package=${encodeURIComponent(matchedPackage.name)}&category=${encodeURIComponent(asset)}&services=${queryServices}`}
              className="group inline-flex w-full items-center justify-between border border-[#FFFFFF] bg-[#FFFFFF] px-5 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#0E2821] uppercase transition-all hover:bg-[#173F35] hover:text-[#FFFFFF] active:scale-[0.98]"
            >
              <span>Proceed with This Scope</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <p className="mt-3 text-[11px] leading-relaxed text-[#C2D6CD]">
              Final service scope and fee terms are determined individually after property
              assessment.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
