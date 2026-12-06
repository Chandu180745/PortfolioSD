import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  FileCheck2,
  Landmark,
  Pause,
  Play,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { SectionHeader } from '@/components/sections/SectionHeader';
import { ArchitecturalFrameImage } from '@/components/animations/ArchitecturalFrameImage';
import { ArchitecturalTicker } from '@/components/animations/ArchitecturalTicker';
import { ActionButton } from '@/components/animations/ActionButton';
import { KineticScrollBand } from '@/components/animations/KineticScrollBand';
import { ApprovalThresholdDemo } from '@/components/process/ApprovalThresholdDemo';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { BRAND_DATA } from '@/data/brand';
import { APPROACH_DATA } from '@/data/approach';
import { SITE_CONFIG } from '@/config/site';
import { ARCHITECTURAL_IMAGES } from '@/assets/images';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

const METHODOLOGY_PROTOCOLS = [
  {
    touchpoint: 'Initial Discovery Brief',
    output: 'Property Profile & Owner Goals',
    summary:
      'Capture ownership structure, residency status (local or NRI), occupancy state, and primary asset priorities.',
  },
  {
    touchpoint: 'On-Site Physical Walk',
    output: 'Baseline Condition & Photo Log',
    summary:
      'Inspect structural surfaces, utilities, fixtures, and documentation readiness across the Hyderabad property.',
  },
  {
    touchpoint: 'Mandate Alignment',
    output: 'Signed Scope & Approval Thresholds',
    summary:
      'Define exact management responsibilities, inspection cadence, and expenditure approval limits before onboarding.',
  },
  {
    touchpoint: 'Day-to-Day Operations',
    output: 'Active Coordination & Tenant Desk',
    summary:
      'Serve as the structured single point of coordination for occupancy tracking, notices, and scheduled checks.',
  },
  {
    touchpoint: 'Authorisation Gate',
    output: 'Written Owner Sign-Off Record',
    summary:
      'Present written repair estimates and critical asset decisions directly to the owner prior to execution.',
  },
  {
    touchpoint: 'Human-Supervised Work',
    output: 'Before/After Visual Verification',
    summary:
      'Staff manually select local trade vendors, coordinate site access, and verify completion quality in person.',
  },
  {
    touchpoint: 'Monthly Accounting',
    output: 'Reconciled Statement & Archive',
    summary:
      'Deliver itemised rent reconciliation, approved expense invoices, and property status updates cleanly.',
  },
] as const;

const PRINCIPLE_GROUPS = [
  { id: 'all', label: 'All (09)' },
  { id: 'authority', label: 'Owner Authority' },
  { id: 'records', label: 'Cost & Records' },
] as const;

const ABOUT_LENSES = [
  {
    id: 'identity',
    code: '01',
    label: 'Identity',
    title: 'Sole Proprietorship · Hyderabad',
    body: BRAND_DATA.about.positioningSummary,
    highlight: 'Single point of accountability from onboarding through monthly reporting.',
  },
  {
    id: 'management',
    code: '02',
    label: 'Primary Practice',
    title: 'Supervised Property Management',
    body: 'End-to-end residential, commercial, and industrial oversight covering inspections, tenant administration, maintenance approvals, and NRI remote coordination.',
    highlight: 'Owner retains 100% authority over deposits and major expenditure.',
  },
  {
    id: 'consultancy',
    code: '03',
    label: 'Advisory Scope',
    title: 'Real Estate Consultancy',
    body: 'Requirement-based property shortlisting, site visits, buying/selling coordination, and transparent market evaluation across 20 Hyderabad localities.',
    highlight: 'Practical asset guidance without exaggerated return claims.',
  },
] as const;

export const AboutPage: React.FC = () => {
  useDocumentMeta({
    title: 'About & Our Approach | SD Consulting — Hyderabad',
    description:
      'Learn about SD Consulting, our brand promise, differentiators, supervised property management approach, maintenance and financial workflows, and reporting standards.',
    canonicalPath: '/about',
  });

  const reducedMotion = useReducedMotion();
  const [selectedPillar, setSelectedPillar] = useState<string>(BRAND_DATA.about.pillars[0]);
  const [activeLensIdx, setActiveLensIdx] = useState<number>(0);
  const [activeDiffIdx, setActiveDiffIdx] = useState<number>(0);
  const [activeMethodIdx, setActiveMethodIdx] = useState<number>(0);
  const [principleFilter, setPrincipleFilter] = useState<'all' | 'authority' | 'records'>('all');
  const [deckMode, setDeckMode] = useState<'split' | 'maintenance' | 'settlement'>('split');
  const [maintStepIdx, setMaintStepIdx] = useState<number>(0);
  const [finStepIdx, setFinStepIdx] = useState<number>(0);
  const [autoCycleDeck, setAutoCycleDeck] = useState<boolean>(true);

  const activeLens = ABOUT_LENSES[activeLensIdx] ?? ABOUT_LENSES[0];
  const activeDiff = BRAND_DATA.differentiators[activeDiffIdx] ?? BRAND_DATA.differentiators[0];
  const activeMethodStep = APPROACH_DATA.methodologyFlow[activeMethodIdx] ?? APPROACH_DATA.methodologyFlow[0];
  const activeMethodMeta = METHODOLOGY_PROTOCOLS[activeMethodIdx] ?? METHODOLOGY_PROTOCOLS[0];

  const activeMaintStep =
    APPROACH_DATA.maintenanceApprovalSteps[maintStepIdx] ??
    APPROACH_DATA.maintenanceApprovalSteps[0];
  const activeFinStep =
    APPROACH_DATA.financialReportingSteps[finStepIdx] ??
    APPROACH_DATA.financialReportingSteps[0];

  useEffect(() => {
    if (!autoCycleDeck || reducedMotion) return;
    const timer = window.setInterval(() => {
      setMaintStepIdx((prev) => (prev + 1) % APPROACH_DATA.maintenanceApprovalSteps.length);
      setFinStepIdx((prev) => (prev + 1) % APPROACH_DATA.financialReportingSteps.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [autoCycleDeck, reducedMotion]);

  const stepPrinciple = (delta: number) => {
    setActiveDiffIdx(
      (prev) => (prev + delta + BRAND_DATA.differentiators.length) % BRAND_DATA.differentiators.length
    );
  };

  const filteredPrinciples = APPROACH_DATA.supervisedPrinciples
    .map((text, idx) => ({
      text,
      num: String(idx + 1).padStart(2, '0'),
      group: idx < 4 ? ('authority' as const) : ('records' as const),
      tag:
        idx < 4
          ? 'OWNER AUTHORITY'
          : idx === 5
            ? 'MANUAL STAFF DISPATCH'
            : 'DOCUMENTED AUDIT',
    }))
    .filter((item) => principleFilter === 'all' || item.group === principleFilter);

  return (
    <div className="bg-[#FFFFFF] text-[#0E2821]">
      {/* BESPOKE ARCHITECTURAL OPENING: Dark Obsidian & Emerald Stewardship Dossier */}
      <section className="relative overflow-hidden border-b border-[#A77B4F]/25 bg-[#0B1410] pt-30 pb-16 text-[#F4F0E6] sm:pt-36 sm:pb-22">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 18% 22%, rgba(23, 63, 53, 0.55) 0%, transparent 48%), radial-gradient(circle at 86% 78%, rgba(167, 123, 79, 0.16) 0%, transparent 44%)',
          }}
        />
        <div className="architectural-grid-lines pointer-events-none absolute inset-0 opacity-25" />

        <div className="relative mx-auto max-w-[90rem] 2xl:max-w-[100rem] px-4 sm:px-6 lg:px-8">
          {/* Crisp Cleared Breadcrumb & Practice Datum Bar */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#FFFFFF]/15 pb-3.5 font-mono-tech text-[10px] tracking-[0.18em] text-[#C2D6CD] uppercase">
            <div className="flex items-center gap-2">
              <Link to="/" className="transition-colors hover:text-[#FFFFFF]">
                Home
              </Link>
              <span className="text-[#A77B4F]">/</span>
              <span className="font-semibold text-[#FFFFFF]">About &amp; Approach</span>
            </div>
            <span className="text-[#E8CFA9]">HYDERABAD · SOLE PROPRIETORSHIP · ACTIVE PRACTICE</span>
          </div>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Editorial Statement & Interactive Practice Lens */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-3 border border-[#A77B4F]/40 bg-[#101E18] px-3.5 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#A77B4F]" />
                <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#E8CFA9] uppercase">
                  About SD Consulting
                </span>
              </div>

              <h1 className="text-hero-fluid mt-6 font-display font-medium tracking-tight text-[#F4F0E6]">
                <span className="block">STRUCTURED STEWARDSHIP</span>
                <span className="block text-[#A77B4F]">FOR MODERN OWNERSHIP.</span>
              </h1>

              {/* Interactive 3-Lens Identity Switcher */}
              <div className="mt-8 border border-[#FFFFFF]/15 bg-[#101C17]">
                <div className="grid grid-cols-3 border-b border-[#FFFFFF]/15">
                  {ABOUT_LENSES.map((lens, idx) => {
                    const active = idx === activeLensIdx;
                    return (
                      <button
                        key={lens.id}
                        type="button"
                        onClick={() => setActiveLensIdx(idx)}
                        className={cn(
                          'flex items-center justify-between gap-2 border-r border-[#FFFFFF]/12 px-3 py-3 text-left transition-colors last:border-r-0 sm:px-4',
                          active
                            ? 'bg-[#173F35] text-[#FFFFFF]'
                            : 'bg-[#0C1712] text-[#C2D6CD] hover:bg-[#13261E] hover:text-[#FFFFFF]'
                        )}
                      >
                        <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase">
                          <span className="mr-1.5 text-[#E8CFA9]">{lens.code}</span>
                          <span className="hidden sm:inline">{lens.label}</span>
                        </span>
                        {active && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#A77B4F]" />}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeLens.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="p-5 sm:p-6"
                  >
                    <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#E8CFA9] uppercase">
                      {activeLens.title}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#EBF2EE] sm:text-base">
                      {activeLens.body}
                    </p>
                    <p className="mt-3 border-l-2 border-[#A77B4F] pl-3 font-mono-tech text-[11px] text-[#C2D6CD]">
                      {activeLens.highlight}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <ActionButton
                  label="Explore Our Approach"
                  to="#approach"
                  variant="primary"
                  trackingLocation="hero-about"
                />
                <ActionButton
                  label="Governance Charter"
                  to="#disclosures"
                  variant="secondary"
                  trackingLocation="hero-about"
                />
              </div>
            </div>

            {/* Right Layered Architectural Aperture & Practice Crest Medallion */}
            <div className="relative lg:col-span-5">
              <div className="relative border border-[#A77B4F]/35 bg-[#101C17] p-3 shadow-[0_28px_70px_rgba(0,0,0,0.5)]">
                <div className="relative aspect-[4/4] overflow-hidden bg-[#0E2821] sm:aspect-[5/4] lg:aspect-[4/4]">
                  <motion.img
                    initial={reducedMotion ? false : { scale: 1.06, opacity: 0.8 }}
                    animate={{ scale: 1, opacity: 0.92 }}
                    transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                    src={ARCHITECTURAL_IMAGES.interiorLiving.src}
                    alt={ARCHITECTURAL_IMAGES.interiorLiving.alt}
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1410] via-[#0B1410]/25 to-transparent" />

                  {/* Corner Registration Ticks */}
                  <span className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t border-l border-[#A77B4F]" />
                  <span className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t border-r border-[#A77B4F]" />
                  <span className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b border-l border-[#A77B4F]" />
                  <span className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b border-r border-[#A77B4F]" />

                  {/* Top Coordinate Tag */}
                  <div className="absolute top-5 right-5 left-5 flex items-center justify-between font-mono-tech text-[9px] tracking-[0.2em] text-[#E8CFA9] uppercase">
                    <span>17.3850&deg; N · 78.4867&deg; E</span>
                    <span>HYDERABAD</span>
                  </div>

                  {/* Docked Official Logo & Credential Medallion */}
                  <div className="absolute right-4 bottom-4 left-4 border border-[#A77B4F]/45 bg-[#0B1410]/94 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <BrandLogo variant="wordmark" tone="light" size="sm" />
                      <span className="border border-[#A77B4F]/50 bg-[#173F35]/60 px-2.5 py-1 font-mono-tech text-[9px] tracking-[0.18em] text-[#E8CFA9] uppercase">
                        Owner Authority First
                      </span>
                    </div>
                    <div className="mt-3 grid grid-cols-3 gap-2 border-t border-[#FFFFFF]/12 pt-3 font-mono-tech text-[9px] uppercase">
                      <div>
                        <span className="block text-[#C2D6CD]">Divisions</span>
                        <span className="mt-0.5 block font-semibold text-[#FFFFFF]">02 Active</span>
                      </div>
                      <div>
                        <span className="block text-[#C2D6CD]">Corridors</span>
                        <span className="mt-0.5 block font-semibold text-[#FFFFFF]">20 Localities</span>
                      </div>
                      <div>
                        <span className="block text-[#C2D6CD]">Vendor Flow</span>
                        <span className="mt-0.5 block font-semibold text-[#E8CFA9]">Staff-Led</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ArchitecturalTicker
        theme="dark"
        items={[
          'OWNER AUTHORITY PRESERVED',
          'SUPERVISED MANAGEMENT',
          'MANUAL VENDOR SELECTION',
          'RECONCILED STATEMENTS',
          'HYDERABAD ACTIVE PRACTICE',
          'TRANSPARENT DOCUMENTATION',
        ]}
      />

      {/* 1. Sticky Manifesto Split + Dynamic Pillar Aperture */}
      <section className="relative border-b border-[#173F35]/15 bg-[#FFFFFF] py-16 sm:py-22">
        <KineticScrollBand className="relative mx-auto max-w-[90rem] 2xl:max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left Sticky Governance Thesis */}
            <div className="lg:sticky lg:top-28 lg:col-span-5">
              <SectionHeader
                index="01"
                title="OWNERSHIP EXTENDS FAR BEYOND ACQUISITION."
                theme="botanical"
              />
              <p className="mt-6 text-base leading-relaxed text-[#173F35] sm:text-lg">
                {BRAND_DATA.about.promise}
              </p>

              {/* Interactive 3-Cell Structural Datum Strip */}
              <div className="mt-8 grid grid-cols-1 gap-3 border-t border-[#173F35]/15 pt-6 sm:grid-cols-3">
                <div className="border border-[#173F35]/15 bg-[#F4F8F6] p-4">
                  <p className="font-mono-tech text-[9px] tracking-[0.2em] text-[#265E50] uppercase">
                    Base
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#0E2821]">{SITE_CONFIG.location}</p>
                </div>
                <div className="bg-[#173F35] p-4 text-[#FFFFFF]">
                  <p className="font-mono-tech text-[9px] tracking-[0.2em] text-[#C2D6CD] uppercase">
                    Structure
                  </p>
                  <p className="mt-1 text-xs font-semibold">{SITE_CONFIG.businessStructure}</p>
                </div>
                <div className="bg-[#0E2821] p-4 text-[#FFFFFF]">
                  <p className="font-mono-tech text-[9px] tracking-[0.2em] text-[#C2D6CD] uppercase">
                    Status
                  </p>
                  <p className="mt-1 text-xs font-semibold">{SITE_CONFIG.businessStage}</p>
                </div>
              </div>
            </div>

            {/* Right Architectural Visual + Interactive Pillar Matrix */}
            <div className="space-y-6 lg:col-span-7">
              <div className="border border-[#173F35]/20 bg-[#EBF2EE] p-3">
                <ArchitecturalFrameImage
                  src={ARCHITECTURAL_IMAGES.heroVilla.src}
                  alt={ARCHITECTURAL_IMAGES.heroVilla.alt}
                  aspectRatio="aspect-[16/9]"
                  coordinateLabel={`PILLAR FOCUS: ${selectedPillar.toUpperCase()}`}
                />
              </div>

              {/* Operational Authority Allocation Chart */}
              <div className="border border-[#173F35]/20 bg-[#FFFFFF] p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#173F35]/15 pb-3">
                  <span className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#173F35] uppercase">
                    Decision &amp; Custody Split Visualization
                  </span>
                  <span className="font-mono-tech text-[10px] text-[#265E50] uppercase">
                    Owner Sovereignty Architecture
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {[
                    { label: 'Major Approvals & Deposits', owner: '100% Owner Held', barWidth: '100%' },
                    { label: 'Vendor Dispatch & Checks', owner: 'Human-Reviewed', barWidth: '88%' },
                    { label: 'Monthly Audit & Evidence', owner: 'Reconciled Records', barWidth: '94%' },
                  ].map((row, rIdx) => (
                    <div key={row.label} className="border border-[#173F35]/15 bg-[#F4F8F6] p-3.5">
                      <p className="font-mono-tech text-[9px] tracking-[0.15em] text-[#265E50] uppercase">
                        {row.label}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#0E2821]">{row.owner}</p>
                      <div className="mt-2.5 h-1.5 w-full bg-[#D8E7E0]">
                        <motion.div
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.65, delay: rIdx * 0.08 }}
                          style={{ width: row.barWidth, transformOrigin: 'left center' }}
                          className="h-full bg-[#173F35]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-[#173F35]/20 bg-[#FFFFFF] p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#173F35]/15 pb-4">
                  <span className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#173F35] uppercase">
                    Core Stewardship Pillars
                  </span>
                  <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#265E50] uppercase">
                    Active: {selectedPillar}
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {BRAND_DATA.about.pillars.map((pillar, idx) => {
                    const active = selectedPillar === pillar;
                    return (
                      <motion.button
                        key={pillar}
                        type="button"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.985 }}
                        onClick={() => setSelectedPillar(pillar)}
                        className={cn(
                          'relative flex items-center justify-between gap-3 overflow-hidden border px-4 py-4 text-left transition-colors',
                          active
                            ? 'border-[#0E2821] bg-gradient-to-r from-[#0E2821] to-[#173F35] text-[#FFFFFF]'
                            : 'border-[#173F35]/18 bg-[#F4F8F6] text-[#0E2821] hover:border-[#173F35]'
                        )}
                      >
                        <div className="relative z-10 flex items-center gap-3">
                          <span
                            className={cn(
                              'font-mono-tech text-[10px] font-semibold',
                              active ? 'text-[#C2D6CD]' : 'text-[#265E50]'
                            )}
                          >
                            0{idx + 1}
                          </span>
                          <span className="text-xs font-medium">{pillar}</span>
                        </div>
                        <Check
                          className={cn(
                            'relative z-10 h-3.5 w-3.5 shrink-0',
                            active ? 'text-[#FFFFFF]' : 'text-[#173F35]/35'
                          )}
                        />
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </KineticScrollBand>
      </section>

      {/* 2. Architectural Exhibition Dial — Interactive 8-Principle Theater */}
      <section className="relative overflow-hidden border-b border-[#173F35]/20 bg-[#0E2821] py-16 text-[#FFFFFF] sm:py-22">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)',
            backgroundSize: '88px 88px',
          }}
        />
        <KineticScrollBand className="relative mx-auto max-w-[90rem] 2xl:max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="02"
            title="EIGHT PRINCIPLES GUIDING EVERY ENGAGEMENT."
            description="Select any numbered plate along the architectural index dial to examine how operational clarity and accountability shape our practice."
            theme="dark"
            align="split"
          />

          {/* Top Horizontal Interactive Dial Tabs */}
          <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4 xl:grid-cols-8">
            {BRAND_DATA.differentiators.map((diff, idx) => {
              const active = idx === activeDiffIdx;
              return (
                <button
                  key={diff.code}
                  type="button"
                  onClick={() => setActiveDiffIdx(idx)}
                  className={cn(
                    'relative overflow-hidden border p-4 text-left transition-colors',
                    active
                      ? 'border-[#FFFFFF] bg-[#FFFFFF] text-[#0E2821]'
                      : 'border-[#FFFFFF]/18 bg-[#173F35]/55 text-[#FFFFFF] hover:border-[#FFFFFF]/55'
                  )}
                >
                  <span
                    className={cn(
                      'relative z-10 block font-display text-2xl font-semibold',
                      active ? 'text-[#173F35]' : 'text-[#C2D6CD]'
                    )}
                  >
                    {diff.code}
                  </span>
                  <span className="relative z-10 mt-2 block truncate font-mono-tech text-[10px] tracking-[0.14em] uppercase">
                    {diff.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Two-Tone Theatrical Focus Reveal */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDiff.code}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 grid grid-cols-1 border border-[#FFFFFF]/25 lg:grid-cols-12"
            >
              <div className="flex flex-col justify-between bg-[#FFFFFF] p-8 text-[#0E2821] sm:p-10 lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[10px] font-semibold tracking-[0.22em] text-[#173F35] uppercase">
                      Principle Plate · {activeDiff.code} / 08
                    </span>
                    <Sparkles className="h-4 w-4 text-[#173F35]" />
                  </div>
                  <p className="mt-6 font-display text-6xl font-semibold text-[#173F35] sm:text-7xl">
                    {activeDiff.code}
                  </p>
                  <h3 className="mt-4 font-display text-3xl font-medium text-[#0E2821] sm:text-4xl">
                    {activeDiff.title}
                  </h3>
                </div>

                <div className="mt-8 flex items-center gap-3 border-t border-[#173F35]/15 pt-5">
                  <button
                    type="button"
                    onClick={() => stepPrinciple(-1)}
                    aria-label="Previous principle"
                    className="flex h-10 w-10 items-center justify-center border border-[#173F35]/25 bg-[#FFFFFF] text-[#0E2821] transition-colors hover:border-[#173F35] hover:bg-[#173F35] hover:text-[#FFFFFF]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepPrinciple(1)}
                    aria-label="Next principle"
                    className="flex h-10 w-10 items-center justify-center border border-[#173F35]/25 bg-[#FFFFFF] text-[#0E2821] transition-colors hover:border-[#173F35] hover:bg-[#173F35] hover:text-[#FFFFFF]"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <span className="ml-2 font-mono-tech text-[10px] tracking-[0.18em] text-[#265E50] uppercase">
                    Cycle Principles
                  </span>
                </div>
              </div>

              <div className="flex flex-col justify-between bg-[#173F35] p-8 text-[#FFFFFF] sm:p-12 lg:col-span-7">
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.22em] text-[#C2D6CD] uppercase">
                    Operational Interpretation
                  </p>
                  <p className="mt-5 text-xl leading-relaxed font-light text-[#FFFFFF] sm:text-2xl">
                    {activeDiff.description}
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#FFFFFF]/20 pt-6 sm:grid-cols-2">
                  <div className="border border-[#FFFFFF]/15 bg-[#0E2821]/60 p-4">
                    <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#C2D6CD] uppercase">
                      Owner Control
                    </p>
                    <p className="mt-1.5 text-xs text-[#EBF2EE]">
                      Major maintenance decisions and expenditure approvals remain explicitly with
                      the property owner.
                    </p>
                  </div>
                  <div className="border border-[#FFFFFF]/15 bg-[#0E2821]/60 p-4">
                    <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#C2D6CD] uppercase">
                      Operational Standard
                    </p>
                    <p className="mt-1.5 text-xs text-[#EBF2EE]">
                      Scoped specifically per asset without overstated promises or automated vendor
                      routing.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </KineticScrollBand>
      </section>

      {/* 3. REDESIGNED: Architectural Command Blueprint & Live Governance Studio */}
      <section
        id="approach"
        className="relative overflow-hidden border-b border-[#173F35]/15 bg-[#F4F0E6] py-16 text-[#101613] sm:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 12% 16%, rgba(23, 63, 53, 0.08) 0%, transparent 42%), radial-gradient(circle at 88% 84%, rgba(167, 123, 79, 0.12) 0%, transparent 44%)',
          }}
        />
        <KineticScrollBand className="relative mx-auto max-w-[90rem] 2xl:max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="03"
            title="SUPERVISED MANAGEMENT. DOCUMENTED AT EVERY STEP."
            description={APPROACH_DATA.introduction}
            theme="light"
            align="split"
          />

          {/* Interactive 7-Stage Connected Architectural Conduit */}
          <div className="mt-10 border border-[#173F35]/20 bg-[#FFFFFF] shadow-[0_18px_46px_rgba(16,22,19,0.06)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#173F35]/15 bg-[#101613] px-5 py-3.5 text-[#F4F0E6] sm:px-7">
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-[#A77B4F]" />
                <span className="font-mono-tech text-[10px] tracking-[0.22em] uppercase">
                  07-Stage Supervised Operating Conduit
                </span>
              </div>
              <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#C2D6CD] uppercase">
                Stage 0{activeMethodIdx + 1} of 0{APPROACH_DATA.methodologyFlow.length} · Click to Inspect
              </span>
            </div>

            {/* Horizontal / Grid Connected Node Track (Zero Empty Grid Cells at All Breakpoints) */}
            <div className="grid grid-cols-2 divide-x divide-y divide-[#173F35]/12 border-b border-[#173F35]/15 sm:grid-cols-3 lg:grid-cols-7 lg:divide-y-0">
              {APPROACH_DATA.methodologyFlow.map((step, idx) => {
                const active = idx === activeMethodIdx;
                const completed = idx < activeMethodIdx;
                const isLast = idx === APPROACH_DATA.methodologyFlow.length - 1;
                return (
                  <button
                    key={step}
                    type="button"
                    onClick={() => setActiveMethodIdx(idx)}
                    className={cn(
                      'group relative flex flex-col justify-between p-4 text-left transition-colors sm:p-5',
                      isLast && 'col-span-2 sm:col-span-3 lg:col-span-1',
                      active
                        ? 'bg-[#173F35] text-[#FFFFFF]'
                        : completed
                          ? 'bg-[#EBF2EE] text-[#0E2821] hover:bg-[#D8E7E0]'
                          : 'bg-[#FFFFFF] text-[#0E2821] hover:bg-[#F4F8F6]'
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          'font-display text-2xl font-semibold leading-none',
                          active ? 'text-[#E8CFA9]' : 'text-[#A77B4F]'
                        )}
                      >
                        0{idx + 1}
                      </span>
                      <span
                        className={cn(
                          'h-2 w-2 rounded-full transition-colors',
                          active
                            ? 'bg-[#E8CFA9]'
                            : completed
                              ? 'bg-[#173F35]'
                              : 'bg-[#173F35]/20 group-hover:bg-[#173F35]/60'
                        )}
                      />
                    </div>
                    <span className="mt-4 font-mono-tech text-[10px] font-semibold tracking-[0.14em] uppercase">
                      {step}
                    </span>
                    {active && (
                      <span className="absolute right-0 bottom-0 left-0 h-[3px] bg-[#A77B4F]" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Live Stage Dossier Panel */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMethodStep}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 items-center gap-6 bg-[#FFFFFF] p-6 sm:p-8 lg:grid-cols-12"
              >
                <div className="lg:col-span-6">
                  <div className="flex items-center gap-2.5 font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#A77B4F] uppercase">
                    <span>Stage 0{activeMethodIdx + 1} Protocol</span>
                    <span>·</span>
                    <span className="text-[#173F35]">{activeMethodMeta.touchpoint}</span>
                  </div>
                  <h3 className="mt-2 font-display text-3xl font-medium text-[#101613] sm:text-4xl">
                    {activeMethodStep}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#173F35] sm:text-base">
                    {activeMethodMeta.summary}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-6">
                  <div className="border border-[#173F35]/15 bg-[#F4F8F6] p-4">
                    <p className="font-mono-tech text-[9px] tracking-[0.18em] text-[#265E50] uppercase">
                      Owner Touchpoint
                    </p>
                    <p className="mt-1.5 text-sm font-semibold text-[#0E2821]">
                      {activeMethodMeta.touchpoint}
                    </p>
                  </div>
                  <div className="border border-[#173F35] bg-[#0E2821] p-4 text-[#FFFFFF]">
                    <p className="font-mono-tech text-[9px] tracking-[0.18em] text-[#C2D6CD] uppercase">
                      Documented Output
                    </p>
                    <p className="mt-1.5 text-sm font-semibold text-[#E8CFA9]">
                      {activeMethodMeta.output}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Lower Equal-Height Governance Charter + Approval Threshold Lab (Zero Void Space) */}
          <div className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            {/* Left: Interactive 9-Point Supervised Authority Charter */}
            <div className="flex flex-col justify-between border border-[#173F35]/20 bg-[#0E2821] p-6 text-[#FFFFFF] sm:p-7 lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#FFFFFF]/15 pb-4">
                  <div>
                    <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#E8CFA9] uppercase">
                      Nine-Point Authority Charter
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-medium">
                      Owner Control Safeguards
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {PRINCIPLE_GROUPS.map((grp) => {
                      const active = principleFilter === grp.id;
                      return (
                        <button
                          key={grp.id}
                          type="button"
                          onClick={() => setPrincipleFilter(grp.id)}
                          className={cn(
                            'border px-2.5 py-1 font-mono-tech text-[9px] tracking-[0.14em] uppercase transition-colors',
                            active
                              ? 'border-[#A77B4F] bg-[#A77B4F] font-semibold text-[#101613]'
                              : 'border-[#FFFFFF]/20 bg-[#173F35]/50 text-[#D8E7E0] hover:border-[#FFFFFF]/45'
                          )}
                        >
                          {grp.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div
                  className={cn(
                    'mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2',
                    filteredPrinciples.length % 2 === 1 && 'sm:[&>*:last-child]:col-span-2'
                  )}
                >
                  {filteredPrinciples.map((item) => (
                    <div
                      key={item.num}
                      className="flex items-start justify-between gap-2.5 border border-[#FFFFFF]/12 bg-[#173F35]/45 px-3.5 py-3 transition-colors hover:border-[#A77B4F]/60"
                    >
                      <div className="flex items-start gap-2.5">
                        <span className="mt-0.5 font-mono-tech text-[10px] font-semibold text-[#E8CFA9]">
                          {item.num}
                        </span>
                        <p className="text-xs leading-relaxed text-[#F4F0E6]">{item.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[#FFFFFF]/15 pt-4 font-mono-tech text-[10px] uppercase">
                <div className="bg-[#173F35]/55 px-3 py-2.5">
                  <span className="block text-[9px] text-[#C2D6CD]">Approval Rule</span>
                  <span className="mt-0.5 block font-semibold text-[#E8CFA9]">100% Owner Sign-Off</span>
                </div>
                <div className="bg-[#173F35]/55 px-3 py-2.5">
                  <span className="block text-[9px] text-[#C2D6CD]">Vendor Dispatch</span>
                  <span className="mt-0.5 block font-semibold text-[#FFFFFF]">Staff-Verified Only</span>
                </div>
              </div>
            </div>

            {/* Right: Interactive Approval Threshold Simulator + Safeguards */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-6">
              <div className="flex-1 border border-[#173F35]/20 bg-[#FFFFFF] p-1">
                <ApprovalThresholdDemo />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  {
                    code: 'SAFEGUARD 01',
                    title: 'No Unauthorised Spend',
                    copy: 'Estimates shared and approved before significant work proceeds.',
                  },
                  {
                    code: 'SAFEGUARD 02',
                    title: 'Human Vendor Selection',
                    copy: 'Every technician is vetted and assigned manually by staff.',
                  },
                  {
                    code: 'SAFEGUARD 03',
                    title: 'Evidence-Backed Logs',
                    copy: 'Invoices, receipts, and condition photos accompany statements.',
                  },
                ].map((card) => (
                  <div
                    key={card.code}
                    className="border border-[#173F35]/18 bg-[#FFFFFF] p-4 shadow-[0_8px_22px_rgba(14,40,33,0.04)]"
                  >
                    <p className="font-mono-tech text-[9px] font-semibold tracking-[0.18em] text-[#A77B4F] uppercase">
                      {card.code}
                    </p>
                    <p className="mt-1.5 font-display text-lg font-medium text-[#0E2821]">
                      {card.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#173F35]">{card.copy}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </KineticScrollBand>
      </section>

      {/* 4. REDESIGNED: Dual-Engine Synchronised Operations Deck (Maintenance × Settlements) */}
      <section className="relative overflow-hidden border-b border-[#173F35]/20 bg-[#101613] py-16 text-[#F4F0E6] sm:py-24">
        <div className="architectural-grid-lines pointer-events-none absolute inset-0 opacity-20" />
        <KineticScrollBand className="relative mx-auto max-w-[90rem] 2xl:max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              index="04"
              title="HOW MAINTENANCE & OWNER SETTLEMENTS ARE COORDINATED."
              description="Two parallel operational tracks—field maintenance execution and reconciled financial accounting—governed by written owner authorisation."
              theme="dark"
            />

            {/* View Mode & Cycle Controls */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {(
                [
                  { id: 'split', label: 'Dual Track View' },
                  { id: 'maintenance', label: 'Maintenance (09)' },
                  { id: 'settlement', label: 'Settlements (07)' },
                ] as const
              ).map((m) => {
                const active = deckMode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setDeckMode(m.id)}
                    className={cn(
                      'border px-3.5 py-2 font-mono-tech text-[10px] tracking-[0.16em] uppercase transition-colors',
                      active
                        ? 'border-[#A77B4F] bg-[#A77B4F] font-semibold text-[#101613]'
                        : 'border-[#B8AD9B]/25 bg-[#173F35]/35 text-[#F4F0E6] hover:border-[#A77B4F]'
                    )}
                  >
                    {m.label}
                  </button>
                );
              })}
              {!reducedMotion && (
                <button
                  type="button"
                  onClick={() => setAutoCycleDeck((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 border border-[#B8AD9B]/30 bg-[#0E2821] px-3 py-2 font-mono-tech text-[10px] tracking-[0.16em] text-[#E8CFA9] uppercase transition-colors hover:border-[#A77B4F]"
                >
                  {autoCycleDeck ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                  <span>{autoCycleDeck ? 'Live' : 'Paused'}</span>
                </button>
              )}
            </div>
          </div>

          {/* Dual Engine Command Grid */}
          <div
            className={cn(
              'mt-10 grid grid-cols-1 gap-8',
              deckMode === 'split' ? 'lg:grid-cols-12' : 'lg:grid-cols-1'
            )}
          >
            {/* TRACK A: Nine-Step Supervised Maintenance Execution */}
            {(deckMode === 'split' || deckMode === 'maintenance') && (
              <div
                className={cn(
                  'flex flex-col justify-between border border-[#B8AD9B]/25 bg-gradient-to-b from-[#152f27] to-[#0c1a15] p-6 sm:p-8',
                  deckMode === 'split' && 'lg:col-span-6'
                )}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#FFFFFF]/15 pb-4">
                    <div className="flex items-center gap-2.5">
                      <Wrench className="h-4 w-4 text-[#A77B4F]" />
                      <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#E8CFA9] uppercase">
                        Track A · Field Execution (09 Steps)
                      </span>
                    </div>
                    <span className="bg-[#0E2821] px-2.5 py-1 font-mono-tech text-[10px] text-[#C2D6CD]">
                      Step {activeMaintStep.step} / 09
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-medium text-[#FFFFFF] sm:text-3xl">
                    Nine-Step Supervised Maintenance Execution
                  </h3>

                  {/* Active Stage Spotlight */}
                  <div className="mt-5 border border-[#A77B4F]/45 bg-[#0a1410]/85 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-[10px] font-semibold tracking-[0.18em] text-[#A77B4F] uppercase">
                        Active Stage · {activeMaintStep.step}
                      </span>
                      <span className="font-mono-tech text-[9px] text-[#C2D6CD] uppercase">
                        Human-Verified Flow
                      </span>
                    </div>
                    <p className="mt-1.5 font-display text-xl text-[#FFFFFF]">
                      {activeMaintStep.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#D8E7E0]">
                      {activeMaintStep.detail}
                    </p>
                  </div>

                  {/* Interactive 9-Step Ladder */}
                  <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {APPROACH_DATA.maintenanceApprovalSteps.map((item, idx) => {
                      const active = idx === maintStepIdx;
                      return (
                        <button
                          key={item.step}
                          type="button"
                          onClick={() => {
                            setAutoCycleDeck(false);
                            setMaintStepIdx(idx);
                          }}
                          className={cn(
                            'flex flex-col justify-between border p-3 text-left transition-colors',
                            active
                              ? 'border-[#FFFFFF] bg-[#FFFFFF] text-[#0E2821]'
                              : 'border-[#FFFFFF]/15 bg-[#0E2821]/55 text-[#F4F0E6] hover:border-[#A77B4F]/60'
                          )}
                        >
                          <div className="flex items-center justify-between">
                            <span
                              className={cn(
                                'font-mono-tech text-[10px] font-bold',
                                active ? 'text-[#173F35]' : 'text-[#A77B4F]'
                              )}
                            >
                              {item.step}
                            </span>
                            {active && <CheckCircle2 className="h-3.5 w-3.5 text-[#173F35]" />}
                          </div>
                          <span className="mt-2 text-xs font-medium leading-snug">
                            {item.title}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 border-l-2 border-[#A77B4F] bg-[#0a1410]/70 p-4 text-xs leading-relaxed text-[#D8E7E0]">
                  {APPROACH_DATA.maintenanceRuleNote}
                </div>
              </div>
            )}

            {/* TRACK B: Seven-Step Rent Reconciliation & Monthly Settlement Ledger */}
            {(deckMode === 'split' || deckMode === 'settlement') && (
              <div
                className={cn(
                  'flex flex-col justify-between border border-[#173F35]/20 bg-[#FFFFFF] p-6 text-[#0E2821] sm:p-8',
                  deckMode === 'split' && 'lg:col-span-6'
                )}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#173F35]/15 pb-4">
                    <div className="flex items-center gap-2.5">
                      <Landmark className="h-4 w-4 text-[#173F35]" />
                      <span className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#173F35] uppercase">
                        Track B · Accounting &amp; Custody (07 Steps)
                      </span>
                    </div>
                    <span className="bg-[#EBF2EE] px-2.5 py-1 font-mono-tech text-[10px] font-semibold text-[#173F35]">
                      Step {activeFinStep.step} / 07
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-medium text-[#0E2821] sm:text-3xl">
                    Seven-Step Rent Reconciliation &amp; Monthly Settlement
                  </h3>

                  {/* Interactive Vertical Ledger Timeline */}
                  <div className="mt-5 divide-y divide-[#173F35]/12 border border-[#173F35]/18">
                    {APPROACH_DATA.financialReportingSteps.map((item, idx) => {
                      const active = idx === finStepIdx;
                      return (
                        <button
                          key={item.step}
                          type="button"
                          onClick={() => {
                            setAutoCycleDeck(false);
                            setFinStepIdx(idx);
                          }}
                          className={cn(
                            'flex w-full items-start justify-between gap-4 px-4 py-3 text-left transition-colors',
                            active
                              ? 'bg-[#173F35] text-[#FFFFFF]'
                              : 'bg-[#FFFFFF] text-[#0E2821] hover:bg-[#F4F8F6]'
                          )}
                        >
                          <div className="flex items-start gap-3.5">
                            <span
                              className={cn(
                                'mt-0.5 font-mono-tech text-xs font-bold',
                                active ? 'text-[#E8CFA9]' : 'text-[#A77B4F]'
                              )}
                            >
                              {item.step}
                            </span>
                            <div>
                              <p className="text-sm font-semibold">{item.title}</p>
                              <p
                                className={cn(
                                  'mt-0.5 text-xs leading-relaxed',
                                  active ? 'text-[#D8E7E0]' : 'text-[#265E50]'
                                )}
                              >
                                {item.detail}
                              </p>
                            </div>
                          </div>
                          <FileCheck2
                            className={cn(
                              'mt-0.5 h-4 w-4 shrink-0',
                              active ? 'text-[#E8CFA9]' : 'text-[#173F35]/30'
                            )}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-2 border-t border-[#173F35]/15 pt-4 sm:grid-cols-3">
                  {[
                    'Owner Holds Security Deposit',
                    'Bank-Reconciled Credits Only',
                    'No Automated Bank Transfers',
                  ].map((rule) => (
                    <div
                      key={rule}
                      className="flex items-center gap-2 bg-[#F4F8F6] px-3 py-2 text-[11px] font-medium text-[#0E2821]"
                    >
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#173F35]" />
                      <span>{rule}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </KineticScrollBand>
      </section>

      {/* 5. Operational Transparency & Scope Charter (Clean Full-Width Redesign) */}
      <section id="disclosures" className="bg-[#EBF2EE] py-16 text-[#0E2821] sm:py-22">
        <KineticScrollBand className="mx-auto max-w-[90rem] 2xl:max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 border border-[#173F35]/20 bg-[#FFFFFF] p-6 sm:p-10 lg:grid-cols-12">
            {/* Left Executive Seal & Action Panel */}
            <div className="flex flex-col justify-between bg-[#0E2821] p-7 text-[#FFFFFF] sm:p-8 lg:col-span-4">
              <div>
                <BrandLogo variant="wordmark" tone="light" size="md" />
                <div className="mt-6 border-t border-[#FFFFFF]/15 pt-5">
                  <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#E8CFA9] uppercase">
                    Governance &amp; Scope Charter
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-medium text-[#FFFFFF]">
                    Clear Expectations From Day One
                  </h2>
                  <p className="mt-3 text-xs leading-relaxed text-[#D8E7E0]">
                    Every management and consultancy engagement is documented cleanly with explicit
                    owner authority, custody clarity, and transparent Hyderabad execution.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 border-t border-[#FFFFFF]/15 pt-6">
                <ActionButton
                  label="Manage Your Property"
                  externalMainSite
                  variant="primary"
                  trackingLocation="about-page"
                />
                <ActionButton
                  label="Contact SD Consulting"
                  to="/contact"
                  variant="secondary"
                  className="border-[#FFFFFF]/35 text-[#FFFFFF] hover:border-[#A77B4F]"
                  trackingLocation="about-page"
                />
              </div>
            </div>

            {/* Right 2x2 Numbered Charter Clauses */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
              {BRAND_DATA.about.disclosures.map((item, idx) => (
                <div
                  key={item}
                  className="flex flex-col justify-between border border-[#173F35]/18 bg-[#F4F8F6] p-6 transition-colors hover:border-[#173F35]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-3xl font-semibold text-[#A77B4F]">
                      0{idx + 1}
                    </span>
                    <span className="font-mono-tech text-[9px] tracking-[0.18em] text-[#265E50] uppercase">
                      Clause 0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-[#0E2821]">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </KineticScrollBand>
      </section>
    </div>
  );
};
