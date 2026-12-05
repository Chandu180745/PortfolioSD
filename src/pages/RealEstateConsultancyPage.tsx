import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import {
  ArrowDownRight,
  ArrowRight,
  Check,
  Compass,
  Info,
  Pause,
  Play,
} from 'lucide-react';
import { SectionHeader } from '@/components/sections/SectionHeader';
import { ActionButton } from '@/components/animations/ActionButton';
import { KineticScrollBand } from '@/components/animations/KineticScrollBand';
import { ConsultancyComparisonPreview } from '@/components/services/ConsultancyComparisonPreview';
import {
  CONSULTANCY_ASSET_PRACTICES,
  CONSULTANCY_CORE_DIVISIONS,
  CONSULTANCY_EXECUTION_PILLARS,
  CONSULTANCY_HERO,
  CONSULTANCY_PROCESS_STEPS,
  INVESTMENT_GUIDANCE,
} from '@/data/realEstateConsultancy';
import { ARCHITECTURAL_IMAGES } from '@/assets/images';
import { cn } from '@/lib/utils';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import type { ArchitecturalImageKey } from '@/types';

const HERO_PORTALS: {
  code: string;
  title: string;
  subtitle: string;
  href: string;
  imageKey: ArchitecturalImageKey;
}[] = [
  {
    code: '01',
    title: 'Buying Advisory',
    subtitle: 'Requirement-led search, shortlisting & evaluation',
    href: '#advisory-stage',
    imageKey: 'residentialApartments',
  },
  {
    code: '02',
    title: 'Selling Coordination',
    subtitle: 'Structured presentation, walkthroughs & follow-up',
    href: '#advisory-stage',
    imageKey: 'interiorLiving',
  },
  {
    code: '03',
    title: 'Sector Practice',
    subtitle: 'Residential, commercial, industrial & land scope',
    href: '#sector-practice',
    imageKey: 'commercialTower',
  },
  {
    code: '04',
    title: 'Investment Guidance',
    subtitle: 'Multi-factor qualitative comparison & clarity',
    href: '#investment',
    imageKey: 'landPlots',
  },
];

const DIVISION_IMAGES: Record<string, ArchitecturalImageKey> = {
  buying: 'residentialApartments',
  selling: 'interiorLiving',
  'rental-owners': 'heroVilla',
  'rental-tenants': 'commercialTower',
};

// 5-axis qualitative radar weights (0.35 -> 0.95) for each investment factor
const RADAR_WEIGHTS: [number, number, number, number, number][] = [
  [0.88, 0.72, 0.78, 0.75, 0.92],
  [0.72, 0.68, 0.74, 0.82, 0.88],
  [0.95, 0.92, 0.85, 0.7, 0.78],
  [0.8, 0.78, 0.9, 0.76, 0.84],
  [0.84, 0.75, 0.82, 0.84, 0.8],
  [0.82, 0.84, 0.96, 0.72, 0.76],
  [0.68, 0.66, 0.78, 0.9, 0.86],
  [0.92, 0.86, 0.8, 0.78, 0.74],
  [0.7, 0.65, 0.68, 0.96, 0.8],
  [0.85, 0.74, 0.8, 0.82, 0.96],
];

const RADAR_AXES = [
  { label: 'LOCATION FIT', angle: -90, anchor: 'middle' as const, lx: 130, ly: 14 },
  { label: 'ACCESS', angle: -18, anchor: 'start' as const, lx: 214, ly: 76 },
  { label: 'TENANTABILITY', angle: 54, anchor: 'start' as const, lx: 186, ly: 158 },
  { label: 'DOCUMENTS', angle: 126, anchor: 'end' as const, lx: 74, ly: 158 },
  { label: 'HORIZON', angle: 198, anchor: 'end' as const, lx: 46, ly: 76 },
];

function buildRadarPath(weights: [number, number, number, number, number]): string {
  const cx = 130;
  const cy = 88;
  const maxR = 60;
  const pts = RADAR_AXES.map((axis, i) => {
    const rad = (axis.angle * Math.PI) / 180;
    const r = maxR * weights[i];
    return `${(cx + r * Math.cos(rad)).toFixed(1)},${(cy + r * Math.sin(rad)).toFixed(1)}`;
  });
  return `M ${pts[0]} L ${pts[1]} L ${pts[2]} L ${pts[3]} L ${pts[4]} Z`;
}

export const RealEstateConsultancyPage: React.FC = () => {
  useDocumentMeta({
    title: 'Real Estate Consultancy in Hyderabad | Buying, Selling & Leasing — SD Consulting',
    description:
      'Property buying consultancy, selling assistance, rental consultancy, investment guidance, and NRI transaction coordination across residential, commercial, industrial, and land requirements in Hyderabad.',
    canonicalPath: '/real-estate-consultancy',
  });

  const [hoveredPortalIdx, setHoveredPortalIdx] = useState(0);
  const [activeDivisionIdx, setActiveDivisionIdx] = useState(0);
  const [activeSectorId, setActiveSectorId] = useState<string>(
    CONSULTANCY_ASSET_PRACTICES[0].id
  );
  const [activeInvestmentIdx, setActiveInvestmentIdx] = useState(0);
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const [activeProcessIdx, setActiveProcessIdx] = useState(0);
  const [autoPlayProcess, setAutoPlayProcess] = useState(true);

  // Pointer-reactive GPU spotlight in hero
  const pointerX = useMotionValue(60);
  const pointerY = useMotionValue(35);
  const smoothX = useSpring(pointerX, { stiffness: 110, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 110, damping: 24 });
  const heroSpotlight = useMotionTemplate`radial-gradient(700px circle at ${smoothX}% ${smoothY}%, rgba(167, 123, 79, 0.16), transparent 65%)`;

  useEffect(() => {
    if (!autoPlayProcess) return;
    const timer = setInterval(() => {
      setActiveProcessIdx((prev) => (prev + 1) % CONSULTANCY_PROCESS_STEPS.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [autoPlayProcess]);

  const handleHeroPointer = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      pointerX.set(((e.clientX - rect.left) / rect.width) * 100);
      pointerY.set(((e.clientY - rect.top) / rect.height) * 100);
    }
  };

  const activePortal = HERO_PORTALS[hoveredPortalIdx];
  const portalImage = ARCHITECTURAL_IMAGES[activePortal.imageKey];
  const activeDivision = CONSULTANCY_CORE_DIVISIONS[activeDivisionIdx];
  const divisionImage =
    ARCHITECTURAL_IMAGES[DIVISION_IMAGES[activeDivision.id] ?? 'residentialApartments'];
  const activeInvestmentFactor = INVESTMENT_GUIDANCE.services[activeInvestmentIdx];
  const activeRadarPath = buildRadarPath(RADAR_WEIGHTS[activeInvestmentIdx % RADAR_WEIGHTS.length]);
  const activePillar = CONSULTANCY_EXECUTION_PILLARS[activePillarIdx];
  const activeStep = CONSULTANCY_PROCESS_STEPS[activeProcessIdx];

  return (
    <div className="bg-[#FFFFFF] text-[#0E2821]">
      {/* =========================================================
          0. KINETIC ARCHITECTURAL COMPASS HERO (Dark Obsidian-Evergreen)
         ========================================================= */}
      <section
        onMouseMove={handleHeroPointer}
        className="relative overflow-hidden border-b border-[#A77B4F]/30 bg-[#081612] pt-28 pb-16 text-[#FFFFFF] sm:pt-36 sm:pb-22"
      >
        <motion.div
          aria-hidden="true"
          style={{ background: heroSpotlight }}
          className="pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(244, 240, 230, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(244, 240, 230, 0.04) 1px, transparent 1px)',
            backgroundSize: '88px 88px',
          }}
        />

        {/* Self-Drawing Elevation Lines */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-16 h-[24rem] w-full opacity-25"
          viewBox="0 0 1440 380"
          fill="none"
          preserveAspectRatio="none"
        >
          <motion.path
            d="M 0 300 L 320 300 L 400 210 L 940 210 L 1030 110 L 1440 110"
            stroke="#A77B4F"
            strokeWidth="1"
            strokeDasharray="1700"
            initial={{ strokeDashoffset: 1700, opacity: 0 }}
            animate={{ strokeDashoffset: 0, opacity: 1 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d="M 0 350 L 580 350 L 650 265 L 1180 265 L 1250 185 L 1440 185"
            stroke="#C2D6CD"
            strokeWidth="0.75"
            strokeDasharray="1700"
            initial={{ strokeDashoffset: 1700, opacity: 0 }}
            animate={{ strokeDashoffset: 0, opacity: 0.65 }}
            transition={{ duration: 1.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>

        <div className="relative mx-auto max-w-[96rem] px-4 sm:px-6 lg:px-8">
          {/* Clean Breadcrumb Bar */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-2 border-b border-[#FFFFFF]/15 pb-3 font-mono-tech text-[0.6875rem] tracking-[0.18em] text-[#C2D6CD] uppercase">
            <div className="flex items-center gap-2">
              <Link to="/" className="transition-colors hover:text-[#FFFFFF]">
                Home
              </Link>
              <span>/</span>
              <span className="font-semibold text-[#FFFFFF]">Real Estate Consultancy</span>
            </div>
            <span>HYDERABAD · TELANGANA</span>
          </div>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left 7 Columns: Kinetic Typography & CTAs */}
            <div className="lg:col-span-7">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="text-page-hero-fluid font-display font-medium tracking-tight text-[#FFFFFF]"
              >
                BETTER PROPERTY DECISIONS BEGIN WITH{' '}
                <span className="relative inline-block text-[#D9B68C]">
                  BETTER GUIDANCE.
                  <motion.span
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformOrigin: 'left center' }}
                    className="absolute right-0 -bottom-1 left-0 h-[2px] bg-gradient-to-r from-[#A77B4F] via-[#E8CFA9] to-transparent"
                  />
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 max-w-2xl text-base leading-relaxed text-[#D8E7E0] sm:text-lg"
              >
                {CONSULTANCY_HERO.introduction}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="mt-8 flex flex-wrap gap-3.5"
              >
                <ActionButton
                  label={CONSULTANCY_HERO.ctaLabel}
                  to="/contact?tab=consultancy"
                  variant="primary"
                  trackingLocation="hero-consultancy"
                />
                <ActionButton
                  label="Explore Property Management"
                  to="/property-management"
                  variant="white"
                  trackingLocation="hero-consultancy"
                />
              </motion.div>
            </div>

            {/* Right 5 Columns: Interactive Architectural Portal Deck */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="relative lg:col-span-5"
            >
              {/* Slowly Rotating Geometric Compass Reticle */}
              <motion.svg
                animate={{ rotate: 360 }}
                transition={{ duration: 55, repeat: Infinity, ease: 'linear' }}
                viewBox="0 0 120 120"
                className="pointer-events-none absolute -top-8 -right-8 z-0 h-28 w-28 opacity-25"
                aria-hidden="true"
              >
                <circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke="#A77B4F"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <circle cx="60" cy="60" r="38" fill="none" stroke="#C2D6CD" strokeWidth="0.75" />
                <line x1="60" y1="2" x2="60" y2="18" stroke="#A77B4F" strokeWidth="1" />
                <line x1="60" y1="102" x2="60" y2="118" stroke="#A77B4F" strokeWidth="1" />
                <line x1="2" y1="60" x2="18" y2="60" stroke="#A77B4F" strokeWidth="1" />
                <line x1="102" y1="60" x2="118" y2="60" stroke="#A77B4F" strokeWidth="1" />
              </motion.svg>

              <div className="relative z-10 overflow-hidden border border-[#A77B4F]/40 bg-[#0C211B]">
                {/* Morphing Architectural Preview Plate */}
                <div className="relative aspect-[16/9] overflow-hidden bg-[#071410]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={portalImage.src}
                      src={portalImage.src}
                      alt={portalImage.alt}
                      initial={{ opacity: 0.35, scale: 1.07 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.3 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full w-full object-cover opacity-85"
                    />
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C211B] via-[#0C211B]/35 to-transparent" />
                  <div className="absolute right-5 bottom-4 left-5 flex items-end justify-between gap-3">
                    <div>
                      <span className="font-mono-tech text-[0.6875rem] tracking-[0.18em] text-[#D9B68C] uppercase">
                        Focus {activePortal.code}
                      </span>
                      <p className="mt-0.5 font-display text-2xl text-[#FFFFFF]">
                        {activePortal.title}
                      </p>
                    </div>
                    <Compass className="h-5 w-5 text-[#D9B68C]" />
                  </div>
                </div>

                {/* Interactive 4-Portal Selector */}
                <div className="divide-y divide-[#FFFFFF]/12 border-t border-[#FFFFFF]/15">
                  {HERO_PORTALS.map((portal, idx) => {
                    const active = idx === hoveredPortalIdx;
                    return (
                      <a
                        key={portal.code}
                        href={portal.href}
                        onMouseEnter={() => setHoveredPortalIdx(idx)}
                        onFocus={() => setHoveredPortalIdx(idx)}
                        className={cn(
                          'group relative flex items-center justify-between gap-4 overflow-hidden px-5 py-3.5 transition-colors duration-200',
                          active ? 'text-[#0E2821]' : 'text-[#FFFFFF] hover:bg-[#123128]'
                        )}
                      >
                        {active && (
                          <motion.span
                            layoutId="consultancy-hero-portal"
                            transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                            className="absolute inset-0 bg-[#FFFFFF]"
                          />
                        )}
                        <div className="relative z-10 flex items-baseline gap-3.5">
                          <span
                            className={cn(
                              'font-mono-tech text-[0.6875rem] font-semibold',
                              active ? 'text-[#A77B4F]' : 'text-[#D9B68C]'
                            )}
                          >
                            {portal.code}
                          </span>
                          <div>
                            <p className="font-display text-xl font-medium">{portal.title}</p>
                            <p
                              className={cn(
                                'text-xs',
                                active ? 'text-[#173F35]' : 'text-[#C2D6CD]'
                              )}
                            >
                              {portal.subtitle}
                            </p>
                          </div>
                        </div>
                        <ArrowDownRight
                          className={cn(
                            'relative z-10 h-4 w-4 shrink-0 transition-transform duration-200',
                            active
                              ? 'translate-x-0.5 translate-y-0.5 text-[#0E2821]'
                              : 'text-[#D9B68C]'
                          )}
                        />
                      </a>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================
          1. INTERACTIVE ADVISORY STAGE THEATRE (Warm Ivory)
         ========================================================= */}
      <section
        id="advisory-stage"
        className="border-b border-[#173F35]/15 bg-[#F4F0E6] py-16 sm:py-24"
      >
        <KineticScrollBand className="relative mx-auto max-w-[96rem] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="01"
            title="BUYING, SELLING & RENTAL CONSULTANCY."
            description="Select an advisory division to inspect how SD Consulting coordinates requirement definition, comparison, walkthroughs, and follow-up."
            theme="light"
            align="split"
          />

          <div className="mt-10 overflow-hidden border border-[#173F35]/20 bg-[#FFFFFF] shadow-[0_24px_60px_rgba(14,40,33,0.08)]">
            {/* 4-Division Horizontal Selector Rail */}
            <div className="grid grid-cols-1 border-b border-[#173F35]/15 sm:grid-cols-2 lg:grid-cols-4">
              {CONSULTANCY_CORE_DIVISIONS.map((div, idx) => {
                const active = idx === activeDivisionIdx;
                return (
                  <button
                    key={div.id}
                    type="button"
                    onClick={() => setActiveDivisionIdx(idx)}
                    className={cn(
                      'relative border-b border-[#173F35]/15 px-5 py-4 text-left transition-colors lg:border-r lg:border-b-0 lg:last:border-r-0',
                      active
                        ? 'text-[#FFFFFF]'
                        : 'bg-[#FFFFFF] text-[#0E2821] hover:bg-[#173F35] hover:text-[#FFFFFF]'
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="consultancy-division-tab"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 bg-[#173F35]"
                      />
                    )}
                    <div className="relative z-10 flex items-center justify-between">
                      <span
                        className={cn(
                          'font-mono-tech text-[0.6875rem] font-semibold',
                          active ? 'text-[#E8CFA9]' : 'text-[#A77B4F]'
                        )}
                      >
                        DIVISION {div.number}
                      </span>
                    </div>
                    <p className="relative z-10 mt-1.5 font-display text-xl font-medium">
                      {div.title}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Animated Stage Split Body */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDivision.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12"
              >
                {/* Left Visual & Positioning Plate */}
                <div className="relative flex flex-col justify-between overflow-hidden bg-[#0E2821] p-7 text-[#FFFFFF] sm:p-9 lg:col-span-5">
                  <img
                    src={divisionImage.src}
                    alt={divisionImage.alt}
                    className="absolute inset-0 h-full w-full object-cover opacity-30"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1E18] via-[#0E2821]/85 to-[#0E2821]/75" />

                  <div className="relative z-10">
                    <span className="font-display text-6xl font-semibold text-[#D9B68C]/35">
                      {activeDivision.number}
                    </span>
                    <h3 className="mt-2 font-display text-3xl font-medium text-[#FFFFFF] sm:text-4xl">
                      {activeDivision.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-[#EBF2EE] sm:text-base">
                      {activeDivision.description}
                    </p>
                  </div>

                  <div className="relative z-10 mt-8 border-t border-[#FFFFFF]/15 pt-5">
                    {activeDivision.note && (
                      <p className="mb-5 border-l-2 border-[#A77B4F] pl-3 text-xs leading-relaxed text-[#D8E7E0]">
                        {activeDivision.note}
                      </p>
                    )}
                    <Link
                      to={`/contact?tab=consultancy&purpose=${encodeURIComponent(activeDivision.title)}`}
                      className="inline-flex items-center gap-2 border border-[#FFFFFF] bg-[#FFFFFF] px-5 py-3 text-xs font-semibold tracking-[0.18em] text-[#0E2821] uppercase transition-colors hover:bg-[#173F35] hover:text-[#FFFFFF]"
                    >
                      <span>Enquire for {activeDivision.title}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                {/* Right Staggered Deliverables Checklist */}
                <div className="bg-[#FFFFFF] p-7 sm:p-10 lg:col-span-7">
                  <div className="flex items-center justify-between border-b border-[#173F35]/15 pb-3">
                    <span className="font-mono-tech text-[0.6875rem] font-semibold tracking-[0.2em] text-[#173F35] uppercase">
                      Scope &amp; Deliverables ({activeDivision.services.length})
                    </span>
                    <span className="font-mono-tech text-[0.6875rem] text-[#265E50] uppercase">
                      Structured Execution
                    </span>
                  </div>

                  <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {activeDivision.services.map((srv, idx) => (
                      <motion.li
                        key={srv}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: Math.min(idx * 0.03, 0.28),
                          duration: 0.28,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="flex items-start gap-3 border border-[#173F35]/12 bg-[#F4F8F6] px-4 py-3 text-sm text-[#0E2821]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#173F35]" />
                        <span>{srv}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </KineticScrollBand>
      </section>

      {/* =========================================================
          2. KINETIC EXPANDING ARCHITECTURAL SECTOR BLADES (Dark Forest)
         ========================================================= */}
      <section
        id="sector-practice"
        className="border-b border-[#A77B4F]/25 bg-[#0B1E18] py-16 text-[#FFFFFF] sm:py-24"
      >
        <KineticScrollBand className="relative mx-auto max-w-[96rem] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="02"
            title="RESIDENTIAL, COMMERCIAL, INDUSTRIAL & LAND CONSULTANCY."
            description="Hover or select any vertical architectural blade to expand its full blueprint, property classes covered, and consultancy deliverables."
            theme="dark"
            align="split"
          />

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 xl:flex xl:min-h-[34rem] xl:flex-row">
            {CONSULTANCY_ASSET_PRACTICES.map((practice, idx) => {
              const img = ARCHITECTURAL_IMAGES[practice.imageKey];
              const isExpanded = activeSectorId === practice.id;
              return (
                <motion.article
                  key={practice.id}
                  id={practice.id}
                  layout
                  onMouseEnter={() => setActiveSectorId(practice.id)}
                  onClick={() => setActiveSectorId(practice.id)}
                  transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                  className={cn(
                    'relative flex cursor-pointer flex-col justify-between overflow-hidden border transition-colors duration-300',
                    isExpanded
                      ? 'border-[#A77B4F] bg-[#123128] shadow-[0_24px_56px_rgba(4,12,9,0.55)] xl:flex-[2.35]'
                      : 'border-[#FFFFFF]/15 bg-[#0E251E] hover:border-[#A77B4F]/50 xl:flex-1'
                  )}
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#071410] xl:h-56 xl:aspect-auto">
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className={cn(
                        'h-full w-full object-cover transition-transform duration-700',
                        isExpanded ? 'scale-105 opacity-90' : 'opacity-60'
                      )}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1E18] via-[#0B1E18]/35 to-transparent" />
                    <span className="absolute top-3.5 left-4 bg-[#FFFFFF] px-2.5 py-0.5 font-mono-tech text-[0.6875rem] font-semibold tracking-[0.18em] text-[#0E2821] uppercase">
                      0{idx + 1}
                    </span>
                    <h3 className="absolute right-5 bottom-4 left-5 font-display text-2xl text-[#FFFFFF] sm:text-3xl">
                      {practice.title}
                    </h3>
                  </div>

                  <div className="flex flex-1 flex-col justify-between space-y-5 p-6">
                    <div>
                      <p className="font-mono-tech text-[0.6875rem] font-semibold tracking-[0.18em] text-[#D9B68C] uppercase">
                        Property Types Covered
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {practice.propertyTypes.map((type) => (
                          <span
                            key={type}
                            className={cn(
                              'border px-2.5 py-1 text-xs',
                              isExpanded
                                ? 'border-[#A77B4F]/50 bg-[#0B1E18]/75 text-[#FFFFFF]'
                                : 'border-[#FFFFFF]/15 bg-[#081612]/60 text-[#D8E7E0]'
                            )}
                          >
                            {type}
                          </span>
                        ))}
                      </div>
                    </div>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden border-t border-[#FFFFFF]/15 pt-4"
                        >
                          <p className="font-mono-tech text-[0.6875rem] tracking-[0.18em] text-[#C2D6CD] uppercase">
                            Consultancy Scope
                          </p>
                          <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {practice.services.map((srv) => (
                              <li key={srv} className="flex items-start gap-2 text-xs text-[#EBF2EE]">
                                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#A77B4F]" />
                                <span>{srv}</span>
                              </li>
                            ))}
                          </ul>

                          {practice.note && (
                            <div className="mt-4 flex items-start gap-2.5 border-l-2 border-[#A77B4F] bg-[#0B1E18]/80 p-3 text-xs text-[#EBF2EE]">
                              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#D9B68C]" />
                              <p>{practice.note}</p>
                            </div>
                          )}

                          <div className="mt-5">
                            <Link
                              to={`/contact?tab=consultancy&category=${encodeURIComponent(practice.title)}`}
                              className="inline-flex items-center gap-2 border border-[#FFFFFF] bg-[#FFFFFF] px-4 py-2.5 text-xs font-semibold tracking-[0.16em] text-[#0E2821] uppercase transition-colors hover:bg-[#173F35] hover:text-[#FFFFFF]"
                            >
                              <span>Enquire {practice.title.split(' ')[0]}</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </KineticScrollBand>
      </section>

      {/* =========================================================
          3. LIVE MORPHING 5-AXIS INVESTMENT COMPASS (Crisp White)
         ========================================================= */}
      <section id="investment" className="border-b border-[#173F35]/15 bg-[#FFFFFF] py-16 sm:py-24">
        <KineticScrollBand className="mx-auto max-w-[96rem] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Sticky Live Morphing Radar Stage */}
            <div className="lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
              <SectionHeader index="03" title={INVESTMENT_GUIDANCE.headline} theme="botanical" />

              <div className="mt-6 border-l-2 border-[#173F35] bg-[#F4F8F6] p-5 text-sm leading-relaxed text-[#173F35]">
                <p className="font-mono-tech text-[0.6875rem] font-semibold tracking-[0.18em] text-[#0E2821] uppercase">
                  Important Advisory Boundary
                </p>
                <p className="mt-2">{INVESTMENT_GUIDANCE.disclaimer}</p>
              </div>

              <div className="mt-6 border border-[#0E2821] bg-[#0D231C] p-6 text-[#FFFFFF] shadow-[0_22px_54px_rgba(14,40,33,0.16)]">
                <div className="flex items-center justify-between border-b border-[#FFFFFF]/15 pb-3">
                  <span className="font-mono-tech text-[0.6875rem] tracking-[0.18em] text-[#D9B68C] uppercase">
                    Qualitative Focus Compass
                  </span>
                  <span className="font-mono-tech text-[0.6875rem] text-[#C2D6CD] uppercase">
                    Dimension {String(activeInvestmentIdx + 1).padStart(2, '0')} / 10
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeInvestmentFactor}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24 }}
                    className="mt-4"
                  >
                    <p className="font-display text-2xl text-[#FFFFFF] sm:text-3xl">
                      {activeInvestmentFactor}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#D8E7E0]">
                      Evaluated strictly as property-related consultancy alongside your budget,
                      holding horizon, and locality objectives—never as guaranteed return
                      projections.
                    </p>
                  </motion.div>
                </AnimatePresence>

                {/* Live Morphing 5-Axis SVG Polygon */}
                <div className="mt-5 border-t border-[#FFFFFF]/15 pt-4">
                  <svg viewBox="0 0 260 170" className="h-44 w-full" aria-hidden="true">
                    {/* Concentric Pentagons */}
                    {[0.95, 0.65, 0.35].map((scale) => (
                      <path
                        key={scale}
                        d={buildRadarPath([scale, scale, scale, scale, scale])}
                        fill="none"
                        stroke="rgba(255,255,255,0.14)"
                        strokeWidth="1"
                      />
                    ))}

                    {/* Axis Spokes */}
                    {RADAR_AXES.map((axis) => {
                      const rad = (axis.angle * Math.PI) / 180;
                      return (
                        <line
                          key={axis.label}
                          x1="130"
                          y1="88"
                          x2={(130 + 60 * Math.cos(rad)).toFixed(1)}
                          y2={(88 + 60 * Math.sin(rad)).toFixed(1)}
                          stroke="rgba(167,123,79,0.28)"
                          strokeWidth="1"
                        />
                      );
                    })}

                    {/* Morphing Data Polygon */}
                    <motion.path
                      animate={{ d: activeRadarPath }}
                      transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                      fill="rgba(167, 123, 79, 0.28)"
                      stroke="#E8CFA9"
                      strokeWidth="1.75"
                    />

                    {/* Axis Labels */}
                    {RADAR_AXES.map((axis) => (
                      <text
                        key={axis.label}
                        x={axis.lx}
                        y={axis.ly}
                        textAnchor={axis.anchor}
                        fill="#C2D6CD"
                        fontSize="7.5"
                        fontFamily="monospace"
                      >
                        {axis.label}
                      </text>
                    ))}
                  </svg>
                </div>
              </div>
            </div>

            {/* Right 7 Columns: 10 Interactive Dimension Cards */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {INVESTMENT_GUIDANCE.services.map((item, idx) => {
                  const active = activeInvestmentIdx === idx;
                  return (
                    <motion.button
                      key={item}
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.985 }}
                      onClick={() => setActiveInvestmentIdx(idx)}
                      className={cn(
                        'relative flex items-center justify-between gap-3 overflow-hidden border px-5 py-4.5 text-left transition-colors',
                        active
                          ? 'border-[#173F35] text-[#FFFFFF]'
                          : 'border-[#173F35]/20 bg-[#F4F8F6] text-[#0E2821] hover:border-[#173F35]'
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="investment-factor-active"
                          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                          className="absolute inset-0 bg-[#173F35]"
                        />
                      )}
                      <div className="relative z-10 flex items-center gap-3.5">
                        <span
                          className={cn(
                            'font-mono-tech text-xs font-semibold',
                            active ? 'text-[#E8CFA9]' : 'text-[#A77B4F]'
                          )}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="text-sm font-medium sm:text-base">{item}</span>
                      </div>
                      <ArrowRight
                        className={cn(
                          'relative z-10 h-4 w-4 shrink-0 transition-transform',
                          active ? 'translate-x-0.5 text-[#E8CFA9]' : 'text-[#173F35]/40'
                        )}
                      />
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>
        </KineticScrollBand>
      </section>

      {/* =========================================================
          4. INTERACTIVE EXECUTION PILLARS & SHORTLIST COMPARATOR (Mist)
         ========================================================= */}
      <section className="border-b border-[#173F35]/15 bg-[#EBF2EE] py-16 sm:py-24">
        <KineticScrollBand className="mx-auto max-w-[96rem] space-y-12 px-4 sm:px-6 lg:px-8">
          <div>
            <SectionHeader
              index="04"
              title="SHORTLISTING, SITE VISITS, DOCUMENTATION & NRI SUPPORT."
              theme="botanical"
              align="split"
            />

            {/* Interactive 5-Pillar Tab Deck */}
            <div className="mt-8 border border-[#173F35]/20 bg-[#FFFFFF] shadow-[0_18px_46px_rgba(14,40,33,0.07)]">
              <div className="grid grid-cols-1 border-b border-[#173F35]/15 sm:grid-cols-2 lg:grid-cols-5">
                {CONSULTANCY_EXECUTION_PILLARS.map((pillar, idx) => {
                  const active = idx === activePillarIdx;
                  return (
                    <button
                      key={pillar.id}
                      id={pillar.id}
                      type="button"
                      onClick={() => setActivePillarIdx(idx)}
                      className={cn(
                        'relative border-b border-[#173F35]/15 px-4 py-4 text-left transition-colors lg:border-r lg:border-b-0 lg:last:border-r-0',
                        active
                          ? 'text-[#FFFFFF]'
                          : 'bg-[#FFFFFF] text-[#0E2821] hover:bg-[#173F35] hover:text-[#FFFFFF]'
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="execution-pillar-tab"
                          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                          className="absolute inset-0 bg-[#173F35]"
                        />
                      )}
                      <span
                        className={cn(
                          'relative z-10 block font-mono-tech text-[0.6875rem] font-semibold',
                          active ? 'text-[#E8CFA9]' : 'text-[#A77B4F]'
                        )}
                      >
                        {pillar.number}
                      </span>
                      <span className="relative z-10 mt-1 block font-display text-lg font-medium leading-snug">
                        {pillar.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activePillar.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                  className="grid grid-cols-1 gap-6 p-7 sm:p-9 lg:grid-cols-12"
                >
                  <div className="flex flex-col justify-between lg:col-span-5">
                    <div>
                      <span className="font-display text-5xl font-semibold text-[#A77B4F]">
                        {activePillar.number}
                      </span>
                      <h3 className="mt-2 font-display text-3xl font-medium text-[#0E2821]">
                        {activePillar.title}
                      </h3>
                      {activePillar.note && (
                        <p className="mt-4 border-l-2 border-[#173F35] bg-[#F4F8F6] p-3.5 text-xs leading-relaxed text-[#173F35]">
                          {activePillar.note}
                        </p>
                      )}
                    </div>

                    <div className="mt-6">
                      <Link
                        to={`/contact?tab=consultancy&purpose=${encodeURIComponent(activePillar.title)}`}
                        className="inline-flex items-center gap-2 border border-[#173F35] bg-[#173F35] px-5 py-3 text-xs font-semibold tracking-[0.18em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#FFFFFF] hover:text-[#173F35]"
                      >
                        <span>Enquire {activePillar.title.split(' ')[0]} Support</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>

                  <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
                    {activePillar.services.map((srv, idx) => (
                      <motion.li
                        key={srv}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: Math.min(idx * 0.025, 0.22), duration: 0.24 }}
                        className="flex items-start gap-2.5 border border-[#173F35]/15 bg-[#F4F8F6] px-4 py-3 text-xs text-[#0E2821] sm:text-sm"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#173F35]" />
                        <span>{srv}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <ConsultancyComparisonPreview />
        </KineticScrollBand>
      </section>

      {/* =========================================================
          5. KINETIC 6-STAGE METHODICAL PROCESS RIBBON (Dark Obsidian)
         ========================================================= */}
      <section className="bg-[#081612] py-16 text-[#FFFFFF] sm:py-24">
        <KineticScrollBand className="mx-auto max-w-[96rem] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-[#FFFFFF]/15 pb-8 lg:flex-row lg:items-end">
            <SectionHeader
              index="05"
              title="SIX METHODICAL STAGES FROM REQUIREMENT TO COORDINATION."
              theme="dark"
            />
            <button
              type="button"
              onClick={() => setAutoPlayProcess((p) => !p)}
              className="inline-flex shrink-0 items-center gap-2 border border-[#173F35] bg-[#173F35] px-4 py-2 font-mono-tech text-[0.6875rem] font-semibold tracking-[0.16em] text-[#FFFFFF] uppercase transition-colors hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#173F35]"
            >
              {autoPlayProcess ? (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  <span>Pause Auto-Cycle</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" />
                  <span>Play Auto-Cycle</span>
                </>
              )}
            </button>
          </div>

          {/* 6-Stage Horizontal Interactive Stepper */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {CONSULTANCY_PROCESS_STEPS.map((item, idx) => {
              const active = idx === activeProcessIdx;
              const passed = idx <= activeProcessIdx;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => {
                    setActiveProcessIdx(idx);
                    setAutoPlayProcess(false);
                  }}
                  className={cn(
                    'relative flex flex-col justify-between overflow-hidden border p-4 text-left transition-colors',
                    active
                      ? 'border-[#A77B4F] text-[#0E2821]'
                      : passed
                        ? 'border-[#A77B4F]/40 bg-[#123128] text-[#FFFFFF]'
                        : 'border-[#FFFFFF]/15 bg-[#0C201A] text-[#C2D6CD] hover:border-[#A77B4F]/50'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="process-stage-active-dark"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 bg-[#FFFFFF]"
                    />
                  )}
                  <span
                    className={cn(
                      'relative z-10 font-display text-3xl font-semibold',
                      active ? 'text-[#A77B4F]' : 'text-[#D9B68C]'
                    )}
                  >
                    {item.step}
                  </span>
                  <span className="relative z-10 mt-3 font-mono-tech text-[0.6875rem] font-semibold tracking-[0.16em] uppercase">
                    {item.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Live Progress Rail */}
          <div className="mt-5 h-1 w-full overflow-hidden bg-[#FFFFFF]/12">
            <motion.div
              className="h-full bg-[#A77B4F]"
              animate={{
                width: `${((activeProcessIdx + 1) / CONSULTANCY_PROCESS_STEPS.length) * 100}%`,
              }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          {/* Spotlight Stage Description + Next Button */}
          <div className="mt-6 flex flex-col items-start justify-between gap-6 border border-[#FFFFFF]/15 bg-[#0C211B] p-6 sm:flex-row sm:items-center sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.step}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.25 }}
              >
                <p className="font-mono-tech text-[0.6875rem] tracking-[0.2em] text-[#D9B68C] uppercase">
                  Stage {activeStep.step} / 06
                </p>
                <h3 className="mt-1 font-display text-3xl text-[#FFFFFF]">
                  {activeStep.step} — {activeStep.title}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#D8E7E0] sm:text-base">
                  {activeStep.description}
                </p>
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={() => {
                setActiveProcessIdx((prev) => (prev + 1) % CONSULTANCY_PROCESS_STEPS.length);
                setAutoPlayProcess(false);
              }}
              className="inline-flex shrink-0 items-center gap-2 border border-[#FFFFFF] bg-[#FFFFFF] px-5 py-3 font-mono-tech text-xs font-semibold tracking-[0.16em] text-[#0E2821] uppercase transition-colors hover:bg-[#173F35] hover:text-[#FFFFFF]"
            >
              <span>Next Stage</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Bottom Launchpad CTAs */}
          <div className="mt-10 flex flex-wrap gap-4">
            <ActionButton
              label="DISCUSS YOUR PROPERTY REQUIREMENTS"
              to="/contact?tab=consultancy"
              variant="primary"
              trackingLocation="consultancy-footer"
            />
            <ActionButton
              label="Manage Your Property"
              externalMainSite
              variant="white"
              trackingLocation="consultancy-footer"
            />
          </div>
        </KineticScrollBand>
      </section>
    </div>
  );
};
