import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { ArrowRight, Building2, Compass, Layers, MapPin, ShieldCheck } from 'lucide-react';
import { SectionHeader } from '@/components/sections/SectionHeader';
import { ActionButton } from '@/components/animations/ActionButton';
import { KineticScrollBand } from '@/components/animations/KineticScrollBand';
import { StaggerGrid } from '@/components/animations/StaggerGrid';
import {
  HyderabadMapVisual,
  type CorridorFilter,
} from '@/components/locations/HyderabadMapVisual';
import { HYDERABAD_LOCATIONS_DATA } from '@/data/locations';
import { ARCHITECTURAL_IMAGES } from '@/assets/images';
import { cn } from '@/lib/utils';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

const CORRIDOR_PROFILES: Record<
  Exclude<CorridorFilter, 'All Corridors'>,
  {
    code: string;
    thesis: string;
    primaryAssets: string;
    nriSuitability: string;
    keyFocus: readonly string[];
    mix: { label: string; level: number }[];
  }
> = {
  'West Corridor': {
    code: 'ZONE 01 · WEST',
    thesis:
      'Hyderabad’s high-velocity IT, Financial District, and luxury gated community spine extending along the ORR from Madhapur to Kokapet and Narsingi.',
    primaryAssets: 'Gated High-Rises · Villa Enclaves · Grade-A Commercial',
    nriSuitability: 'Primary NRI Portfolio Concentration',
    keyFocus: [
      'Corporate & executive tenant placement',
      'Preventive MEP & wet-area inspection cycles',
      'Pre-handover snag coordination in new towers',
    ],
    mix: [
      { label: 'Residential Villas & Gated', level: 92 },
      { label: 'Corporate Office / Retail', level: 84 },
      { label: 'Plotted Layouts', level: 48 },
    ],
  },
  'Central Core': {
    code: 'ZONE 02 · CENTRAL',
    thesis:
      'Established sovereign neighbourhoods across Jubilee Hills, Banjara Hills, Begumpet, and Ameerpet mixing independent homes, legacy flats, and retail frontage.',
    primaryAssets: 'Independent Houses · Boutique Commercial · Legacy Suites',
    nriSuitability: 'High Family Estate Stewardship Demand',
    keyFocus: [
      'Independent bungalow upkeep & staff supervision',
      'Commercial frontage lease milestone tracking',
      'Older-structure waterproofing & civil audits',
    ],
    mix: [
      { label: 'Residential Houses & Flats', level: 85 },
      { label: 'Retail & Boutique Offices', level: 88 },
      { label: 'Legacy Asset Renovation', level: 74 },
    ],
  },
  'North Corridor': {
    code: 'ZONE 03 · NORTH',
    thesis:
      'Low-density villa townships, family residential layouts, and regional warehousing access stretching along Kompally and Suchitra.',
    primaryAssets: 'Villa Gated Layouts · Plotted Lands · North Logistics',
    nriSuitability: 'Strong Vacant Plot & Villa Oversight',
    keyFocus: [
      'Periodic gated villa & lawn upkeep coordination',
      'Boundary & open plot verification walkthroughs',
      'Family long-lease tenant continuity',
    ],
    mix: [
      { label: 'Villa & Residential', level: 80 },
      { label: 'Warehousing & Light Industrial', level: 65 },
      { label: 'Open Plots', level: 72 },
    ],
  },
  'East Corridor': {
    code: 'ZONE 04 · EAST',
    thesis:
      'Growing residential belts, independent family homes, metro-connected commercial corridors, and industrial pockets across Uppal, Nagole, and LB Nagar.',
    primaryAssets: 'Independent Houses · Industrial Sheds · Metro-Axis Retail',
    nriSuitability: 'Practical Multi-Unit & Rental Monitoring',
    keyFocus: [
      'Structured rent ledger & utility bill reconciliation',
      'Small industrial / commercial premises checks',
      'Transparent itemized repair estimation',
    ],
    mix: [
      { label: 'Residential Apartments & Homes', level: 82 },
      { label: 'Industrial & Logistics', level: 68 },
      { label: 'Retail Frontage', level: 70 },
    ],
  },
  'South Corridor': {
    code: 'ZONE 05 · SOUTH',
    thesis:
      'Airport-linked logistics parks, warehouses, plotted investments, and developing gated enclaves spanning Attapur, Rajendranagar, and Shamshabad.',
    primaryAssets: 'Airport-Zone Warehousing · Plotted Parcels · Villas',
    nriSuitability: 'Critical Land Watch & Industrial Premises Checks',
    keyFocus: [
      'Scheduled land perimeter & signage photography logs',
      'Warehouse facility inspection & exit reinstatement',
      'Plot shortlisting & document coordination support',
    ],
    mix: [
      { label: 'Warehousing & Logistics', level: 88 },
      { label: 'Plotted Land & Estates', level: 90 },
      { label: 'Emerging Residential', level: 62 },
    ],
  },
};

const CORE_CORRIDOR_KEYS = [
  'West Corridor',
  'Central Core',
  'North Corridor',
  'East Corridor',
  'South Corridor',
] as const;

export const LocationsPage: React.FC = () => {
  useDocumentMeta({
    title: 'Hyderabad Property Management Areas & 5 Growth Corridors | SD Consulting',
    description:
      'On-ground property management and real estate advisory across 20 Hyderabad localities including Gachibowli, Financial District, Kokapet, Jubilee Hills, Banjara Hills & Kompally.',
    canonicalPath: '/locations',
    keywords:
      'Gachibowli Property Management, Kokapet Financial District Property Manager, Jubilee Hills Real Estate Advisor, Kompally Shamshabad Property Oversight',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Hyderabad Locations', path: '/locations' },
    ],
    schemaType: 'CollectionPage',
  });

  const [focusedCorridor, setFocusedCorridor] = useState<CorridorFilter>('West Corridor');

  // GPU pointer spotlight in Hero
  const pointerX = useMotionValue(60);
  const pointerY = useMotionValue(35);
  const smoothX = useSpring(pointerX, { stiffness: 110, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 110, damping: 24 });
  const spotlightBg = useMotionTemplate`radial-gradient(680px circle at ${smoothX}% ${smoothY}%, rgba(167, 123, 79, 0.16), transparent 65%)`;

  const handleHeroMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      pointerX.set(((e.clientX - rect.left) / rect.width) * 100);
      pointerY.set(((e.clientY - rect.top) / rect.height) * 100);
    }
  };

  const activeZoneKey: Exclude<CorridorFilter, 'All Corridors'> =
    focusedCorridor === 'All Corridors' ? 'West Corridor' : focusedCorridor;
  const activeProfile = CORRIDOR_PROFILES[activeZoneKey];

  const zoneLocalities = useMemo(() => {
    if (focusedCorridor === 'All Corridors') {
      return HYDERABAD_LOCATIONS_DATA.localities;
    }
    return HYDERABAD_LOCATIONS_DATA.localities.filter((l) => l.corridor === focusedCorridor);
  }, [focusedCorridor]);

  return (
    <div className="bg-[#FFFFFF] text-[#0E2821]">
      {/* =========================================================
          BESPOKE OPENING: OBSIDIAN GEODESIC SKYLINE & TELEMETRY HERO
         ========================================================= */}
      <section
        onMouseMove={handleHeroMove}
        className="relative overflow-hidden border-b border-[#A77B4F]/30 bg-[#081612] pt-28 pb-14 text-[#FFFFFF] sm:pt-34 sm:pb-20"
      >
        <motion.div
          aria-hidden="true"
          style={{ background: spotlightBg }}
          className="pointer-events-none absolute inset-0"
        />
        <div className="pointer-events-none absolute inset-0">
          <img
            src={ARCHITECTURAL_IMAGES.hyderabadSkyline.src}
            alt={ARCHITECTURAL_IMAGES.hyderabadSkyline.alt}
            className="h-full w-full object-cover opacity-25"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#081612]/96 via-[#081612]/85 to-[#0D231C]/88" />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(244, 240, 230, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(244, 240, 230, 0.04) 1px, transparent 1px)',
            backgroundSize: '88px 88px',
          }}
        />

        <div className="relative mx-auto max-w-[96rem] px-4 sm:px-6 lg:px-8">
          {/* Clean Breadcrumb Bar */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-2 border-b border-[#FFFFFF]/15 pb-3 font-mono-tech text-[0.6875rem] tracking-[0.18em] text-[#C2D6CD] uppercase">
            <div className="flex items-center gap-2">
              <Link to="/" className="transition-colors hover:text-[#FFFFFF]">
                Home
              </Link>
              <span>/</span>
              <span className="font-semibold text-[#FFFFFF]">Hyderabad Locations</span>
            </div>
            <span>17.3850&deg; N · 78.4867&deg; E · METROPOLITAN CORRIDORS</span>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* Left 6 Cols: Crisp Editorial Typography (No Small Heading Above H1) */}
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <motion.h1
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="text-page-hero-fluid font-display font-medium tracking-tight text-[#FFFFFF]"
                >
                  ROOTED IN{' '}
                  <span className="relative inline-block text-[#D9B68C]">
                    HYDERABAD.
                    <motion.span
                      aria-hidden="true"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      style={{ transformOrigin: 'left center' }}
                      className="absolute right-0 -bottom-1 left-0 h-[2px] bg-gradient-to-r from-[#A77B4F] via-[#E8CFA9] to-transparent"
                    />
                  </span>
                  <span className="mt-1 block">CONNECTED TO YOUR PROPERTY.</span>
                </motion.h1>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-[#D8E7E0] sm:text-lg">
                  {HYDERABAD_LOCATIONS_DATA.introduction}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <ActionButton
                  label="Confirm Your Locality"
                  to="/contact"
                  variant="primary"
                  trackingLocation="hero-locations"
                />
                <ActionButton
                  label="Inspect Vector Map"
                  to="#corridor-map"
                  variant="secondary"
                  trackingLocation="hero-locations"
                />
              </div>
            </div>

            {/* Right 6 Cols: Interactive 5-Zone Corridor Switcher + Live Zone Thesis */}
            <div className="flex flex-col justify-between border border-[#A77B4F]/35 bg-[#0D231C]/95 p-6 shadow-[0_24px_60px_rgba(3,10,8,0.5)] lg:col-span-6">
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-[#FFFFFF]/12 pb-3.5">
                  <div className="flex items-center gap-2 font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#D9B68C] uppercase">
                    <Compass className="h-4 w-4" />
                    <span>Hyderabad Growth Ring Selector</span>
                  </div>
                  <span className="border border-[#FFFFFF]/15 bg-[#081612] px-2.5 py-1 font-mono-tech text-[10px] text-[#EBF2EE]">
                    20 REFERENCE LOCALITIES
                  </span>
                </div>

                {/* 5 Corridors + All Corridors = 6 Clean Buttons (3x2 grid = ZERO orphan cells) */}
                <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {CORE_CORRIDOR_KEYS.map((corridor, idx) => {
                    const count = HYDERABAD_LOCATIONS_DATA.localities.filter(
                      (l) => l.corridor === corridor
                    ).length;
                    const active = focusedCorridor === corridor;
                    return (
                      <button
                        key={corridor}
                        type="button"
                        onClick={() => setFocusedCorridor(corridor)}
                        className={cn(
                          'flex flex-col justify-between border p-3 text-left transition-all',
                          active
                            ? 'border-[#D9B68C] bg-[#FFFFFF] text-[#0E2821] shadow-sm'
                            : 'border-[#FFFFFF]/15 bg-[#081612]/80 text-[#FFFFFF] hover:border-[#A77B4F]'
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={cn(
                              'font-mono-tech text-[9px] font-semibold',
                              active ? 'text-[#A77B4F]' : 'text-[#D9B68C]'
                            )}
                          >
                            0{idx + 1}
                          </span>
                          <span
                            className={cn(
                              'font-mono-tech text-[9px]',
                              active ? 'text-[#265E50]' : 'text-[#C2D6CD]'
                            )}
                          >
                            {count} Areas
                          </span>
                        </div>
                        <span className="mt-2 font-mono-tech text-[10px] font-semibold tracking-wider uppercase">
                          {corridor}
                        </span>
                      </button>
                    );
                  })}

                  <a
                    href="#corridor-map"
                    onClick={() => setFocusedCorridor('All Corridors')}
                    className={cn(
                      'flex flex-col justify-between border p-3 text-left transition-all',
                      focusedCorridor === 'All Corridors'
                        ? 'border-[#D9B68C] bg-[#D9B68C] text-[#081612]'
                        : 'border-[#A77B4F]/45 bg-[#173F35]/65 text-[#FFFFFF] hover:bg-[#173F35]'
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-[9px] font-semibold">ALL</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </div>
                    <span className="mt-2 font-mono-tech text-[10px] font-semibold tracking-wider uppercase">
                      Explore Blueprint
                    </span>
                  </a>
                </div>
              </div>

              {/* Dynamic Zone Readout inside Hero Box */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeZoneKey}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="mt-5 border-t border-[#FFFFFF]/12 pt-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-tech text-[10px] font-semibold tracking-[0.18em] text-[#D9B68C] uppercase">
                      {activeProfile.code}
                    </span>
                    <span className="font-mono-tech text-[10px] text-[#C2D6CD]">
                      {activeProfile.nriSuitability}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#EBF2EE]">
                    {activeProfile.thesis}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          01: INTERACTIVE VECTOR SCHEMATIC & LIVE PIN INSPECTOR
         ========================================================= */}
      <section
        id="corridor-map"
        className="border-b border-[#173F35]/15 bg-[#F4F8F6] py-16 sm:py-22"
      >
        <KineticScrollBand className="mx-auto max-w-[96rem] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="01"
            title="EXPLORE HYDERABAD SERVICE CORRIDORS."
            description="Filter by metro growth zone, search by area name, or click any coordinate pin on the schematic to inspect management and consultancy coverage."
            theme="botanical"
            align="split"
          />

          <div className="mt-8">
            <HyderabadMapVisual
              selectedCorridor={focusedCorridor}
              onCorridorChange={setFocusedCorridor}
            />
          </div>
        </KineticScrollBand>
      </section>

      {/* =========================================================
          02: CORRIDOR INTELLIGENCE & SYMMETRIC 20-LOCALITY EXPLORER
         ========================================================= */}
      <section className="bg-[#FFFFFF] py-16 sm:py-22">
        <KineticScrollBand className="mx-auto max-w-[96rem] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="02"
            title="SINGLE PRACTICE. CITY-WIDE COORDINATION."
            description={HYDERABAD_LOCATIONS_DATA.availabilityDisclaimer}
            theme="botanical"
            align="split"
          />

          {/* Proportional Corridor Distribution Switcher (Balanced 6-tab bar) */}
          <div className="mt-8 border border-[#173F35]/20 bg-[#F4F8F6] p-4 sm:p-5">
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
              {(['All Corridors', ...CORE_CORRIDOR_KEYS] as const).map((corridor) => {
                const count =
                  corridor === 'All Corridors'
                    ? HYDERABAD_LOCATIONS_DATA.localities.length
                    : HYDERABAD_LOCATIONS_DATA.localities.filter((l) => l.corridor === corridor)
                        .length;
                const active = focusedCorridor === corridor;
                return (
                  <button
                    key={corridor}
                    type="button"
                    onClick={() => setFocusedCorridor(corridor)}
                    className={cn(
                      'border p-3 text-left transition-all',
                      active
                        ? 'border-[#0E2821] bg-[#0E2821] text-[#FFFFFF] shadow-sm'
                        : 'border-[#173F35]/15 bg-[#FFFFFF] text-[#0E2821] hover:border-[#173F35]'
                    )}
                  >
                    <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase">
                      <span className="truncate font-semibold">
                        {corridor === 'All Corridors' ? 'All Zones' : corridor.replace(' Corridor', '')}
                      </span>
                      <span className={active ? 'text-[#D9B68C]' : 'text-[#A77B4F]'}>{count}</span>
                    </div>
                    <div
                      className={cn(
                        'mt-2 h-1 w-full',
                        active ? 'bg-[#FFFFFF]/20' : 'bg-[#D8E7E0]'
                      )}
                    >
                      <div
                        className={cn('h-full transition-all', active ? 'bg-[#D9B68C]' : 'bg-[#173F35]')}
                        style={{
                          width: `${
                            corridor === 'All Corridors'
                              ? 100
                              : Math.round((count / 8) * 100)
                          }%`,
                        }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Synchronized Split: Left Corridor Strategic Brief + Right Zero-Void Locality Grid */}
          <div className="mt-6 grid grid-cols-1 items-stretch border border-[#173F35]/20 bg-[#FFFFFF] lg:grid-cols-12">
            {/* Left 5 Cols: Deep Forest Corridor Profile */}
            <div className="flex flex-col justify-between bg-[#0E2821] p-6 text-[#FFFFFF] sm:p-8 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between border-b border-[#FFFFFF]/15 pb-3.5">
                  <span className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#D9B68C] uppercase">
                    {activeProfile.code}
                  </span>
                  <Layers className="h-4 w-4 text-[#C2D6CD]" />
                </div>

                <h3 className="mt-5 font-display text-3xl font-medium text-[#FFFFFF] sm:text-4xl">
                  {activeZoneKey}
                </h3>
                <p className="mt-2 font-mono-tech text-[11px] text-[#E8CFA9]">
                  {activeProfile.primaryAssets}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#EBF2EE]/90">
                  {activeProfile.thesis}
                </p>

                {/* Asset Mix Qualitative Telemetry Bars */}
                <div className="mt-6 space-y-3 border-t border-[#FFFFFF]/15 pt-5">
                  <p className="font-mono-tech text-[10px] font-semibold tracking-[0.18em] text-[#C2D6CD] uppercase">
                    Corridor Asset Demand Profile
                  </p>
                  {activeProfile.mix.map((item) => (
                    <div key={item.label}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#EBF2EE]">{item.label}</span>
                        <span className="font-mono-tech text-[10px] text-[#D9B68C]">
                          {item.level >= 80 ? 'High Focus' : 'Active'}
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full bg-[#173F35]">
                        <motion.div
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: item.level / 100 }}
                          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                          style={{ transformOrigin: 'left center' }}
                          className="h-full w-full bg-gradient-to-r from-[#A77B4F] to-[#E8CFA9]"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 border border-[#FFFFFF]/15 bg-[#081612]/65 p-4">
                  <p className="font-mono-tech text-[9px] font-semibold tracking-[0.18em] text-[#D9B68C] uppercase">
                    Typical Operational Emphasis
                  </p>
                  <ul className="mt-2.5 space-y-2 text-xs text-[#EBF2EE]">
                    {activeProfile.keyFocus.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A77B4F]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 border-t border-[#FFFFFF]/15 pt-4 text-xs text-[#C2D6CD]">
                Operating as a central Hyderabad team with scheduled site mobility across all listed
                pockets.
              </div>
            </div>

            {/* Right 7 Cols: Dynamic Zero-Void Locality Grid */}
            <div className="flex flex-col justify-between bg-[#F4F8F6] p-6 sm:p-8 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#173F35]/15 pb-3.5">
                  <span className="font-mono-tech text-[10px] font-semibold tracking-[0.18em] text-[#173F35] uppercase">
                    {focusedCorridor === 'All Corridors'
                      ? 'Complete 20-Locality Directory'
                      : `${focusedCorridor} Reference Localities (${zoneLocalities.length})`}
                  </span>
                  <span className="font-mono-tech text-[10px] text-[#265E50] uppercase">
                    Click any area to pre-fill enquiry
                  </span>
                </div>

                <StaggerGrid
                  stagger={0.04}
                  className={cn(
                    'mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2',
                    zoneLocalities.length === 3 && 'sm:[&>*:last-child]:col-span-2',
                    focusedCorridor === 'All Corridors' && 'xl:grid-cols-4'
                  )}
                >
                  {zoneLocalities.map((loc) => (
                    <Link
                      key={loc.id}
                      to={`/contact?locality=${encodeURIComponent(loc.name)}`}
                      className="sd-surface-hover group flex h-full flex-col justify-between border border-[#173F35]/20 bg-[#FFFFFF] p-4 text-[#0E2821] hover:border-[#0E2821]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono-tech text-[9px] font-semibold tracking-wider text-[#A77B4F] uppercase">
                            {loc.corridor.replace(' Corridor', '')}
                          </span>
                          <MapPin className="h-3.5 w-3.5 text-[#173F35]/50 transition-colors group-hover:text-[#0E2821]" />
                        </div>
                        <h4 className="mt-2 font-display text-2xl font-medium text-[#0E2821]">
                          {loc.name}
                        </h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#265E50]">
                          {loc.character}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-[#173F35]/10 pt-2.5 font-mono-tech text-[9px] font-semibold tracking-wider text-[#173F35] uppercase">
                        <span className="flex items-center gap-1">
                          <Building2 className="h-3 w-3 text-[#A77B4F]" />
                          Enquire Brief
                        </span>
                        <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                      </div>
                    </Link>
                  ))}
                </StaggerGrid>
              </div>

              {/* Action Strip at Bottom of Right Column */}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#173F35]/15 pt-5">
                <p className="text-xs text-[#265E50]">
                  Property located outside these 20 anchor pockets? Submit your address for coverage
                  confirmation.
                </p>
                <div className="flex flex-wrap gap-3">
                  <ActionButton
                    label="Confirm Locality"
                    to="/contact"
                    variant="forest"
                    trackingLocation="locations-footer"
                  />
                  <ActionButton
                    label="Manage Your Property"
                    externalMainSite
                    variant="outline-sage"
                    trackingLocation="locations-footer"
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
