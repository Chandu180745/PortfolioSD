import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  Factory,
  Home,
  Info,
  Landmark,
  ShieldCheck,
} from 'lucide-react';
import { ARCHITECTURAL_IMAGES } from '@/assets/images';
import { cn } from '@/lib/utils';
import type { ArchitecturalImageKey } from '@/types';

interface StageDetail {
  stageCode: string;
  stageTitle: string;
  ownerGate: string;
  actions: readonly string[];
  output: string;
}

interface SectorCoverageSpec {
  id: 'residential' | 'commercial' | 'industrial' | 'land';
  index: string;
  title: string;
  headline: string;
  imageKey: ArchitecturalImageKey;
  icon: React.ComponentType<{ className?: string }>;
  typologies: readonly string[];
  mgmtPosture: number;
  consultPosture: number;
  postureLabel: string;
  stages: readonly [StageDetail, StageDetail, StageDetail];
  boundaryNote: string;
}

const SECTOR_SPECS: readonly SectorCoverageSpec[] = [
  {
    id: 'residential',
    index: '01',
    title: 'Residential',
    headline: 'Stewardship built for local homeowners, multi-unit investors, and NRI families.',
    imageKey: 'residentialApartments',
    icon: Home,
    typologies: [
      'Apartments',
      'Independent houses',
      'Villas',
      'Gated communities',
      'Entire residential buildings',
    ],
    mgmtPosture: 90,
    consultPosture: 72,
    postureLabel: 'Primary Full-Cycle Management',
    stages: [
      {
        stageCode: 'STAGE 01',
        stageTitle: 'Registration & Tenant Vetting',
        ownerGate: 'Signed Agreement & Handover',
        actions: [
          'Simple registration near SD Consulting with physical walkthrough & key count',
          'End-to-end rental promotion, applicant screening & verified onboarding',
        ],
        output: 'Baseline Inspection Dossier',
      },
      {
        stageCode: 'STAGE 02',
        stageTitle: 'Occupancy, Rent & Maintenance',
        ownerGate: 'Hassle-Free SD Supervision',
        actions: [
          'Rent collection, deposit handling & society billing managed end-to-end',
          'Manual staff vendor vetting for plumbing, electrical & wet-area upkeep',
        ],
        output: 'Reconciled Monthly Owner Statement',
      },
      {
        stageCode: 'STAGE 03',
        stageTitle: 'Renewal, Readiness & Exit',
        ownerGate: 'SD Consulting Deposit Settlement',
        actions: [
          'Escalation notice tracking, lease renewal terms & vacant unit readiness checks',
          'Move-out dilapidation verification comparing condition against entry log',
        ],
        output: 'Handover Clearance Record',
      },
    ],
    boundaryNote:
      'Tailored for single apartments, villas, multi-property portfolios, and overseas NRI owners—with SD Consulting handling rent, deposits, and complete upkeep from agreement signing onwards.',
  },
  {
    id: 'commercial',
    index: '02',
    title: 'Commercial',
    headline: 'Lease discipline, common-area supervision, and business-premises continuity.',
    imageKey: 'commercialTower',
    icon: Building2,
    typologies: [
      'Office spaces',
      'Retail properties',
      'Commercial complexes',
      'Business premises',
      'Entire commercial buildings',
    ],
    mgmtPosture: 82,
    consultPosture: 85,
    postureLabel: 'Lease & Advisory Symmetry',
    stages: [
      {
        stageCode: 'STAGE 01',
        stageTitle: 'Lease Readiness & Space Positioning',
        ownerGate: 'Signed Commercial Mandate',
        actions: [
          'Warm-shell vs fitted state audit, CAM structure capture & statutory ID logging',
          'Requirement-led tenant search or acquisition comparison across corridors',
        ],
        output: 'Premises Readiness Brief',
      },
      {
        stageCode: 'STAGE 02',
        stageTitle: 'Escalations, CAM & MEP Checks',
        ownerGate: 'Supervised MEP & Upkeep',
        actions: [
          'Periodic site visits covering HVAC ducting, common areas & utility reconciliation',
          'Automated lock-in, rent escalation & renewal calendar milestone alerts',
        ],
        output: 'Commercial Ledger & Escalation Log',
      },
      {
        stageCode: 'STAGE 03',
        stageTitle: 'Reinstatement & Portfolio Pivot',
        ownerGate: 'SD Consulting Settlement',
        actions: [
          'Fit-out alteration checks upon tenant exit prior to SD Consulting deposit settlement',
          'Repositioning consultancy between hold, re-leasing, or disposition',
        ],
        output: 'Exit Dilapidation Report',
      },
    ],
    boundaryNote:
      'Focused on occupancy continuity, utility reconciliation, and structured commercial coordination without financial or tax advisory claims.',
  },
  {
    id: 'industrial',
    index: '03',
    title: 'Industrial',
    headline: 'Scheduled premises checks, perimeter documentation, and industrial leasing coordination.',
    imageKey: 'industrialWarehouse',
    icon: Factory,
    typologies: [
      'Warehouses',
      'Industrial buildings',
      'Industrial plots',
      'Manufacturing premises',
    ],
    mgmtPosture: 72,
    consultPosture: 78,
    postureLabel: 'Condition & Corridor Coordination',
    stages: [
      {
        stageCode: 'STAGE 01',
        stageTitle: 'Facility Intake & Corridor Screening',
        ownerGate: 'Signed Facility Mandate',
        actions: [
          'Documentation collection covering occupancy permits, sheds & power-load records',
          'Location, road-access & warehouse requirement shortlisting for lease/acquisition',
        ],
        output: 'Facility Baseline File',
      },
      {
        stageCode: 'STAGE 02',
        stageTitle: 'Structural & Roof Observation Visits',
        ownerGate: 'Specialist Certification When Required',
        actions: [
          'Scheduled visual checks on roofing sheets, drainage, shutters & perimeter gates',
          'Itemized civil maintenance estimation logged and supervised by SD Consulting',
        ],
        output: 'Site Observation & Bill Trail',
      },
      {
        stageCode: 'STAGE 03',
        stageTitle: 'Industrial Handover & Renewal',
        ownerGate: 'Tension-Free Exit Handling',
        actions: [
          'Flooring, bay doors & transformer bay condition documented at lease end',
          'Renewal escalation or replacement industrial tenant search coordination',
        ],
        output: 'Premises Handover File',
      },
    ],
    boundaryNote:
      'Visual operational checks do not substitute for statutory safety certifications or structural engineering audits, which must be obtained from qualified professionals.',
  },
  {
    id: 'land',
    index: '04',
    title: 'Land',
    headline: 'Physical boundary vigilance, organized records, and requirement-led plot advisory.',
    imageKey: 'landPlots',
    icon: Landmark,
    typologies: ['Residential plots', 'Commercial plots', 'Other land requirements'],
    mgmtPosture: 68,
    consultPosture: 90,
    postureLabel: 'Boundary Vigilance & Advisory',
    stages: [
      {
        stageCode: 'STAGE 01',
        stageTitle: 'Document Archival & Plot Selection',
        ownerGate: 'Independent Legal Verification Mandatory',
        actions: [
          'Systematic gathering of link documents, layout approvals & tax receipts for review',
          'Micro-market, plot-dimension, approach-road & budget comparison for buyers',
        ],
        output: 'Document Register & Plot Matrix',
      },
      {
        stageCode: 'STAGE 02',
        stageTitle: 'Scheduled Boundary & Perimeter Checks',
        ownerGate: 'Immediate Alert On Irregularity',
        actions: [
          'Recurring physical visits checking compound walls, fencing, stones & notice boards',
          'Date-stamped perimeter photographs and overgrown-vegetation clearing estimates',
        ],
        output: 'Timestamped Perimeter Photo Log',
      },
      {
        stageCode: 'STAGE 03',
        stageTitle: 'Long-Term Hold Or Disposition',
        ownerGate: 'Transparent Hold / Exit',
        actions: [
          'Periodic holding-suitability discussion as surrounding infrastructure matures',
          'Buyer walkthrough coordination & transaction milestone support if divesting',
        ],
        output: 'Land Stewardship Continuity Log',
      },
    ],
    boundaryNote:
      'SD Consulting assists with documentation collection and physical observation; independent legal title verification must always be obtained from qualified advocates.',
  },
] as const;

export const OwnershipCoverageArchitect: React.FC = () => {
  const [activeSectorId, setActiveSectorId] = useState<SectorCoverageSpec['id']>('residential');
  const [focusedStageIdx, setFocusedStageIdx] = useState<number>(0);

  const sector = SECTOR_SPECS.find((s) => s.id === activeSectorId) ?? SECTOR_SPECS[0];
  const img = ARCHITECTURAL_IMAGES[sector.imageKey];

  return (
    <div className="border border-[#173F35]/20 bg-[#FFFFFF] shadow-[0_24px_60px_-28px_rgba(14,40,33,0.16)]">
      {/* Top Flush 4-Sector Switcher Strip (Zero Inter-Box Voids) */}
      <div
        role="tablist"
        aria-label="Property ownership coverage sectors"
        className="grid grid-cols-2 divide-y divide-[#173F35]/15 border-b border-[#173F35]/20 lg:grid-cols-4 lg:divide-x lg:divide-y-0"
      >
        {SECTOR_SPECS.map((item) => {
          const Icon = item.icon;
          const active = item.id === activeSectorId;
          return (
            <button
              key={item.id}
              role="tab"
              aria-selected={active}
              type="button"
              onClick={() => setActiveSectorId(item.id)}
              className={cn(
                'group relative flex flex-col justify-between p-4 text-left transition-all duration-200 sm:p-5',
                active
                  ? 'bg-[#081612] text-[#FFFFFF]'
                  : 'bg-[#FFFFFF] text-[#0E2821] hover:bg-[#F4F8F6]'
              )}
            >
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute right-0 bottom-0 left-0 h-[3px] bg-[#A77B4F]"
                />
              )}
              <div className="flex items-center justify-between gap-2">
                <span
                  className={cn(
                    'font-mono-tech text-[10px] font-semibold tracking-[0.2em] uppercase',
                    active ? 'text-[#D9B68C]' : 'text-[#A77B4F]'
                  )}
                >
                  {item.index} · SECTOR
                </span>
                <Icon
                  className={cn(
                    'h-4 w-4 transition-transform group-hover:scale-110',
                    active ? 'text-[#E8CFA9]' : 'text-[#173F35]'
                  )}
                />
              </div>

              <div className="mt-3 flex items-baseline justify-between gap-2">
                <span className="font-display text-2xl font-medium sm:text-[1.65rem]">
                  {item.title}
                </span>
                <span
                  className={cn(
                    'font-mono-tech text-[9px] uppercase',
                    active ? 'text-[#C2D6CD]' : 'text-[#265E50]'
                  )}
                >
                  {item.typologies.length} Formats
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Height-Locked Split Studio Canvas (5 Cols Dark Showcase + 7 Cols Lifecycle Deck) */}
      <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
        {/* LEFT 5 COLS: Deep Forest-Obsidian Asset Profile */}
        <div className="flex flex-col justify-between bg-[#0E2821] text-[#FFFFFF] lg:col-span-5">
          <div>
            {/* Dynamic Architectural Photography Banner */}
            <div className="relative aspect-[16/9] overflow-hidden bg-[#081612]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={img.src}
                  src={img.src}
                  alt={img.alt}
                  initial={{ opacity: 0.35, scale: 1.06 }}
                  animate={{ opacity: 0.85, scale: 1 }}
                  exit={{ opacity: 0.35 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E2821] via-[#0E2821]/45 to-transparent" />

              {/* Corner Registration Marks */}
              <span className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t border-l border-[#FFFFFF]/55" />
              <span className="pointer-events-none absolute top-3 right-3 h-3 w-3 border-t border-r border-[#FFFFFF]/55" />

              <div className="absolute right-5 bottom-3 left-5 flex items-center justify-between gap-2">
                <span className="border border-[#FFFFFF]/35 bg-[#081612]/90 px-2.5 py-1 font-mono-tech text-[9px] font-semibold tracking-[0.18em] text-[#FFFFFF] uppercase">
                  {sector.postureLabel}
                </span>
                <Compass className="h-4 w-4 text-[#D9B68C]" />
              </div>
            </div>

            <div className="p-6 sm:p-7">
              <h3 className="font-display text-3xl font-medium text-[#FFFFFF] sm:text-4xl">
                {sector.title} Ownership Scope
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#EBF2EE]/90">{sector.headline}</p>

              {/* Covered Formats Chips */}
              <div className="mt-5 border-t border-[#FFFFFF]/12 pt-4">
                <p className="font-mono-tech text-[9px] font-semibold tracking-[0.2em] text-[#D9B68C] uppercase">
                  Covered Formats
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {sector.typologies.map((type) => (
                    <span
                      key={type}
                      className="border border-[#FFFFFF]/20 bg-[#173F35]/65 px-2.5 py-1 text-xs text-[#FFFFFF]"
                    >
                      {type}
                    </span>
                  ))}
                </div>
              </div>

              {/* Dual Operational Posture Indicators */}
              <div className="mt-5 space-y-3 border-t border-[#FFFFFF]/12 pt-4">
                <div>
                  <div className="flex items-center justify-between font-mono-tech text-[9px] tracking-wider uppercase">
                    <span className="text-[#C2D6CD]">Management Supervision Emphasis</span>
                    <span className="text-[#E8CFA9]">Primary</span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full bg-[#081612]">
                    <motion.div
                      key={`${sector.id}-mgmt`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: sector.mgmtPosture / 100 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      style={{ transformOrigin: 'left center' }}
                      className="h-full w-full bg-gradient-to-r from-[#265E50] to-[#E8CFA9]"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between font-mono-tech text-[9px] tracking-wider uppercase">
                    <span className="text-[#C2D6CD]">Advisory &amp; Shortlisting Role</span>
                    <span className="text-[#D8E7E0]">Supportive</span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full bg-[#081612]">
                    <motion.div
                      key={`${sector.id}-consult`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: sector.consultPosture / 100 }}
                      transition={{ duration: 0.45, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                      style={{ transformOrigin: 'left center' }}
                      className="h-full w-full bg-[#A77B4F]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-[#FFFFFF]/12 px-6 py-5 sm:px-7">
            <Link
              to={`/contact?tab=property-management&category=${encodeURIComponent(sector.title)}`}
              className="inline-flex w-full items-center justify-between border border-[#FFFFFF] bg-[#FFFFFF] px-5 py-3 text-xs font-semibold tracking-[0.18em] text-[#0E2821] uppercase transition-colors hover:bg-[#173F35] hover:text-[#FFFFFF]"
            >
              <span>Discuss {sector.title} Management</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* RIGHT 7 COLS: 3-Stage Ownership Lifecycle Choreography */}
        <div className="flex flex-col justify-between bg-[#F4F8F6] p-6 sm:p-8 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#173F35]/15 pb-3.5">
              <div>
                <span className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#173F35] uppercase">
                  Three-Stage Ownership Continuity
                </span>
                <p className="mt-0.5 text-xs text-[#265E50]">
                  Inspect how SD Consulting supports {sector.title.toLowerCase()} assets from onboarding through renewals or exit.
                </p>
              </div>
              <span className="bg-[#0E2821] px-2.5 py-1 font-mono-tech text-[9px] font-semibold text-[#E8CFA9] uppercase">
                Stage {focusedStageIdx + 1} Focused
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={sector.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
                className="mt-5 space-y-3.5"
              >
                {sector.stages.map((st, idx) => {
                  const isFocused = focusedStageIdx === idx;
                  return (
                    <div
                      key={st.stageCode}
                      onMouseEnter={() => setFocusedStageIdx(idx)}
                      onClick={() => setFocusedStageIdx(idx)}
                      className={cn(
                        'cursor-pointer border p-5 transition-all duration-200',
                        isFocused
                          ? 'border-[#0E2821] bg-[#FFFFFF] shadow-[0_14px_30px_-18px_rgba(14,40,33,0.22)]'
                          : 'border-[#173F35]/20 bg-[#EBF2EE]/70 hover:border-[#173F35]/50 hover:bg-[#FFFFFF]'
                      )}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#173F35]/12 pb-2.5">
                        <div className="flex items-center gap-2.5">
                          <span className="bg-[#0E2821] px-2 py-0.5 font-mono-tech text-[9px] font-semibold text-[#D9B68C] uppercase">
                            {st.stageCode}
                          </span>
                          <h4 className="font-display text-xl font-medium text-[#0E2821] sm:text-2xl">
                            {st.stageTitle}
                          </h4>
                        </div>
                        <span className="inline-flex items-center gap-1 font-mono-tech text-[9px] font-semibold tracking-wider text-[#173F35] uppercase">
                          <ShieldCheck className="h-3.5 w-3.5 text-[#A77B4F]" />
                          {st.ownerGate}
                        </span>
                      </div>

                      <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {st.actions.map((act) => (
                          <li
                            key={act}
                            className="flex items-start gap-2 text-xs leading-relaxed text-[#173F35]"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A77B4F]" />
                            <span>{act}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-3 flex items-center justify-between border-t border-[#173F35]/10 pt-2.5 font-mono-tech text-[9px] font-semibold tracking-wider text-[#265E50] uppercase">
                        <span>Documented Deliverable</span>
                        <span className="text-[#0E2821]">{st.output}</span>
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Pinned Boundary Note (Matches Left Column Height Cleanly) */}
          <div className="mt-5 flex items-start gap-2.5 border-l-2 border-[#173F35] bg-[#FFFFFF] p-4 text-xs leading-relaxed text-[#173F35]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#173F35]" />
            <p>{sector.boundaryNote}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
