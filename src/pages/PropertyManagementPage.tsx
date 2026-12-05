import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ShieldAlert, ArrowRight, Clock } from 'lucide-react';
import { SectionHeader } from '@/components/sections/SectionHeader';
import { RevealText } from '@/components/animations/RevealText';
import { InteractiveServiceExplorer } from '@/components/services/InteractiveServiceExplorer';
import { InspectionReportPreview } from '@/components/services/InspectionReportPreview';
import { OwnerReportPreview } from '@/components/services/OwnerReportPreview';
import { ManagementScopeComposer } from '@/components/services/ManagementScopeComposer';
import { ActionButton } from '@/components/animations/ActionButton';
import { StaggerGrid } from '@/components/animations/StaggerGrid';
import { KineticScrollBand } from '@/components/animations/KineticScrollBand';
import {
  MAINTENANCE_WORKFLOW,
  NRI_PROPERTY_MANAGEMENT,
  ONBOARDING_JOURNEY,
  PROPERTY_MANAGEMENT_HERO,
  PROPERTY_MANAGEMENT_PACKAGES,
} from '@/data/propertyManagement';
import { ARCHITECTURAL_IMAGES } from '@/assets/images';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

const NRI_CORRIDORS = [
  {
    region: 'North America (EST / PST)',
    delta: '+10.5 to +13.5 hrs offset',
    challenge:
      '10.5–13.5 hour time difference makes routine contractor and tenant follow-ups difficult.',
    coordination:
      'Scheduled photo inspection updates, consolidated monthly statements, and structured approval requests delivered asynchronously for review.',
  },
  {
    region: 'United Kingdom & Europe (GMT / CET)',
    delta: '+4.5 to +5.5 hrs offset',
    challenge: 'Coordinating society dues, lease renewals, and preventive maintenance from abroad.',
    coordination:
      'Single point of Hyderabad coordination for lease timelines, estimate comparisons, and documented completion verification.',
  },
  {
    region: 'Middle East & Singapore (GST / SGT)',
    delta: '+1.5 to -2.5 hrs offset',
    challenge:
      'Frequent short travel windows or long-term overseas residence with vacant or rented units.',
    coordination:
      'Periodic property readiness visits, utility status checks, and move-in/move-out handover documentation.',
  },
] as const;

const MAINTENANCE_SHADES = [
  'bg-[#101613] text-[#FFFFFF]',
  'bg-[#0E2821] text-[#FFFFFF]',
  'bg-[#173F35] text-[#FFFFFF]',
  'bg-[#1D4D41] text-[#FFFFFF]',
  'bg-[#265E50] text-[#FFFFFF]',
  'bg-[#D8E7E0] text-[#0E2821]',
  'bg-[#EBF2EE] text-[#0E2821]',
  'bg-[#FFFFFF] text-[#0E2821]',
] as const;

const BENTO_PILLARS = [
  {
    title: 'Residential',
    imageKey: 'residentialApartments' as const,
    spanClass: 'lg:col-span-7',
    baseSurface: 'bg-[#FFFFFF] text-[#0E2821] border-[#173F35]/20',
    isDarkBase: false,
    items: [
      'Apartments',
      'Independent houses',
      'Villas',
      'Gated communities',
      'Entire residential buildings',
    ],
    note: 'Tailored for local homeowners, portfolio landlords, and NRI property owners.',
  },
  {
    title: 'Commercial',
    imageKey: 'commercialTower' as const,
    spanClass: 'lg:col-span-5',
    baseSurface: 'bg-[#173F35] text-[#FFFFFF] border-[#173F35]',
    isDarkBase: true,
    items: [
      'Office spaces',
      'Retail properties',
      'Commercial complexes',
      'Business premises',
      'Entire commercial buildings',
    ],
    note: 'Structured around occupancy continuity, lease tracking, and common-area oversight.',
  },
  {
    title: 'Industrial',
    imageKey: 'industrialWarehouse' as const,
    spanClass: 'lg:col-span-5',
    baseSurface: 'bg-[#EBF2EE] text-[#0E2821] border-[#173F35]/25',
    isDarkBase: false,
    items: [
      'Warehouses',
      'Industrial buildings',
      'Industrial plots',
      'Manufacturing premises',
    ],
    note: 'Specialist safety certification and engineering audits require qualified professionals.',
  },
  {
    title: 'Land',
    imageKey: 'landPlots' as const,
    spanClass: 'lg:col-span-7',
    baseSurface: 'bg-[#0E2821] text-[#FFFFFF] border-[#0E2821]',
    isDarkBase: true,
    items: ['Residential plots', 'Commercial plots', 'Other land requirements'],
    note: 'Periodic boundary observation, document organisation, and shortlisting coordination.',
  },
] as const;

export const PropertyManagementPage: React.FC = () => {
  useDocumentMeta({
    title: 'Property Management Services in Hyderabad | SD Consulting',
    description:
      'Complete property management services in Hyderabad covering tenant sourcing, lease administration, rent reconciliation, inspections, maintenance coordination, and NRI property management.',
    canonicalPath: '/property-management',
  });

  const [nriRegionIdx, setNriRegionIdx] = useState(0);
  const [hoveredPackageId, setHoveredPackageId] = useState<string | null>(null);
  const [focusedPillar, setFocusedPillar] = useState<string>('Residential');
  const activeRegion = NRI_CORRIDORS[nriRegionIdx];

  return (
    <div className="bg-[#FFFFFF] text-[#0E2821]">
      {/* BESPOKE OPENING 02: Deep Evergreen Operational Cockpit + Quick-Jump Capability Matrix */}
      <section className="relative overflow-hidden border-b border-[#173F35] bg-[#0E2821] pt-28 pb-16 text-[#FFFFFF] sm:pt-36 sm:pb-22">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255, 255, 255, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.06) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
        />
        <div className="relative mx-auto max-w-[90rem] 2xl:max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-2 border-b border-[#FFFFFF]/15 pb-3 font-mono-tech text-[10px] tracking-[0.18em] text-[#C2D6CD] uppercase">
            <div className="flex items-center gap-2">
              <Link to="/" className="hover:text-[#FFFFFF]">
                Home
              </Link>
              <span>/</span>
              <span className="font-semibold text-[#FFFFFF]">Property Management</span>
            </div>
            <span className="bg-[#173F35] px-2.5 py-1 text-[#FFFFFF]">
              PRIMARY PRACTICE DIVISION
            </span>
          </div>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <RevealText
                as="h1"
                className="text-page-hero-fluid font-display font-medium tracking-tight text-[#FFFFFF]"
              >
                {PROPERTY_MANAGEMENT_HERO.headline}
              </RevealText>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#EBF2EE] sm:text-lg">
                {PROPERTY_MANAGEMENT_HERO.introduction}
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <ActionButton
                  label={PROPERTY_MANAGEMENT_HERO.ctaLabel}
                  to="/contact?tab=property-management"
                  variant="white"
                  trackingLocation="hero-pm"
                />
                <ActionButton
                  label="Manage Your Property"
                  externalMainSite
                  variant="secondary"
                  className="border-[#FFFFFF]/35 text-[#FFFFFF] hover:border-[#FFFFFF]"
                  trackingLocation="hero-pm"
                />
              </div>
            </div>

            {/* Right Interactive 4-Quadrant Cockpit Jump Matrix */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[
                  {
                    num: '01',
                    title: '15 Capability Modules',
                    desc: 'Inspect leasing, tenant coordination & periodic checks.',
                    href: '#capabilities',
                    tone: 'bg-[#FFFFFF] text-[#0E2821]',
                  },
                  {
                    num: '02',
                    title: 'NRI Global Oversight',
                    desc: 'Time-zone bridged local supervision & photo logs.',
                    href: '#nri',
                    tone: 'bg-[#173F35] text-[#FFFFFF] border-[#FFFFFF]/25',
                  },
                  {
                    num: '03',
                    title: 'Condition & Ledger Demos',
                    desc: 'Inspect illustrative monthly & room-level records.',
                    href: '#reports',
                    tone: 'bg-[#173F35] text-[#FFFFFF] border-[#FFFFFF]/25',
                  },
                  {
                    num: '04',
                    title: 'Scope & Proposed Tiers',
                    desc: 'Configure your unit profile across proposed packages.',
                    href: '#packages',
                    tone: 'bg-[#EBF2EE] text-[#0E2821]',
                  },
                ].map((quad) => (
                  <a
                    key={quad.num}
                    href={quad.href}
                    className={cn(
                      'group flex flex-col justify-between border p-6 transition-transform duration-300 hover:-translate-y-1',
                      quad.tone
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-xs font-semibold opacity-75">
                        {quad.num}
                      </span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                    <div className="mt-6">
                      <h2 className="font-display text-2xl font-medium">{quad.title}</h2>
                      <p className="mt-1.5 text-xs leading-relaxed opacity-85">{quad.desc}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1. Interactive 15-Module Capability Cockpit */}
      <section
        id="capabilities"
        className="relative border-b border-[#173F35]/15 bg-[#F4F8F6] py-16 sm:py-22"
      >
        <KineticScrollBand className="relative mx-auto max-w-[90rem] 2xl:max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="01"
            title="FIFTEEN STRUCTURED CAPABILITIES. ONE COHESIVE SYSTEM."
            description="Filter by operational cluster or step through each capability to examine detailed deliverables, workflows, and owner-approval safeguards."
            theme="botanical"
            align="split"
          />

          <div className="mt-8">
            <InteractiveServiceExplorer />
          </div>
        </KineticScrollBand>
      </section>

      {/* 2. Split-Viewport NRI Meridian Bridge (Half Deep Evergreen / Half Crisp White) */}
      <section id="nri" className="border-b border-[#173F35]/20 bg-[#FFFFFF]">
        <div className="mx-auto grid max-w-[100rem] grid-cols-1 lg:grid-cols-12">
          {/* Deep Forest Left Chamber */}
          <div className="flex flex-col justify-between bg-gradient-to-br from-[#0E2821] via-[#173F35] to-[#101613] px-6 py-16 text-[#FFFFFF] sm:px-10 lg:col-span-5 lg:py-20">
            <div>
              <h2 className="font-display text-4xl leading-[1.04] font-medium text-[#FFFFFF] sm:text-5xl">
                {NRI_PROPERTY_MANAGEMENT.headline}
              </h2>

              <p className="mt-5 text-base leading-relaxed text-[#EBF2EE]">
                {NRI_PROPERTY_MANAGEMENT.description}
              </p>

              {/* Time-Zone Meridian SVG Network & Context Console */}
              <div className="mt-7 border border-[#FFFFFF]/20 bg-[#0E2821]/85 p-5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.18em] text-[#C2D6CD] uppercase">
                    <Clock className="h-3.5 w-3.5" />
                    <span>Remote Coordination Meridian</span>
                  </div>
                  <span className="font-mono-tech text-[10px] text-[#FFFFFF]">
                    {activeRegion.delta}
                  </span>
                </div>

                {/* Live Meridian Arc Vector */}
                <svg
                  viewBox="0 0 300 54"
                  className="mt-3 h-12 w-full overflow-visible"
                  aria-hidden="true"
                >
                  <line
                    x1="20"
                    y1="42"
                    x2="280"
                    y2="42"
                    stroke="rgba(255,255,255,0.18)"
                    strokeWidth="1"
                  />
                  <motion.path
                    key={activeRegion.region}
                    d="M 24 42 Q 150 -8 276 42"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                    strokeDasharray="340"
                    initial={{ strokeDashoffset: 340, opacity: 0.4 }}
                    animate={{ strokeDashoffset: 0, opacity: 0.95 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <circle cx="24" cy="42" r="3.5" fill="#C2D6CD" />
                  <circle cx="276" cy="42" r="4" fill="#FFFFFF" />
                  <text x="18" y="53" fill="#C2D6CD" fontSize="8" fontFamily="monospace">
                    OVERSEAS OWNER
                  </text>
                  <text x="225" y="53" fill="#FFFFFF" fontSize="8" fontFamily="monospace">
                    HYDERABAD DESK
                  </text>
                </svg>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {NRI_CORRIDORS.map((item, idx) => {
                    const active = idx === nriRegionIdx;
                    return (
                      <button
                        key={item.region}
                        type="button"
                        onClick={() => setNriRegionIdx(idx)}
                        className={cn(
                          'border px-2.5 py-1 font-mono-tech text-[10px] transition-colors',
                          active
                            ? 'border-[#FFFFFF] bg-[#FFFFFF] font-semibold text-[#0E2821]'
                            : 'border-[#FFFFFF]/25 text-[#EBF2EE] hover:border-[#FFFFFF]'
                        )}
                      >
                        {item.region.split(' (')[0]}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeRegion.region}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    className="mt-4 space-y-2 border-t border-[#FFFFFF]/15 pt-3.5 text-xs"
                  >
                    <p className="text-[#C2D6CD]">{activeRegion.challenge}</p>
                    <p className="font-medium text-[#FFFFFF]">{activeRegion.coordination}</p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-5 border-l-2 border-[#FFFFFF] bg-[#173F35]/60 p-4 text-xs leading-relaxed text-[#EBF2EE]">
                {NRI_PROPERTY_MANAGEMENT.disclaimer}
              </div>
            </div>

            <div className="mt-8">
              <Link
                to="/contact?tab=property-management&source=nri"
                className="inline-flex items-center gap-2 border border-[#FFFFFF] bg-[#FFFFFF] px-6 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#0E2821] uppercase transition-colors hover:bg-[#173F35] hover:text-[#FFFFFF]"
              >
                <span>{NRI_PROPERTY_MANAGEMENT.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Crisp Pure White Right 16-Point Oversight Matrix + Residential Preview */}
          <div className="bg-[#FFFFFF] px-6 py-16 sm:px-10 lg:col-span-7 lg:py-20">
            <div className="mb-6 grid grid-cols-1 items-center gap-5 border border-[#173F35]/20 bg-[#F4F8F6] p-4 sm:grid-cols-12">
              <div className="relative aspect-[16/9] overflow-hidden bg-[#0E2821] sm:col-span-5">
                <img
                  src={ARCHITECTURAL_IMAGES.residentialApartments.src}
                  alt={ARCHITECTURAL_IMAGES.residentialApartments.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="sm:col-span-7">
                <p className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#173F35] uppercase">
                  Documented Remote Visibility
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#265E50]">
                  Time-stamped photographic inspections, tenant milestone alerts, and reconciled
                  owner statements structured for asynchronous NRI review.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#173F35]/20 pb-4">
              <p className="font-mono-tech text-[11px] font-semibold tracking-[0.22em] text-[#173F35] uppercase">
                16-Point NRI Coordination Scope
              </p>
              <span className="bg-[#EBF2EE] px-2.5 py-1 font-mono-tech text-[10px] font-medium text-[#173F35] uppercase">
                Hyderabad Ground Execution
              </span>
            </div>

            <StaggerGrid stagger={0.03} className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {NRI_PROPERTY_MANAGEMENT.services.map((service, idx) => (
                <motion.div
                  key={service}
                  whileHover={{ x: 4 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  className={cn(
                    'flex items-center gap-3 border border-[#173F35]/15 px-4 py-3.5 text-sm text-[#0E2821] transition-colors hover:border-[#173F35]',
                    idx % 2 === 0 ? 'bg-[#FFFFFF]' : 'bg-[#EBF2EE]/65'
                  )}
                >
                  <span className="font-mono-tech text-[10px] font-semibold text-[#173F35]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{service}</span>
                </motion.div>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* 3. Staggered Architectural Onboarding Staircase & Green Spectrum Maintenance Track */}
      <section className="border-b border-[#173F35]/15 bg-[#EBF2EE] py-16 sm:py-22">
        <KineticScrollBand className="mx-auto max-w-[90rem] 2xl:max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="02"
            title="ONBOARDING, MAINTENANCE & FINANCIAL SAFEGUARDS."
            theme="botanical"
          />

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Staggered White Onboarding Staircase */}
            <div className="border border-[#173F35]/20 bg-[#FFFFFF] p-6 sm:p-8 lg:col-span-5">
              <p className="font-mono-tech text-[10px] font-semibold tracking-[0.22em] text-[#173F35] uppercase">
                Property Onboarding Journey
              </p>
              <p className="mt-2 text-sm text-[#265E50]">
                Each property receives a management scope aligned with its physical characteristics
                and owner requirements.
              </p>
              <div className="mt-6 space-y-2.5">
                {ONBOARDING_JOURNEY.map((step, idx) => (
                  <motion.div
                    key={step}
                    whileHover={{ x: 6 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    className={cn(
                      'flex items-center justify-between border border-[#173F35]/20 bg-[#F4F8F6] px-4 py-3',
                      ['sm:ml-0', 'sm:ml-2', 'sm:ml-4', 'sm:ml-6', 'sm:ml-6'][Math.min(idx, 4)]
                    )}
                  >
                    <span className="font-mono-tech text-[11px] font-semibold tracking-wider text-[#0E2821] uppercase">
                      {step}
                    </span>
                    <span className="font-mono-tech text-[10px] text-[#173F35]">0{idx + 1}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Gradient Multi-Shade Green Maintenance Spectrum */}
            <div className="border border-[#173F35]/20 bg-[#FFFFFF] p-6 sm:p-8 lg:col-span-7">
              <p className="font-mono-tech text-[10px] font-semibold tracking-[0.22em] text-[#173F35] uppercase">
                Repairs &amp; Maintenance Workflow
              </p>
              <p className="mt-2 text-sm text-[#265E50]">
                Significant expenditure and important decisions require owner approval. Vendor
                selection is performed manually by SD Consulting staff—never automated.
              </p>
              <StaggerGrid stagger={0.05} className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {MAINTENANCE_WORKFLOW.map((step, idx) => (
                  <motion.div
                    key={step}
                    whileHover={{ y: -3 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    className={cn(
                      'flex flex-col justify-between border border-[#173F35]/25 p-4',
                      MAINTENANCE_SHADES[idx % MAINTENANCE_SHADES.length]
                    )}
                  >
                    <span className="font-mono-tech text-[10px] opacity-75">0{idx + 1}</span>
                    <span className="mt-5 font-mono-tech text-[10px] font-semibold tracking-wider uppercase">
                      {step}
                    </span>
                  </motion.div>
                ))}
              </StaggerGrid>
            </div>
          </div>

          <StaggerGrid stagger={0.07} className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                title: 'Owner Holds Security Deposits',
                body: 'Security deposits remain with the property owner according to the agreed arrangement—SD Consulting does not hold deposits.',
                dark: false,
              },
              {
                title: 'Reconciled Payment Verification',
                body: 'No screenshot alone is treated as verified payment. Actual rental credits require appropriate reconciliation.',
                dark: true,
              },
              {
                title: 'No Automated Transfers Claimed',
                body: 'SD Consulting provides transparent financial records and owner settlement statements, not automatic bank transfers or regulated payment services.',
                dark: false,
              },
            ].map((rule) => (
              <div
                key={rule.title}
                className={cn(
                  'flex items-start gap-3 border p-6',
                  rule.dark
                    ? 'border-[#173F35] bg-[#173F35] text-[#FFFFFF]'
                    : 'border-[#173F35]/20 bg-[#FFFFFF] text-[#0E2821]'
                )}
              >
                <ShieldAlert
                  className={cn('mt-0.5 h-5 w-5 shrink-0', rule.dark ? 'text-[#C2D6CD]' : 'text-[#173F35]')}
                />
                <div>
                  <h3 className="font-display text-xl font-medium">{rule.title}</h3>
                  <p
                    className={cn(
                      'mt-2 text-xs leading-relaxed',
                      rule.dark ? 'text-[#EBF2EE]' : 'text-[#173F35]'
                    )}
                  >
                    {rule.body}
                  </p>
                </div>
              </div>
            ))}
          </StaggerGrid>
        </KineticScrollBand>
      </section>

      {/* 4. Interactive Reporting Previews */}
      <section id="reports" className="border-b border-[#173F35]/15 bg-[#FFFFFF] py-16 sm:py-22">
        <KineticScrollBand className="mx-auto max-w-[90rem] 2xl:max-w-[100rem] space-y-10 px-4 sm:px-6 lg:px-8">
          <div>
            <SectionHeader
              index="03"
              title="TRANSPARENT CONDITION & FINANCIAL REPORTING."
              description="Interactive previews below use clearly labelled fictional demonstration data to illustrate intended reporting formats."
              theme="botanical"
              align="split"
            />
            <div className="mt-8">
              <InspectionReportPreview />
            </div>
          </div>

          <div>
            <OwnerReportPreview />
          </div>
        </KineticScrollBand>
      </section>

      {/* 5. Architectural Tier Podium (Interactive Scope Composer + Staggered White/Green Tiers) */}
      <section id="packages" className="bg-[#F4F8F6] py-16 sm:py-24">
        <KineticScrollBand className="mx-auto max-w-[90rem] 2xl:max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="04"
            title="STRUCTURED PACKAGES TAILORED TO YOUR PROPERTY."
            description="These are proposed service packages without fixed preset pricing. Actual scope and fee terms depend on property category, location, and agreed requirements."
            theme="botanical"
            align="split"
          />

          <div className="mt-8 space-y-14">
            <ManagementScopeComposer />

            <div
              onMouseLeave={() => setHoveredPackageId(null)}
              className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-3"
            >
              {PROPERTY_MANAGEMENT_PACKAGES.map((pkg, idx) => {
                const isHovered = hoveredPackageId === pkg.id;
                return (
                  <motion.div
                    key={pkg.id}
                    onMouseEnter={() => setHoveredPackageId(pkg.id)}
                    whileHover={{ y: -6 }}
                    transition={{ type: 'spring', stiffness: 340, damping: 28 }}
                    className={cn(
                      'relative flex flex-col justify-between border p-8 transition-all',
                      pkg.featured
                        ? 'border-[#0E2821] bg-gradient-to-b from-[#173F35] to-[#0E2821] text-[#FFFFFF] shadow-[0_24px_56px_rgba(14,40,33,0.28)] lg:-translate-y-4'
                        : idx === 0
                          ? 'border-[#173F35]/20 bg-[#FFFFFF] text-[#0E2821]'
                          : 'border-[#173F35]/25 bg-[#EBF2EE] text-[#0E2821]',
                      isHovered && 'ring-1 ring-[#173F35]'
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className={cn(
                            'font-mono-tech text-[10px] font-medium tracking-[0.22em] uppercase',
                            pkg.featured ? 'text-[#C2D6CD]' : 'text-[#265E50]'
                          )}
                        >
                          {pkg.code} · PROPOSED
                        </span>
                        {pkg.featured && (
                          <span className="border border-[#FFFFFF]/50 bg-[#FFFFFF]/10 px-2.5 py-0.5 font-mono-tech text-[9px] tracking-[0.18em] text-[#FFFFFF] uppercase">
                            Core Rental Tier
                          </span>
                        )}
                      </div>

                      <h3 className="mt-4 font-display text-3xl font-medium">{pkg.name}</h3>
                      <p
                        className={cn(
                          'mt-3 text-sm leading-relaxed',
                          pkg.featured ? 'text-[#EBF2EE]' : 'text-[#173F35]'
                        )}
                      >
                        {pkg.tagline}
                      </p>

                      <p
                        className={cn(
                          'mt-4 border-t border-b py-3 font-mono-tech text-[10px] tracking-wider uppercase',
                          pkg.featured
                            ? 'border-[#FFFFFF]/20 text-[#FFFFFF]'
                            : 'border-[#173F35]/20 text-[#0E2821]'
                        )}
                      >
                        Suited for: {pkg.targetOwner}
                      </p>

                      <p
                        className={cn(
                          'mt-5 font-mono-tech text-[10px] font-medium tracking-[0.2em] uppercase',
                          pkg.featured ? 'text-[#C2D6CD]' : 'text-[#265E50]'
                        )}
                      >
                        Possible Inclusions
                      </p>
                      <ul className="mt-3 space-y-2.5">
                        {pkg.inclusions.map((inc) => (
                          <li key={inc} className="flex items-start gap-2.5 text-sm">
                            <Check
                              className={cn(
                                'mt-0.5 h-4 w-4 shrink-0',
                                pkg.featured ? 'text-[#C2D6CD]' : 'text-[#173F35]'
                              )}
                            />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 pt-6">
                      <p
                        className={cn(
                          'mb-5 text-xs leading-relaxed',
                          pkg.featured ? 'text-[#C2D6CD]' : 'text-[#265E50]'
                        )}
                      >
                        {pkg.scopeNote}
                      </p>
                      <Link
                        to={`/contact?tab=property-management&package=${encodeURIComponent(pkg.name)}`}
                        onClick={() =>
                          trackEvent('package_select', { label: pkg.name, location: 'pm-packages' })
                        }
                        className={cn(
                          'inline-flex w-full items-center justify-between border px-5 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase transition-colors',
                          pkg.featured
                            ? 'border-[#FFFFFF] bg-[#FFFFFF] text-[#0E2821] hover:bg-[#173F35] hover:text-[#FFFFFF]'
                            : 'border-[#173F35] bg-[#173F35] text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#173F35]'
                        )}
                      >
                        <span>{pkg.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </KineticScrollBand>
      </section>

      {/* 6. Coverage Across Every Stage of Property Ownership */}
      <section id="ownership-coverage" className="border-t border-[#173F35]/15 bg-[#FFFFFF] py-16 sm:py-22">
        <KineticScrollBand className="mx-auto max-w-[96rem] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="05"
            title="COVERAGE ACROSS EVERY STAGE OF PROPERTY OWNERSHIP."
            description="Asymmetric architectural composition presenting covered asset classes across white and deep green surfaces."
            theme="botanical"
            align="split"
          />

          {/* Interactive Scope Emphasis Comparison Matrix */}
          <div className="mt-8 border border-[#173F35]/20 bg-[#FFFFFF] p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#173F35]/15 pb-3">
              <span className="font-mono-tech text-[0.6875rem] font-semibold tracking-[0.2em] text-[#173F35] uppercase">
                Asset Coordination Focus Visualization
              </span>
              <span className="font-mono-tech text-[0.6875rem] text-[#265E50] uppercase">
                Management Operations vs Advisory Shortlisting
              </span>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: 'Residential', mgmt: 85, consult: 70 },
                { label: 'Commercial', mgmt: 78, consult: 82 },
                { label: 'Industrial', mgmt: 68, consult: 75 },
                { label: 'Land & Plots', mgmt: 62, consult: 88 },
              ].map((stat) => (
                <button
                  key={stat.label}
                  type="button"
                  onClick={() =>
                    setFocusedPillar(stat.label === 'Land & Plots' ? 'Land' : stat.label)
                  }
                  className="border border-[#173F35]/15 bg-[#F4F8F6] p-4 text-left transition-colors hover:border-[#173F35]"
                >
                  <p className="font-display text-lg font-medium text-[#0E2821]">{stat.label}</p>
                  <div className="mt-2.5 space-y-1.5">
                    <div className="flex items-center justify-between font-mono-tech text-[0.625rem] text-[#173F35] uppercase">
                      <span>Management</span>
                      <span>Primary</span>
                    </div>
                    <div className="h-1.5 w-full bg-[#D8E7E0]">
                      <div className="h-full bg-[#173F35]" style={{ width: `${stat.mgmt}%` }} />
                    </div>
                    <div className="flex items-center justify-between pt-1 font-mono-tech text-[0.625rem] text-[#265E50] uppercase">
                      <span>Consultancy</span>
                      <span>Support</span>
                    </div>
                    <div className="h-1.5 w-full bg-[#D8E7E0]">
                      <div className="h-full bg-[#265E50]" style={{ width: `${stat.consult}%` }} />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {BENTO_PILLARS.map((group, idx) => {
              const active = focusedPillar === group.title;
              const img = ARCHITECTURAL_IMAGES[group.imageKey];
              const isDark = group.isDarkBase || active;

              return (
                <motion.div
                  key={group.title}
                  layout
                  whileHover={{ y: -4 }}
                  onMouseEnter={() => setFocusedPillar(group.title)}
                  onClick={() => setFocusedPillar(group.title)}
                  transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                  className={cn(
                    'flex cursor-pointer flex-col justify-between overflow-hidden border transition-all duration-300',
                    group.spanClass,
                    active
                      ? 'border-[#0E2821] bg-[#0E2821] text-[#FFFFFF] shadow-[0_24px_54px_rgba(14,40,33,0.22)]'
                      : group.baseSurface
                  )}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-12">
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#0E2821] sm:col-span-5 sm:aspect-auto sm:min-h-[240px]">
                      <img
                        src={img.src}
                        alt={img.alt}
                        loading="lazy"
                        className={cn(
                          'h-full w-full object-cover transition-transform duration-700',
                          active ? 'scale-105' : 'opacity-90'
                        )}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0E2821]/75 via-transparent to-transparent" />
                      <span className="absolute top-3 left-3 bg-[#FFFFFF] px-2.5 py-1 font-mono-tech text-[0.6875rem] font-semibold tracking-[0.18em] text-[#0E2821] uppercase">
                        0{idx + 1} · {group.title}
                      </span>
                    </div>

                    <div className="flex flex-col justify-between p-6 sm:col-span-7 sm:p-7">
                      <div>
                        <h3 className="font-display text-3xl font-medium">{group.title}</h3>
                        <ul
                          className={cn(
                            'mt-4 flex flex-wrap gap-2 border-t pt-4 text-xs',
                            isDark ? 'border-[#FFFFFF]/20' : 'border-[#173F35]/15'
                          )}
                        >
                          {group.items.map((item) => (
                            <li
                              key={item}
                              className={cn(
                                'border px-2.5 py-1',
                                isDark
                                  ? 'border-[#FFFFFF]/25 bg-[#173F35]/70 text-[#FFFFFF]'
                                  : 'border-[#173F35]/20 bg-[#F4F8F6] text-[#0E2821]'
                              )}
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div
                        className={cn(
                          'mt-6 border-t pt-4',
                          isDark ? 'border-[#FFFFFF]/20' : 'border-[#173F35]/15'
                        )}
                      >
                        <p
                          className={cn(
                            'text-xs leading-relaxed',
                            isDark ? 'text-[#EBF2EE]' : 'text-[#173F35]'
                          )}
                        >
                          {group.note}
                        </p>
                        <Link
                          to={`/contact?category=${encodeURIComponent(group.title)}`}
                          className={cn(
                            'mt-4 inline-flex items-center gap-2 font-mono-tech text-[0.6875rem] font-semibold tracking-[0.18em] uppercase',
                            isDark
                              ? 'text-[#FFFFFF] hover:text-[#C2D6CD]'
                              : 'text-[#173F35] hover:text-[#0E2821]'
                          )}
                        >
                          <span>Enquire {group.title}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-10 flex flex-wrap justify-between gap-4">
            <ActionButton
              label="Manage Your Property"
              externalMainSite
              variant="forest"
              trackingLocation="pm-coverage-footer"
            />
            <ActionButton
              label="Explore Hyderabad Locations"
              to="/locations"
              variant="outline-sage"
              trackingLocation="pm-footer"
            />
          </div>
        </KineticScrollBand>
      </section>
    </div>
  );
};
