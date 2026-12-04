import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Compass } from 'lucide-react';
import { SectionHeader } from '@/components/sections/SectionHeader';
import { RevealText } from '@/components/animations/RevealText';
import { ARCHITECTURAL_IMAGES } from '@/assets/images';
import { HyderabadMapVisual } from '@/components/locations/HyderabadMapVisual';
import { ActionButton } from '@/components/animations/ActionButton';
import { KineticScrollBand } from '@/components/animations/KineticScrollBand';
import { HYDERABAD_LOCATIONS_DATA } from '@/data/locations';
import { cn } from '@/lib/utils';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

const CORRIDOR_LIST = [
  'West Corridor',
  'Central Core',
  'North Corridor',
  'East Corridor',
  'South Corridor',
] as const;

const CORRIDOR_SLATS = [
  'bg-[#FFFFFF] text-[#0E2821] border-[#173F35]/20',
  'bg-[#EBF2EE] text-[#0E2821] border-[#173F35]/25',
  'bg-[#173F35] text-[#FFFFFF] border-[#173F35]',
  'bg-[#F4F8F6] text-[#0E2821] border-[#173F35]/20',
  'bg-[#FFFFFF] text-[#0E2821] border-[#173F35]/20',
] as const;

export const LocationsPage: React.FC = () => {
  useDocumentMeta({
    title: 'Hyderabad Service Locations | SD Consulting',
    description:
      'Explore SD Consulting’s intended property management and real estate consultancy service coverage across Hyderabad localities.',
    canonicalPath: '/locations',
  });

  const [focusedCorridor, setFocusedCorridor] = useState<(typeof CORRIDOR_LIST)[number]>(
    'West Corridor'
  );

  return (
    <div className="bg-[#FFFFFF] text-[#0E2821]">
      {/* BESPOKE OPENING 05: Skyline Telemetry Crosshair Header & 5-Corridor Rail */}
      <section className="relative overflow-hidden border-b border-[#173F35] bg-[#101613] pt-28 pb-12 text-[#FFFFFF] sm:pt-34 sm:pb-16">
        <div className="pointer-events-none absolute inset-0">
          <img
            src={ARCHITECTURAL_IMAGES.hyderabadSkyline.src}
            alt={ARCHITECTURAL_IMAGES.hyderabadSkyline.alt}
            className="h-full w-full object-cover opacity-35"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0E2821]/95 via-[#0E2821]/80 to-[#101613]/75" />
        </div>

        <div className="relative mx-auto max-w-[90rem] 2xl:max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-2 border-b border-[#FFFFFF]/15 pb-3 font-mono-tech text-[10px] tracking-[0.18em] text-[#C2D6CD] uppercase">
            <div className="flex items-center gap-2">
              <Link to="/" className="hover:text-[#FFFFFF]">
                Home
              </Link>
              <span>/</span>
              <span className="font-semibold text-[#FFFFFF]">Hyderabad Locations</span>
            </div>
            <span>17.3850&deg; N · 78.4867&deg; E · METROPOLITAN CORRIDORS</span>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Crisp White Typographic Block */}
            <div className="border border-[#FFFFFF]/20 bg-[#FFFFFF] p-7 text-[#0E2821] sm:p-10 lg:col-span-7">
              <RevealText
                as="h1"
                className="text-page-hero-fluid font-display font-medium tracking-tight text-[#0E2821]"
              >
                {HYDERABAD_LOCATIONS_DATA.headline}
              </RevealText>

              <p className="mt-5 text-base leading-relaxed text-[#173F35] sm:text-lg">
                {HYDERABAD_LOCATIONS_DATA.introduction}
              </p>

              <div className="mt-7 flex flex-wrap gap-3.5">
                <ActionButton
                  label="Enquire for Your Locality"
                  to="/contact"
                  variant="forest"
                  trackingLocation="hero-locations"
                />
                <ActionButton
                  label="View Property Management"
                  to="/property-management"
                  variant="outline-sage"
                  trackingLocation="hero-locations"
                />
              </div>
            </div>

            {/* Right Radar & Corridor Quick Selector */}
            <div className="space-y-4 lg:col-span-5">
              <div className="border border-[#FFFFFF]/20 bg-[#0E2821]/85 p-6 backdrop-blur-md">
                <div className="flex items-center justify-between border-b border-[#FFFFFF]/15 pb-3">
                  <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.2em] text-[#C2D6CD] uppercase">
                    <Compass className="h-4 w-4 text-[#FFFFFF]" />
                    <span>Corridor Coordinate Jump</span>
                  </div>
                  <span className="font-mono-tech text-[10px] text-[#FFFFFF]">
                    20 LOCALITIES
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {CORRIDOR_LIST.map((corridor, idx) => (
                    <a
                      key={corridor}
                      href="#corridor-map"
                      onClick={() => setFocusedCorridor(corridor)}
                      className="flex items-center justify-between border border-[#FFFFFF]/15 bg-[#173F35]/65 px-3.5 py-2.5 font-mono-tech text-[10px] tracking-[0.16em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#FFFFFF] hover:text-[#0E2821]"
                    >
                      <span>
                        0{idx + 1} · {corridor}
                      </span>
                      <ArrowRight className="h-3 w-3" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Emerald Vector Schematic & Inspector */}
      <section
        id="corridor-map"
        className="border-b border-[#173F35]/15 bg-[#F4F8F6] py-16 sm:py-22"
      >
        <KineticScrollBand className="mx-auto max-w-[90rem] 2xl:max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="01"
            title="EXPLORE INTENDED HYDERABAD SERVICE CORRIDORS."
            description="Select any corridor or locality pin on the drafting blueprint to inspect intended property management and consultancy support."
            theme="botanical"
            align="split"
          />

          <div className="mt-8">
            <HyderabadMapVisual />
          </div>
        </KineticScrollBand>
      </section>

      {/* Interlocking 5-Corridor White & Green Slats */}
      <section className="bg-[#FFFFFF] py-16 sm:py-22">
        <KineticScrollBand className="mx-auto max-w-[90rem] 2xl:max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="02"
            title="SINGLE PRACTICE. CITY-WIDE COORDINATION."
            description={HYDERABAD_LOCATIONS_DATA.availabilityDisclaimer}
            theme="botanical"
            align="split"
          />

          {/* Interactive Corridor Locality Distribution Visualizer */}
          <div className="mt-8 border border-[#173F35]/20 bg-[#F4F8F6] p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#173F35]/15 pb-3">
              <span className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#173F35] uppercase">
                Intended Coverage Distribution Across Hyderabad Corridors
              </span>
              <span className="font-mono-tech text-[10px] text-[#265E50] uppercase">
                {HYDERABAD_LOCATIONS_DATA.localities.length} Total Reference Localities
              </span>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
              {CORRIDOR_LIST.map((corridor) => {
                const count = HYDERABAD_LOCATIONS_DATA.localities.filter(
                  (l) => l.corridor === corridor
                ).length;
                const pct = Math.round(
                  (count / Math.max(1, HYDERABAD_LOCATIONS_DATA.localities.length)) * 100
                );
                const active = focusedCorridor === corridor;
                return (
                  <button
                    key={corridor}
                    type="button"
                    onClick={() => setFocusedCorridor(corridor)}
                    className={cn(
                      'border p-3.5 text-left transition-colors',
                      active
                        ? 'border-[#0E2821] bg-[#0E2821] text-[#FFFFFF]'
                        : 'border-[#173F35]/20 bg-[#FFFFFF] text-[#0E2821] hover:border-[#173F35]'
                    )}
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono-tech uppercase">
                      <span className="truncate">{corridor}</span>
                      <span className="font-semibold">{count}</span>
                    </div>
                    <div
                      className={cn(
                        'mt-2 h-1.5 w-full',
                        active ? 'bg-[#FFFFFF]/25' : 'bg-[#D8E7E0]'
                      )}
                    >
                      <div
                        className={cn('h-full', active ? 'bg-[#FFFFFF]' : 'bg-[#173F35]')}
                        style={{ width: `${Math.min(100, pct * 2.5)}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
            {CORRIDOR_LIST.map((corridor, idx) => {
              const items = HYDERABAD_LOCATIONS_DATA.localities.filter(
                (l) => l.corridor === corridor
              );
              const active = focusedCorridor === corridor;
              const isDarkBase = idx === 2 || active;
              return (
                <motion.div
                  key={corridor}
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  onMouseEnter={() => setFocusedCorridor(corridor)}
                  onClick={() => setFocusedCorridor(corridor)}
                  className={cn(
                    'flex cursor-pointer flex-col justify-between border p-6 transition-colors',
                    active
                      ? 'border-[#0E2821] bg-[#0E2821] text-[#FFFFFF]'
                      : CORRIDOR_SLATS[idx % CORRIDOR_SLATS.length]
                  )}
                >
                  <div>
                    <p
                      className={cn(
                        'font-mono-tech text-[10px] font-semibold tracking-[0.2em] uppercase',
                        isDarkBase ? 'text-[#C2D6CD]' : 'text-[#265E50]'
                      )}
                    >
                      {corridor}
                    </p>
                    <ul className="mt-4 space-y-2 text-sm font-medium">
                      {items.map((loc) => (
                        <li
                          key={loc.id}
                          className={cn(
                            'border-b pb-1.5 last:border-b-0',
                            isDarkBase ? 'border-[#FFFFFF]/20' : 'border-[#173F35]/15'
                          )}
                        >
                          <Link
                            to={`/contact?locality=${encodeURIComponent(loc.name)}`}
                            className={cn(
                              'flex items-center justify-between transition-colors',
                              isDarkBase ? 'hover:text-[#C2D6CD]' : 'hover:text-[#173F35]'
                            )}
                          >
                            <span>{loc.name}</span>
                            <ArrowRight className="h-3 w-3 opacity-60" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <ActionButton
              label="Confirm Locality Availability"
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
        </KineticScrollBand>
      </section>
    </div>
  );
};
