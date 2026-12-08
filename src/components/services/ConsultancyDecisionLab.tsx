import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  Compass,
  Eye,
  FileSearch,
  Home,
  Layers,
  Scale,
  ShieldAlert,
} from 'lucide-react';
import { INVESTMENT_GUIDANCE } from '@/data/realEstateConsultancy';
import { cn } from '@/lib/utils';

interface FactorDetail {
  code: string;
  title: string;
  cluster: string;
  blindSpot: string;
  qualitativeCheck: string;
  onPaper: string;
  inReality: string;
  decisionQuestion: string;
  weights: [number, number, number, number, number];
  axisLevels: [string, string, string, string, string];
}

const RADAR_AXES = [
  { label: 'LOCATION FIT', angle: -90, anchor: 'middle' as const, lx: 150, ly: 16 },
  { label: 'ACCESS', angle: -18, anchor: 'start' as const, lx: 244, ly: 82 },
  { label: 'TENANTABILITY', angle: 54, anchor: 'start' as const, lx: 214, ly: 174 },
  { label: 'DOCUMENTS', angle: 126, anchor: 'end' as const, lx: 86, ly: 174 },
  { label: 'HORIZON', angle: 198, anchor: 'end' as const, lx: 56, ly: 82 },
] as const;

function buildRadarPath(weights: [number, number, number, number, number]): string {
  const cx = 150;
  const cy = 96;
  const maxR = 66;
  const pts = RADAR_AXES.map((axis, i) => {
    const rad = (axis.angle * Math.PI) / 180;
    const r = maxR * weights[i];
    return `${(cx + r * Math.cos(rad)).toFixed(1)},${(cy + r * Math.sin(rad)).toFixed(1)}`;
  });
  return `M ${pts[0]} L ${pts[1]} L ${pts[2]} L ${pts[3]} L ${pts[4]} Z`;
}

const FACTOR_DETAILS: readonly FactorDetail[] = [
  {
    code: '01',
    title: INVESTMENT_GUIDANCE.services[0],
    cluster: 'Intent Alignment',
    blindSpot: 'Chasing popular corridors without defining hold duration, liquidity needs, or active involvement tolerance.',
    qualitativeCheck: 'Clarify end-use vs steady leasing vs multi-year capital hold before inspecting any inventory.',
    onPaper: 'Trending micro-market launches marketed on future corridor growth.',
    inReality: 'Unit suitability shifts dramatically depending on 3-year exit vs 10-year hold.',
    decisionQuestion: 'Does this asset match why and how long you actually plan to own it?',
    weights: [0.88, 0.72, 0.78, 0.75, 0.94],
    axisLevels: ['High', 'Balanced', 'Strong', 'Verified', 'Primary'],
  },
  {
    code: '02',
    title: INVESTMENT_GUIDANCE.services[1],
    cluster: 'Capital Pacing',
    blindSpot: 'Evaluating sticker price alone while ignoring stamp duty, interior fit-out, society corpus, and vacancy buffers.',
    qualitativeCheck: 'Map total all-in acquisition outlay and initial readiness spend against comfortable liquidity.',
    onPaper: 'Base quote per square foot presented as the headline ticket size.',
    inReality: 'Registration, interiors, parking, and statutory charges shift effective capital deployed.',
    decisionQuestion: 'Does your total capital envelope remain resilient after statutory & readiness outlays?',
    weights: [0.72, 0.68, 0.74, 0.84, 0.88],
    axisLevels: ['Disciplined', 'Moderate', 'Balanced', 'Strong', 'High'],
  },
  {
    code: '03',
    title: INVESTMENT_GUIDANCE.services[2],
    cluster: 'Micro-Market Reality',
    blindSpot: 'Grouping entire pincodes as identical despite stark differences in last-mile approach roads and civic readiness.',
    qualitativeCheck: 'Compare commute corridors, drainage, street width, social infrastructure, and occupant depth side-by-side.',
    onPaper: 'Broad growth zone tags applied uniformly across unequal streets and layouts.',
    inReality: 'Micro-location access and surrounding development quality dictate livability and re-sale interest.',
    decisionQuestion: 'How does this exact pocket compare against competing Hyderabad corridors?',
    weights: [0.96, 0.92, 0.85, 0.72, 0.78],
    axisLevels: ['Primary', 'High', 'Strong', 'Standard', 'Balanced'],
  },
  {
    code: '04',
    title: INVESTMENT_GUIDANCE.services[3],
    cluster: 'Asset Class Trade-Off',
    blindSpot: 'Evaluating commercial asks on headline lease quotes without weighing fit-out cycles or zoning friction.',
    qualitativeCheck: 'Test occupancy turnover cycles, maintenance obligations, municipal zoning, and financing differences.',
    onPaper: 'Clean comparison sheets implying seamless occupancy across both asset types.',
    inReality: 'Commercial downtime, lock-in clauses, and parking norms behave very differently from homes.',
    decisionQuestion: 'Which operational rhythm suits your oversight capacity—residential or commercial?',
    weights: [0.82, 0.8, 0.92, 0.78, 0.86],
    axisLevels: ['High', 'Strong', 'Primary', 'Verified', 'Strong'],
  },
  {
    code: '05',
    title: INVESTMENT_GUIDANCE.services[4],
    cluster: 'Structure vs Plot',
    blindSpot: 'Comparing gated apartments, independent villas, and open plots on entry price without holding-effort context.',
    qualitativeCheck: 'Contrast depreciation, recurring RWA charges, security needs, and day-to-day upkeep realities.',
    onPaper: 'Direct per-unit comparison across apartments, independent houses, and plots.',
    inReality: 'Villas and land require active physical oversight; apartments trade privacy for shared security.',
    decisionQuestion: 'Does the physical format align with how closely the asset can be supervised?',
    weights: [0.84, 0.76, 0.82, 0.85, 0.82],
    axisLevels: ['High', 'Balanced', 'Strong', 'Strong', 'Balanced'],
  },
  {
    code: '06',
    title: INVESTMENT_GUIDANCE.services[5],
    cluster: 'Tenantability Lens',
    blindSpot: 'Assuming peak brochure rents apply evenly across floors, orientations, and older vs new supply.',
    qualitativeCheck: 'Examine realistic tenant demographics, competing supply pipeline, and net post-upkeep reality.',
    onPaper: 'Best-case gross monthly rent figures quoted without vacancy or repair assumptions.',
    inReality: 'True tenantability reflects corporate/family demand fit, condition, and association terms.',
    decisionQuestion: 'Who is the realistic tenant profile for this specific layout and building age?',
    weights: [0.82, 0.85, 0.96, 0.74, 0.76],
    axisLevels: ['Strong', 'High', 'Primary', 'Verified', 'Balanced'],
  },
  {
    code: '07',
    title: INVESTMENT_GUIDANCE.services[6],
    cluster: 'Lifecycle Upkeep',
    blindSpot: 'Underestimating recurring property tax, society sinking funds, exterior repainting, and MEP wear over time.',
    qualitativeCheck: 'Model ongoing holding outflows, vacant-month utilities, and medium-term maintenance obligations.',
    onPaper: 'Purchase focus stops at registration day rather than multi-year stewardship cost.',
    inReality: 'Deferred upkeep erodes asset preservation far faster than transparent preventive budgeting.',
    decisionQuestion: 'What does owning and preserving this property actually cost year after year?',
    weights: [0.68, 0.68, 0.78, 0.9, 0.88],
    axisLevels: ['Moderate', 'Standard', 'Balanced', 'High', 'High'],
  },
  {
    code: '08',
    title: INVESTMENT_GUIDANCE.services[7],
    cluster: 'Filtered Selection',
    blindSpot: 'Touring scattered listings driven by broker availability instead of structured elimination criteria.',
    qualitativeCheck: 'Filter inventory ruthlessly around non-negotiables: sunlight, layout efficiency, access, and budget.',
    onPaper: 'High listing counts presented as optionality without side-by-side scoring.',
    inReality: 'Focused 3–4 unit shortlists after strict elimination save months of wasted site visits.',
    decisionQuestion: 'Why did these specific units survive elimination while dozens were ruled out?',
    weights: [0.92, 0.86, 0.8, 0.78, 0.76],
    axisLevels: ['Primary', 'High', 'Strong', 'Verified', 'Balanced'],
  },
  {
    code: '09',
    title: INVESTMENT_GUIDANCE.services[8],
    cluster: 'Pre-Commitment Hygiene',
    blindSpot: 'Deferring link-document, sanction, and tax-receipt collection until after token money changes hands.',
    qualitativeCheck: 'Coordinate sale deed trails, EC/mutation paperwork, and association NOCs early for legal review.',
    onPaper: 'Verbal assurances that all approvals and title papers are readily available.',
    inReality: 'Independent legal verification relies on complete document collection before financial commitment.',
    decisionQuestion: 'Are the property records ready for independent legal advocate verification right now?',
    weights: [0.7, 0.66, 0.68, 0.97, 0.82],
    axisLevels: ['Moderate', 'Standard', 'Moderate', 'Primary', 'Strong'],
  },
  {
    code: '10',
    title: INVESTMENT_GUIDANCE.services[9],
    cluster: 'Multi-Year Endurance',
    blindSpot: 'Optimizing strictly for today’s price without checking functional obsolescence 8–10 years forward.',
    qualitativeCheck: 'Evaluate parking adequacy, neighborhood evolution, civic upgrades, and future resale buyer appeal.',
    onPaper: 'Short-term price narratives overshadowing structural and layout longevity.',
    inReality: 'Layouts, parking capacity, and approach infrastructure sustain long-term ownership value.',
    decisionQuestion: 'Will a pragmatic buyer or tenant still value this property a decade from now?',
    weights: [0.86, 0.76, 0.82, 0.84, 0.96],
    axisLevels: ['High', 'Balanced', 'Strong', 'Strong', 'Primary'],
  },
];

const BUYER_PROFILES = [
  {
    id: 'end-use',
    label: 'End-Use & Family Stability',
    focusIndex: 2,
    note: 'Prioritizes micro-location livability, layout practicality, long-term comfort, and clean pre-purchase paperwork.',
  },
  {
    id: 'leasing-hold',
    label: 'Tenantability & Stewardship Hold',
    focusIndex: 5,
    note: 'Prioritizes repeatable tenant demand, realistic holding costs, preventive upkeep, and NRI-ready oversight.',
  },
  {
    id: 'commercial-land',
    label: 'Commercial / Plot Evaluation',
    focusIndex: 3,
    note: 'Prioritizes asset-class trade-offs, approach roads, zoning/document coordination, and multi-year horizon fit.',
  },
] as const;

const ASSET_MATRIX = [
  {
    type: 'Residential Units & Villas',
    icon: Home,
    entryFriction: 'Society NOCs, parking allocation & interior readiness',
    holdingReality: 'Predictable family leasing vs periodic preventive waterproofing',
    managementFit: 'High — seamless ongoing tenancy & physical inspection continuity',
  },
  {
    type: 'Commercial & Retail Suites',
    icon: Building2,
    entryFriction: 'Zoning compliance, power load & structural fit-out clauses',
    holdingReality: 'Longer tenant stabilization cycles balanced by structured lock-ins',
    managementFit: 'Selective — milestone tracking, billing coordination & premises checks',
  },
  {
    type: 'Plots & Land Parcels',
    icon: Layers,
    entryFriction: 'Layout approvals, boundary demarcation & title trail coordination',
    holdingReality: 'Zero recurring rental inflow; requires periodic boundary & encroachment checks',
    managementFit: 'Oversight-focused — scheduled physical visits & photo verification logs',
  },
] as const;

export const ConsultancyDecisionLab: React.FC = () => {
  const [activeFactorIdx, setActiveFactorIdx] = useState<number>(0);
  const [activeProfileId, setActiveProfileId] = useState<string>(BUYER_PROFILES[0].id);

  const activeFactor = FACTOR_DETAILS[activeFactorIdx] ?? FACTOR_DETAILS[0];
  const activeProfile = BUYER_PROFILES.find((p) => p.id === activeProfileId) ?? BUYER_PROFILES[0];
  const radarPath = buildRadarPath(activeFactor.weights);

  const handleProfileClick = (profileId: string, focusIdx: number) => {
    setActiveProfileId(profileId);
    setActiveFactorIdx(focusIdx);
  };

  return (
    <div className="space-y-8">
      {/* Layer 1: Decision Lens Preset Strip */}
      <div className="border border-[#173F35]/20 bg-[#F4F8F6] p-4 sm:p-5">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex items-start gap-3">
            <Compass className="mt-0.5 h-5 w-5 shrink-0 text-[#A77B4F]" />
            <div>
              <span className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#173F35] uppercase">
                Decision Lens Presets
              </span>
              <p className="mt-0.5 text-xs leading-relaxed text-[#265E50]">
                {activeProfile.note}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:shrink-0">
            {BUYER_PROFILES.map((profile) => {
              const selected = profile.id === activeProfileId;
              return (
                <button
                  key={profile.id}
                  type="button"
                  onClick={() => handleProfileClick(profile.id, profile.focusIndex)}
                  className={cn(
                    'border px-3.5 py-2 text-left font-mono-tech text-[10px] font-semibold tracking-wider uppercase transition-all',
                    selected
                      ? 'border-[#081612] bg-[#081612] text-[#FFFFFF] shadow-sm'
                      : 'border-[#173F35]/20 bg-[#FFFFFF] text-[#0E2821] hover:border-[#173F35]'
                  )}
                >
                  {profile.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Layer 2: Equal-Height Interactive Workbench (5 Cols Obsidian Radar + 7 Cols 10-Factor Matrix) */}
      <div className="grid grid-cols-1 items-stretch border border-[#0E2821]/20 bg-[#FFFFFF] shadow-[0_24px_60px_-28px_rgba(8,22,18,0.22)] lg:grid-cols-12">
        {/* Left 5 Cols: Deep Obsidian Qualitative Compass & Diagnostic Brief */}
        <div className="flex flex-col justify-between bg-[#081612] p-6 text-[#FFFFFF] sm:p-7 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2 border-b border-[#FFFFFF]/15 pb-3.5">
              <span className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#D9B68C] uppercase">
                Qualitative Radar · {activeFactor.cluster}
              </span>
              <span className="border border-[#FFFFFF]/20 bg-[#0D231C] px-2 py-0.5 font-mono-tech text-[10px] text-[#C2D6CD]">
                {activeFactor.code} / 10
              </span>
            </div>

            {/* Live Morphing 5-Axis SVG Geometry */}
            <div className="mt-4 border border-[#FFFFFF]/12 bg-[#0D231C] p-3">
              <svg viewBox="0 0 300 188" className="h-44 w-full" aria-hidden="true">
                {[0.95, 0.65, 0.35].map((scale) => (
                  <path
                    key={scale}
                    d={buildRadarPath([scale, scale, scale, scale, scale])}
                    fill="none"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="1"
                  />
                ))}
                {RADAR_AXES.map((axis) => {
                  const rad = (axis.angle * Math.PI) / 180;
                  return (
                    <line
                      key={axis.label}
                      x1="150"
                      y1="96"
                      x2={(150 + 66 * Math.cos(rad)).toFixed(1)}
                      y2={(96 + 66 * Math.sin(rad)).toFixed(1)}
                      stroke="rgba(167,123,79,0.32)"
                      strokeWidth="1"
                    />
                  );
                })}
                <motion.path
                  animate={{ d: radarPath }}
                  transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                  fill="rgba(167, 123, 79, 0.32)"
                  stroke="#E8CFA9"
                  strokeWidth="1.75"
                />
                {RADAR_AXES.map((axis) => (
                  <text
                    key={axis.label}
                    x={axis.lx}
                    y={axis.ly}
                    textAnchor={axis.anchor}
                    fill="#D8E7E0"
                    fontSize="8"
                    fontFamily="monospace"
                  >
                    {axis.label}
                  </text>
                ))}
              </svg>

              {/* Qualitative Weight Chips (No Orphan Slots: 5 chips flex/wrap cleanly) */}
              <div className="mt-2 grid grid-cols-5 gap-1 border-t border-[#FFFFFF]/10 pt-2.5 text-center">
                {RADAR_AXES.map((axis, i) => (
                  <div key={axis.label} className="bg-[#081612]/70 px-1 py-1.5">
                    <span className="block font-mono-tech text-[7px] tracking-wider text-[#C2D6CD]/80 uppercase truncate">
                      {axis.label.split(' ')[0]}
                    </span>
                    <span className="mt-0.5 block font-mono-tech text-[9px] font-semibold text-[#E8CFA9]">
                      {activeFactor.axisLevels[i]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeFactor.code}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="mt-5 space-y-3.5"
              >
                <h3 className="font-display text-2xl font-medium text-[#FFFFFF]">
                  {activeFactor.title}
                </h3>
                <div className="border-l-2 border-[#FFFFFF]/40 bg-[#0D231C] p-3.5">
                  <span className="font-mono-tech text-[9px] font-semibold tracking-[0.18em] text-[#D9B68C] uppercase">
                    Typical Buyer Blind Spot
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-[#EBF2EE]">
                    {activeFactor.blindSpot}
                  </p>
                </div>
                <div className="border-l-2 border-[#265E50] bg-[#0D231C]/65 p-3.5">
                  <span className="font-mono-tech text-[9px] font-semibold tracking-[0.18em] text-[#C2D6CD] uppercase">
                    Key Decision Question Answered
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-[#FFFFFF]">
                    {activeFactor.decisionQuestion}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Pinned Advisory Boundary Disclaimer */}
          <div className="mt-6 flex items-start gap-2.5 border border-[#FFFFFF]/25 bg-[#0D231C] p-3.5 text-[11px] leading-relaxed text-[#D8E7E0]">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#D9B68C]" />
            <p>
              <strong className="font-semibold text-[#FFFFFF]">Advisory Boundary: </strong>
              {INVESTMENT_GUIDANCE.disclaimer}
            </p>
          </div>
        </div>

        {/* Right 7 Cols: 10-Dimension Matrix + Paper vs Reality Trade-Off Panel */}
        <div className="flex flex-col justify-between bg-[#FFFFFF] p-6 sm:p-7 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#173F35]/15 pb-3.5">
              <div>
                <span className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#173F35] uppercase">
                  10 Qualitative Evaluation Dimensions
                </span>
                <p className="mt-0.5 text-xs text-[#265E50]">
                  Select any factor below to update the radar signature and paper-vs-reality check.
                </p>
              </div>
              <span className="font-mono-tech text-[10px] font-semibold text-[#A77B4F] uppercase">
                Click Any Criterion
              </span>
            </div>

            {/* 2x5 Grid -> 10/10 Filled Cells on desktop/tablet */}
            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {FACTOR_DETAILS.map((factor, idx) => {
                const isActive = idx === activeFactorIdx;
                return (
                  <button
                    key={factor.code}
                    type="button"
                    onClick={() => setActiveFactorIdx(idx)}
                    className={cn(
                      'group flex items-center justify-between gap-3 border px-4 py-3 text-left transition-all',
                      isActive
                        ? 'border-[#173F35] bg-[#173F35] text-[#FFFFFF] shadow-sm'
                        : 'border-[#173F35]/20 bg-[#F4F8F6] text-[#0E2821] hover:border-[#173F35]/60 hover:bg-[#EBF2EE]/75'
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={cn(
                          'mt-0.5 font-mono-tech text-[10px] font-semibold',
                          isActive ? 'text-[#E8CFA9]' : 'text-[#A77B4F]'
                        )}
                      >
                        {factor.code}
                      </span>
                      <div>
                        <span className="block text-xs font-semibold leading-snug sm:text-sm">
                          {factor.title}
                        </span>
                        <span
                          className={cn(
                            'mt-0.5 block font-mono-tech text-[9px] uppercase tracking-wider',
                            isActive ? 'text-[#C2D6CD]' : 'text-[#265E50]/80'
                          )}
                        >
                          {factor.cluster}
                        </span>
                      </div>
                    </div>
                    <ArrowRight
                      className={cn(
                        'h-3.5 w-3.5 shrink-0 transition-transform',
                        isActive ? 'translate-x-0.5 text-[#E8CFA9]' : 'text-[#173F35]/40'
                      )}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Synchronized Trade-Off Lens Panel (Matches Left Height Cleanly) */}
          <div className="mt-6 border border-[#173F35]/20 bg-[#F4F8F6] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#173F35]/15 pb-3">
              <div className="flex items-center gap-2">
                <Scale className="h-4 w-4 text-[#173F35]" />
                <span className="font-mono-tech text-[10px] font-semibold tracking-[0.18em] text-[#0E2821] uppercase">
                  Decision Reality Check · Factor {activeFactor.code}
                </span>
              </div>
              <Link
                to={`/contact?tab=consultancy&category=${encodeURIComponent(activeFactor.title)}`}
                className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] font-semibold tracking-wider text-[#173F35] uppercase underline decoration-[#A77B4F] underline-offset-4 transition-colors hover:text-[#081612]"
              >
                Discuss This Dimension
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="border border-[#173F35]/15 bg-[#FFFFFF] p-4">
                <div className="flex items-center gap-2 font-mono-tech text-[9px] font-semibold tracking-[0.16em] text-[#A77B4F] uppercase">
                  <Eye className="h-3.5 w-3.5" />
                  <span>What Looks Good On Paper</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#173F35]">
                  {activeFactor.onPaper}
                </p>
              </div>

              <div className="border border-[#173F35]/20 bg-[#0E2821] p-4 text-[#FFFFFF]">
                <div className="flex items-center gap-2 font-mono-tech text-[9px] font-semibold tracking-[0.16em] text-[#E8CFA9] uppercase">
                  <FileSearch className="h-3.5 w-3.5" />
                  <span>What Structured Review Checks</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#EBF2EE]">
                  {activeFactor.inReality}
                </p>
              </div>
            </div>

            <div className="mt-3.5 flex items-start gap-2 border-t border-[#173F35]/12 pt-3 text-xs text-[#0E2821]">
              <span className="font-mono-tech text-[10px] font-semibold text-[#173F35] uppercase shrink-0">
                Consultancy Step:
              </span>
              <span className="text-[#265E50]">{activeFactor.qualitativeCheck}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Layer 3: Cross-Asset Structural Consideration Matrix (3 Equal-Height Cards) */}
      <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-3">
        {ASSET_MATRIX.map((asset, idx) => {
          const Icon = asset.icon;
          const isCenter = idx === 1;
          return (
            <div
              key={asset.type}
              className={cn(
                'flex flex-col justify-between border p-6 transition-transform duration-300 hover:-translate-y-0.5',
                isCenter
                  ? 'border-[#081612] bg-[#081612] text-[#FFFFFF]'
                  : 'border-[#173F35]/20 bg-[#F4F8F6] text-[#0E2821]'
              )}
            >
              <div>
                <div
                  className={cn(
                    'flex items-center justify-between border-b pb-3',
                    isCenter ? 'border-[#FFFFFF]/15' : 'border-[#173F35]/15'
                  )}
                >
                  <span
                    className={cn(
                      'font-mono-tech text-[10px] font-semibold tracking-[0.18em] uppercase',
                      isCenter ? 'text-[#E8CFA9]' : 'text-[#173F35]'
                    )}
                  >
                    Comparison Lens 0{idx + 1}
                  </span>
                  <Icon
                    className={cn(
                      'h-4 w-4 shrink-0',
                      isCenter ? 'text-[#D9B68C]' : 'text-[#173F35]'
                    )}
                  />
                </div>

                <h4 className="mt-4 font-display text-2xl font-medium">{asset.type}</h4>

                <dl className="mt-4 space-y-3 text-xs leading-relaxed">
                  <div>
                    <dt
                      className={cn(
                        'font-mono-tech text-[9px] font-semibold tracking-[0.16em] uppercase',
                        isCenter ? 'text-[#C2D6CD]' : 'text-[#265E50]'
                      )}
                    >
                      Pre-Commitment Friction
                    </dt>
                    <dd className={isCenter ? 'mt-0.5 text-[#FFFFFF]' : 'mt-0.5 text-[#0E2821]'}>
                      {asset.entryFriction}
                    </dd>
                  </div>
                  <div>
                    <dt
                      className={cn(
                        'font-mono-tech text-[9px] font-semibold tracking-[0.16em] uppercase',
                        isCenter ? 'text-[#C2D6CD]' : 'text-[#265E50]'
                      )}
                    >
                      Ongoing Holding Reality
                    </dt>
                    <dd className={isCenter ? 'mt-0.5 text-[#FFFFFF]' : 'mt-0.5 text-[#0E2821]'}>
                      {asset.holdingReality}
                    </dd>
                  </div>
                </dl>
              </div>

              <div
                className={cn(
                  'mt-5 border-t pt-3 text-[11px] leading-snug',
                  isCenter
                    ? 'border-[#FFFFFF]/15 text-[#D8E7E0]'
                    : 'border-[#173F35]/15 text-[#173F35]'
                )}
              >
                <span className="font-mono-tech text-[9px] font-semibold tracking-wider uppercase block">
                  Stewardship Fit
                </span>
                {asset.managementFit}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
