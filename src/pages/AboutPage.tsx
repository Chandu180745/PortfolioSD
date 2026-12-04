import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  FileText,
  Info,
  Sparkles,
} from 'lucide-react';
import { SectionHeader } from '@/components/sections/SectionHeader';
import { RevealText } from '@/components/animations/RevealText';
import { ArchitecturalFrameImage } from '@/components/animations/ArchitecturalFrameImage';
import { ActionButton } from '@/components/animations/ActionButton';
import { StaggerGrid } from '@/components/animations/StaggerGrid';
import { KineticScrollBand } from '@/components/animations/KineticScrollBand';
import { InteractiveWorkflowDiagram } from '@/components/process/InteractiveWorkflowDiagram';
import { ApprovalThresholdDemo } from '@/components/process/ApprovalThresholdDemo';
import { OwnerReportPreview } from '@/components/services/OwnerReportPreview';
import { InspectionReportPreview } from '@/components/services/InspectionReportPreview';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { BRAND_DATA } from '@/data/brand';
import { APPROACH_DATA } from '@/data/approach';
import { SITE_CONFIG } from '@/config/site';
import { ARCHITECTURAL_IMAGES } from '@/assets/images';
import { cn } from '@/lib/utils';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

const LOGO_CANVASES = [
  {
    id: 'white',
    label: 'Pure White Surface',
    bgClass: 'border border-[#173F35]/20 bg-[#FFFFFF] text-[#0E2821]',
    tone: 'dark' as const,
    variant: 'wordmark' as const,
  },
  {
    id: 'mint',
    label: 'Frost Green Wash',
    bgClass: 'border border-[#173F35]/25 bg-[#EBF2EE] text-[#0E2821]',
    tone: 'dark' as const,
    variant: 'wordmark' as const,
  },
  {
    id: 'forest',
    label: 'Deep Forest Stamp',
    bgClass: 'border border-[#173F35] bg-[#0E2821] text-[#FFFFFF]',
    tone: 'monochrome' as const,
    variant: 'monogram' as const,
  },
] as const;

const METHODOLOGY_GREENS = [
  'bg-[#101613] text-[#FFFFFF]',
  'bg-[#0E2821] text-[#FFFFFF]',
  'bg-[#13332B] text-[#FFFFFF]',
  'bg-[#173F35] text-[#FFFFFF]',
  'bg-[#1E4F43] text-[#FFFFFF]',
  'bg-[#265E50] text-[#FFFFFF]',
  'bg-[#EBF2EE] text-[#0E2821]',
] as const;

export const AboutPage: React.FC = () => {
  useDocumentMeta({
    title: 'About & Our Approach | SD Consulting — Hyderabad',
    description:
      'Learn about SD Consulting, our brand promise, differentiators, supervised property management approach, maintenance and financial workflows, and reporting standards.',
    canonicalPath: '/about',
  });

  const [selectedLifecycleIdx, setSelectedLifecycleIdx] = useState(3);
  const [selectedPillar, setSelectedPillar] = useState<string>(BRAND_DATA.about.pillars[0]);
  const [activeDiffIdx, setActiveDiffIdx] = useState<number>(0);
  const [logoCanvasIdx, setLogoCanvasIdx] = useState<number>(0);

  const activeCanvas = LOGO_CANVASES[logoCanvasIdx];
  const activeDiff = BRAND_DATA.differentiators[activeDiffIdx] ?? BRAND_DATA.differentiators[0];
  const activeLifecycle =
    APPROACH_DATA.lifecycleStages[selectedLifecycleIdx] ?? APPROACH_DATA.lifecycleStages[0];

  const stepPrinciple = (delta: number) => {
    setActiveDiffIdx(
      (prev) => (prev + delta + BRAND_DATA.differentiators.length) % BRAND_DATA.differentiators.length
    );
  };

  return (
    <div className="bg-[#FFFFFF] text-[#0E2821]">
      {/* BESPOKE OPENING 01: Full-Width Architectural Broadsheet & Panoramic Ribbon */}
      <section className="relative overflow-hidden border-b border-[#173F35]/20 bg-[#FFFFFF] pt-28 pb-0 sm:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(23, 63, 53, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(23, 63, 53, 0.045) 1px, transparent 1px)',
            backgroundSize: '84px 84px',
          }}
        />
        <div className="relative mx-auto max-w-[90rem] 2xl:max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-2 border-b border-[#173F35]/20 pb-3 font-mono-tech text-[10px] tracking-[0.18em] text-[#265E50] uppercase">
            <div className="flex items-center gap-2">
              <Link to="/" className="hover:text-[#0E2821]">
                Home
              </Link>
              <span>/</span>
              <span className="font-semibold text-[#0E2821]">About &amp; Approach</span>
            </div>
            <span>HYDERABAD · SOLE PROPRIETORSHIP · PRE-LAUNCH</span>
          </div>

          <div className="grid grid-cols-1 items-end gap-8 pb-10 lg:grid-cols-12">
            <div className="lg:col-span-9">
              <RevealText
                as="h1"
                className="text-hero-fluid font-display font-medium tracking-tight text-[#0E2821]"
              >
                {BRAND_DATA.about.headline}
              </RevealText>
            </div>
            <div className="space-y-3 border-l-2 border-[#173F35] pl-5 lg:col-span-3">
              <p className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#173F35] uppercase">
                Practice Focus
              </p>
              <p className="text-sm leading-relaxed text-[#173F35]">
                Owner-first operational visibility, documented approvals &amp; disciplined
                stewardship.
              </p>
            </div>
          </div>
        </div>

        {/* Full-Bleed Panoramic Architectural Aperture */}
        <div className="relative border-t border-[#173F35]/20 bg-[#0E2821]">
          <div className="relative mx-auto max-w-[100rem]">
            <div className="relative aspect-[16/9] max-h-[430px] w-full overflow-hidden sm:aspect-[21/7]">
              <motion.img
                initial={{ scale: 1.08, opacity: 0.7 }}
                animate={{ scale: 1, opacity: 0.92 }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                src={ARCHITECTURAL_IMAGES.interiorLiving.src}
                alt={ARCHITECTURAL_IMAGES.interiorLiving.alt}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E2821] via-[#0E2821]/45 to-transparent" />
            </div>

            <div className="mx-auto max-w-[90rem] 2xl:max-w-[100rem] px-4 pb-10 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 items-center gap-6 border border-[#FFFFFF]/25 bg-[#173F35] p-6 text-[#FFFFFF] sm:p-8 lg:-mt-16 lg:grid-cols-12 lg:relative lg:z-10">
                <p className="text-base leading-relaxed text-[#EBF2EE] lg:col-span-7">
                  {BRAND_DATA.about.positioningSummary}
                </p>
                <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
                  <ActionButton
                    label="Explore Our Approach"
                    to="#approach"
                    variant="secondary"
                    className="border-[#FFFFFF] bg-[#FFFFFF] text-[#0E2821] hover:bg-[#EBF2EE]"
                    trackingLocation="hero-about"
                  />
                  <ActionButton
                    label="Preview Sample Report"
                    to="#sample-report"
                    variant="secondary"
                    className="border-[#FFFFFF]/40 text-[#FFFFFF] hover:border-[#FFFFFF]"
                    trackingLocation="hero-about"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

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
                <div className="bg-[#F4F8F6] p-4 border border-[#173F35]/15">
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
                    Stage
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

              {/* Operational Authority Allocation SVG Chart */}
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
                    <div key={row.label} className="bg-[#F4F8F6] p-3.5 border border-[#173F35]/15">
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
                            ? 'border-[#0E2821] text-[#FFFFFF]'
                            : 'border-[#173F35]/18 bg-[#F4F8F6] text-[#0E2821] hover:border-[#173F35]'
                        )}
                      >
                        {active && (
                          <motion.span
                            layoutId="about-pillar-active"
                            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                            className="absolute inset-0 bg-gradient-to-r from-[#0E2821] to-[#173F35]"
                          />
                        )}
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
                <motion.button
                  key={diff.code}
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setActiveDiffIdx(idx)}
                  className={cn(
                    'relative overflow-hidden border p-4 text-left transition-colors',
                    active
                      ? 'border-[#FFFFFF] text-[#0E2821]'
                      : 'border-[#FFFFFF]/18 bg-[#173F35]/55 text-[#FFFFFF] hover:border-[#FFFFFF]/55'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="about-principle-dial"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 bg-[#FFFFFF]"
                    />
                  )}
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
                </motion.button>
              );
            })}
          </div>

          {/* Two-Tone Theatrical Focus Reveal */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDiff.code}
              initial={{ opacity: 0, y: 14, clipPath: 'inset(0 0 8% 0)' }}
              animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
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
                    className="flex h-10 w-10 items-center justify-center border border-[#173F35]/25 text-[#0E2821] transition-colors hover:bg-[#173F35] hover:text-[#FFFFFF]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepPrinciple(1)}
                    aria-label="Next principle"
                    className="flex h-10 w-10 items-center justify-center border border-[#173F35]/25 text-[#0E2821] transition-colors hover:bg-[#173F35] hover:text-[#FFFFFF]"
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
                      Pre-Launch Standard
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

      {/* 3. Approach Vertical Spine & Governance Simulation Studio */}
      <section
        id="approach"
        className="bg-canvas-botanical-sage border-b border-[#173F35]/15 py-16 text-[#0E2821] sm:py-22"
      >
        <KineticScrollBand className="mx-auto max-w-[90rem] 2xl:max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="03"
            title="SUPERVISED MANAGEMENT. DOCUMENTED AT EVERY STEP."
            description={APPROACH_DATA.introduction}
            theme="botanical"
            align="split"
          />

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Vertical 7-Shade Green Methodology Spine */}
            <div className="lg:col-span-4">
              <div className="border border-[#173F35]/20 bg-[#FFFFFF] p-6">
                <p className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#173F35] uppercase">
                  Intended Methodology Spine
                </p>
                <div className="mt-5 space-y-2">
                  {APPROACH_DATA.methodologyFlow.map((step, idx) => (
                    <motion.div
                      key={step}
                      whileHover={{ x: 4 }}
                      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                      className={cn(
                        'flex items-center justify-between border border-[#173F35]/20 px-4 py-3.5',
                        METHODOLOGY_GREENS[idx % METHODOLOGY_GREENS.length]
                      )}
                    >
                      <span className="font-mono-tech text-[11px] font-medium tracking-wider uppercase">
                        {step}
                      </span>
                      <span className="font-mono-tech text-[10px] opacity-75">0{idx + 1}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Principles & Threshold Simulator */}
            <div className="space-y-6 lg:col-span-8">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {APPROACH_DATA.supervisedPrinciples.map((principle, idx) => (
                  <motion.div
                    key={principle}
                    whileHover={{ y: -3 }}
                    className={cn(
                      'border p-5',
                      idx === 1
                        ? 'border-[#173F35] bg-[#173F35] text-[#FFFFFF]'
                        : 'border-[#173F35]/20 bg-[#FFFFFF] text-[#0E2821]'
                    )}
                  >
                    <CheckCircle2
                      className={cn(
                        'h-4 w-4 shrink-0',
                        idx === 1 ? 'text-[#C2D6CD]' : 'text-[#173F35]'
                      )}
                    />
                    <p className="mt-3 text-sm leading-relaxed">{principle}</p>
                  </motion.div>
                ))}
              </div>

              <ApprovalThresholdDemo />
            </div>
          </div>
        </KineticScrollBand>
      </section>

      {/* 4. Dual Maintenance & Settlement Workflow Sequencers */}
      <section className="border-b border-[#173F35]/15 bg-[#FFFFFF] py-16 text-[#0E2821] sm:py-22">
        <KineticScrollBand className="mx-auto max-w-[90rem] 2xl:max-w-[100rem] space-y-8 px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="04"
            title="HOW MAINTENANCE & OWNER SETTLEMENTS ARE COORDINATED."
            theme="botanical"
            align="split"
          />

          <InteractiveWorkflowDiagram
            title="Nine-Step Supervised Maintenance Execution"
            steps={APPROACH_DATA.maintenanceApprovalSteps}
            theme="dark"
            footerNote={APPROACH_DATA.maintenanceRuleNote}
          />

          <InteractiveWorkflowDiagram
            title="Seven-Step Rent Reconciliation & Monthly Statement Process"
            steps={APPROACH_DATA.financialReportingSteps}
            theme="botanical"
            footerNote="Security deposits remain with the owner according to the agreed arrangement. No automatic bank transfers or screenshot-only payment verifications are claimed."
          />
        </KineticScrollBand>
      </section>

      {/* 5. 8-Stage Property Lifecycle Conduit */}
      <section className="bg-canvas-botanical-mint border-b border-[#173F35]/15 bg-[#EBF2EE] py-16 text-[#0E2821] sm:py-22">
        <KineticScrollBand className="mx-auto max-w-[90rem] 2xl:max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="05"
            title="STRUCTURED STATUS TRACKING FROM ONBOARDING TO ARCHIVAL."
            description="Property status updates systematically according to onboarding verification, occupancy transitions, maintenance cycles, and exit closure."
            theme="botanical"
            align="split"
          />

          <div className="mt-8 border border-[#173F35]/20 bg-[#0E2821] p-6 text-[#FFFFFF] sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#C2D6CD] uppercase">
                  Active Stage · 0{selectedLifecycleIdx + 1} / 08
                </span>
                <h3 className="mt-1 font-display text-3xl">{activeLifecycle.stage}</h3>
                <p className="mt-1 text-sm text-[#EBF2EE]">{activeLifecycle.summary}</p>
              </div>
              <div className="w-full sm:w-52">
                <div className="h-2 w-full bg-[#FFFFFF]/20">
                  <motion.div
                    className="h-full bg-[#FFFFFF]"
                    animate={{
                      width: `${((selectedLifecycleIdx + 1) / APPROACH_DATA.lifecycleStages.length) * 100}%`,
                    }}
                    transition={{ duration: 0.35 }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {APPROACH_DATA.lifecycleStages.map((item, idx) => {
              const active = idx === selectedLifecycleIdx;
              const passed = idx < selectedLifecycleIdx;
              return (
                <motion.button
                  key={item.stage}
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  onClick={() => setSelectedLifecycleIdx(idx)}
                  className={cn(
                    'relative flex flex-col justify-between overflow-hidden border p-5 text-left transition-colors',
                    active
                      ? 'border-[#173F35] text-[#FFFFFF]'
                      : passed
                        ? 'border-[#173F35]/35 bg-[#D8E7E0] text-[#0E2821]'
                        : 'border-[#173F35]/15 bg-[#FFFFFF] text-[#0E2821] hover:border-[#173F35]'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="lifecycle-stage-active"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-[#173F35]"
                    />
                  )}
                  <div className="relative z-10 flex items-center justify-between">
                    <span
                      className={cn(
                        'font-mono-tech text-[10px] tracking-[0.18em] uppercase',
                        active ? 'text-[#C2D6CD]' : 'text-[#265E50]'
                      )}
                    >
                      STAGE 0{idx + 1}
                    </span>
                    <span
                      className={cn(
                        'h-2 w-2 rounded-full',
                        active ? 'bg-[#FFFFFF]' : passed ? 'bg-[#173F35]' : 'bg-[#173F35]/25'
                      )}
                    />
                  </div>
                  <h3 className="relative z-10 mt-3 font-mono-tech text-xs font-semibold tracking-[0.16em] uppercase">
                    {item.stage}
                  </h3>
                  <p
                    className={cn(
                      'relative z-10 mt-2 text-xs leading-relaxed',
                      active ? 'text-[#EBF2EE]' : 'text-[#173F35]'
                    )}
                  >
                    {item.summary}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </KineticScrollBand>
      </section>

      {/* 6. Reporting & Accountability Exhibition */}
      <section
        id="sample-report"
        className="border-b border-[#173F35]/15 bg-[#FFFFFF] py-16 text-[#0E2821] sm:py-22"
      >
        <KineticScrollBand className="mx-auto max-w-[90rem] 2xl:max-w-[100rem] space-y-8 px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="06"
            title="DOCUMENTATION OWNERS CAN EXPECT TO RECEIVE."
            description="All preview interfaces below display fictional demonstration records strictly to illustrate structure and transparency."
            theme="botanical"
            align="split"
          />

          <StaggerGrid stagger={0.05} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {APPROACH_DATA.reportTypes.map((report, idx) => (
              <motion.div
                key={report.title}
                whileHover={{ y: -3 }}
                transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                className={cn(
                  'border p-5',
                  idx % 2 === 0
                    ? 'border-[#173F35]/20 bg-[#F4F8F6] text-[#0E2821]'
                    : 'border-[#173F35] bg-[#173F35] text-[#FFFFFF]'
                )}
              >
                <FileText
                  className={cn('h-4 w-4', idx % 2 === 0 ? 'text-[#173F35]' : 'text-[#C2D6CD]')}
                />
                <h3 className="mt-3 font-display text-xl">{report.title}</h3>
                <p
                  className={cn(
                    'mt-2 text-xs leading-relaxed',
                    idx % 2 === 0 ? 'text-[#173F35]' : 'text-[#EBF2EE]'
                  )}
                >
                  {report.description}
                </p>
              </motion.div>
            ))}
          </StaggerGrid>

          <OwnerReportPreview />
          <InspectionReportPreview />
        </KineticScrollBand>
      </section>

      {/* 7. Brand Mark Aperture & Pre-Launch Disclosures */}
      <section className="bg-[#EBF2EE] py-16 text-[#0E2821] sm:py-22">
        <KineticScrollBand className="mx-auto max-w-[90rem] 2xl:max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-3xl font-medium text-[#0E2821] sm:text-4xl">
                Architectural Monogram &amp; Wordmark
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#173F35]">
                One central reusable brand mark engineered for pure white, frost green wash, and
                deep forest applications.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {LOGO_CANVASES.map((canvas, idx) => {
                  const active = idx === logoCanvasIdx;
                  return (
                    <button
                      key={canvas.id}
                      type="button"
                      onClick={() => setLogoCanvasIdx(idx)}
                      className={cn(
                        'relative border px-3.5 py-2 font-mono-tech text-[10px] tracking-[0.16em] uppercase transition-colors',
                        active
                          ? 'border-[#173F35] text-[#FFFFFF]'
                          : 'border-[#173F35]/20 bg-[#FFFFFF] text-[#173F35] hover:border-[#173F35]'
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="logo-canvas-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 bg-[#173F35]"
                        />
                      )}
                      <span className="relative z-10">{canvas.label}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCanvas.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className={cn(
                    'mt-4 flex min-h-[140px] items-center justify-between p-8',
                    activeCanvas.bgClass
                  )}
                >
                  <BrandLogo
                    variant={activeCanvas.variant}
                    tone={activeCanvas.tone}
                    size="lg"
                  />
                  <span className="font-mono-tech text-[10px] tracking-[0.2em] uppercase opacity-75">
                    {activeCanvas.label}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="lg:col-span-7">
              <div className="border border-[#173F35]/20 bg-[#FFFFFF] p-8 sm:p-10">
                <div className="flex items-center gap-2.5 font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#173F35] uppercase">
                  <Info className="h-4 w-4 text-[#265E50]" />
                  <span>Pre-Launch Transparency &amp; Scope Disclosures</span>
                </div>
                <h3 className="mt-3 font-display text-3xl text-[#0E2821]">
                  Clear Expectations From Day One
                </h3>
                <ul className="mt-6 space-y-4">
                  {BRAND_DATA.about.disclosures.map((item) => (
                    <li
                      key={item}
                      className="border-l-2 border-[#173F35] pl-4 text-sm leading-relaxed text-[#0E2821]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap gap-4 border-t border-[#173F35]/15 pt-6">
                  <ActionButton
                    label="Manage Your Property"
                    externalMainSite
                    variant="forest"
                    trackingLocation="about-page"
                  />
                  <ActionButton
                    label="Contact SD Consulting"
                    to="/contact"
                    variant="outline-sage"
                    trackingLocation="about-page"
                  />
                </div>
              </div>
            </div>
          </div>
        </KineticScrollBand>
      </section>
    </div>
  );
};
