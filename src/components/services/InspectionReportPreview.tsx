import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, CheckCircle2, AlertTriangle, FileCheck2 } from 'lucide-react';
import { ILLUSTRATIVE_INSPECTION_REPORT } from '@/data/propertyManagement';
import { ARCHITECTURAL_IMAGES } from '@/assets/images';
import { cn } from '@/lib/utils';

export const InspectionReportPreview: React.FC = () => {
  const [selectedZoneIdx, setSelectedZoneIdx] = useState(0);
  const zones = ILLUSTRATIVE_INSPECTION_REPORT.sections;
  const activeZone = zones[selectedZoneIdx];

  return (
    <div id="inspection-preview" className="liquid-glass-white overflow-hidden text-[#0E2821]">
      {/* Clearly labelled demonstration banner */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#173F35]/20 bg-[#173F35] px-5 py-2.5 text-[#FFFFFF]">
        <span className="font-mono-tech text-[10px] font-medium tracking-[0.22em] text-[#EBF2EE] uppercase">
          {ILLUSTRATIVE_INSPECTION_REPORT.bannerNote}
        </span>
        <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#D8E7E0] uppercase">
          REF: {ILLUSTRATIVE_INSPECTION_REPORT.propertyRef}
        </span>
      </div>

      {/* Metadata strip */}
      <div className="grid grid-cols-1 gap-4 border-b border-[#173F35]/15 bg-[#FFFFFF] p-6 sm:grid-cols-4">
        <div>
          <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#265E50] uppercase">
            Property Type
          </p>
          <p className="mt-1 text-sm font-medium text-[#0E2821]">
            {ILLUSTRATIVE_INSPECTION_REPORT.propertyType}
          </p>
        </div>
        <div>
          <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#265E50] uppercase">
            Locality
          </p>
          <p className="mt-1 text-sm font-medium text-[#0E2821]">
            {ILLUSTRATIVE_INSPECTION_REPORT.locality}
          </p>
        </div>
        <div>
          <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#265E50] uppercase">
            Inspection Scope
          </p>
          <p className="mt-1 text-sm font-medium text-[#0E2821]">
            {ILLUSTRATIVE_INSPECTION_REPORT.occupancyStatus}
          </p>
        </div>
        <div>
          <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#265E50] uppercase">
            Overall Observation
          </p>
          <p className="mt-1 text-sm font-semibold text-[#173F35]">
            {ILLUSTRATIVE_INSPECTION_REPORT.overallCondition}
          </p>
        </div>
      </div>

      {/* Interactive Zone Selector & Photographic Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="divide-y divide-[#173F35]/15 border-b border-[#173F35]/15 lg:col-span-6 lg:border-r lg:border-b-0">
          {zones.map((zone, idx) => {
            const active = idx === selectedZoneIdx;
            const attention = zone.status.toLowerCase().includes('attention');
            return (
              <motion.button
                key={zone.area}
                type="button"
                whileTap={{ scale: 0.99 }}
                onClick={() => setSelectedZoneIdx(idx)}
                className={cn(
                  'relative flex w-full items-start justify-between gap-4 p-5 text-left transition-colors',
                  active ? 'text-[#FFFFFF]' : 'bg-[#FFFFFF]/80 text-[#0E2821] hover:bg-[#EBF2EE]/65'
                )}
              >
                {active && (
                  <motion.span
                    layoutId="inspection-zone-active"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                    className="absolute inset-0 bg-[#173F35]"
                  />
                )}
                <div className="relative z-10">
                  <div className="flex items-center gap-2.5">
                    {attention ? (
                      <AlertTriangle
                        className={cn(
                          'h-4 w-4 shrink-0',
                          active ? 'text-[#C2D6CD]' : 'text-[#265E50]'
                        )}
                      />
                    ) : (
                      <CheckCircle2
                        className={cn(
                          'h-4 w-4 shrink-0',
                          active ? 'text-[#C2D6CD]' : 'text-[#173F35]'
                        )}
                      />
                    )}
                    <p className="font-display text-xl">{zone.area}</p>
                  </div>
                  <p
                    className={cn(
                      'mt-1.5 text-xs leading-relaxed',
                      active ? 'text-[#D8E7E0]' : 'text-[#173F35]'
                    )}
                  >
                    {zone.observation}
                  </p>
                </div>
                <span
                  className={cn(
                    'relative z-10 shrink-0 border px-2.5 py-1 font-mono-tech text-[9px] tracking-[0.16em] uppercase',
                    active
                      ? 'border-[#C2D6CD]/50 text-[#FFFFFF]'
                      : attention
                        ? 'border-[#173F35]/30 bg-[#EBF2EE] text-[#0E2821]'
                        : 'border-[#173F35]/25 bg-[#EBF2EE] text-[#173F35]'
                  )}
                >
                  {zone.status}
                </span>
              </motion.button>
            );
          })}
        </div>

        <div className="flex flex-col justify-between bg-[#FFFFFF] p-6 lg:col-span-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeZone.area}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28 }}
            >
              <div className="relative aspect-[16/9] overflow-hidden border border-[#173F35]/20 bg-[#173F35]">
                <motion.img
                  initial={{ scale: 1.05 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5 }}
                  src={ARCHITECTURAL_IMAGES.interiorLiving.src}
                  alt="Illustrative inspection photographic documentation sample"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E2821]/80 via-transparent to-transparent" />
                <div className="liquid-glass-forest absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 font-mono-tech text-[9px] tracking-[0.16em] text-[#FFFFFF] uppercase">
                  <Camera className="h-3 w-3 text-[#C2D6CD]" />
                  <span>Illustrative Photo Log · {activeZone.area}</span>
                </div>
              </div>

              <div className="liquid-glass-sage mt-5 p-4">
                <div className="flex items-center gap-2 font-mono-tech text-[10px] font-medium tracking-[0.18em] text-[#173F35] uppercase">
                  <FileCheck2 className="h-3.5 w-3.5 text-[#173F35]" />
                  <span>Recommended Follow-Up Action</span>
                </div>
                <p className="mt-2 text-sm text-[#0E2821]">{activeZone.action}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          <p className="mt-5 font-mono-tech text-[10px] leading-relaxed text-[#265E50]">
            Note: Inspection schedules and checklists are agreed per property category and
            management scope. Visual checks do not replace statutory structural engineering audits.
          </p>
        </div>
      </div>
    </div>
  );
};
