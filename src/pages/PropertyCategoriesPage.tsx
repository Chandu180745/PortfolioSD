import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionHeader } from '@/components/sections/SectionHeader';
import { RevealText } from '@/components/animations/RevealText';
import { PropertyCategoryGallery } from '@/components/property-categories/PropertyCategoryGallery';
import { ActionButton } from '@/components/animations/ActionButton';
import { KineticScrollBand } from '@/components/animations/KineticScrollBand';
import { ARCHITECTURAL_IMAGES } from '@/assets/images';
import { cn } from '@/lib/utils';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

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

export const PropertyCategoriesPage: React.FC = () => {
  useDocumentMeta({
    title: 'Property Categories | Residential, Commercial, Industrial & Land — SD Consulting',
    description:
      'Explore the residential, commercial, industrial, and land property categories SD Consulting intends to serve across Hyderabad.',
    canonicalPath: '/property-categories',
  });

  const [focusedPillar, setFocusedPillar] = useState<string>('Residential');

  return (
    <div className="bg-[#FFFFFF] text-[#0E2821]">
      {/* BESPOKE OPENING 04: 4-Slice Vertical Photographic Strip + Extruded White Exhibition Card */}
      <section className="relative overflow-hidden border-b border-[#173F35]/20 bg-[#0E2821] pt-28 pb-12 sm:pt-34 sm:pb-16">
        {/* Background 4-Strip Architectural Collage */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 grid grid-cols-2 lg:grid-cols-4"
        >
          {(
            [
              'residentialApartments',
              'commercialTower',
              'industrialWarehouse',
              'landPlots',
            ] as const
          ).map((imgKey, idx) => (
            <div
              key={imgKey}
              className={cn(
                'relative h-full overflow-hidden border-r border-[#FFFFFF]/15 last:border-r-0',
                idx % 2 === 0 ? 'opacity-45' : 'opacity-35'
              )}
            >
              <img
                src={ARCHITECTURAL_IMAGES[imgKey].src}
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0E2821]/92 via-[#0E2821]/65 to-[#173F35]/55" />
        </div>

        <div className="relative mx-auto max-w-[90rem] 2xl:max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-2 border-b border-[#FFFFFF]/20 pb-3 font-mono-tech text-[10px] tracking-[0.18em] text-[#C2D6CD] uppercase">
            <div className="flex items-center gap-2">
              <Link to="/" className="hover:text-[#FFFFFF]">
                Home
              </Link>
              <span>/</span>
              <span className="font-semibold text-[#FFFFFF]">Property Categories</span>
            </div>
            <span>FOUR ASSET SECTORS · INTENDED SERVICE SCOPE</span>
          </div>

          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            {/* Floating Pure White Exhibition Plaque */}
            <div className="border border-[#173F35]/25 bg-[#FFFFFF] p-7 text-[#0E2821] shadow-[0_26px_60px_rgba(16,22,19,0.4)] sm:p-10 lg:col-span-8">
              <RevealText
                as="h1"
                className="text-page-hero-fluid font-display font-medium tracking-tight text-[#0E2821]"
              >
                RESIDENTIAL, COMMERCIAL, INDUSTRIAL &amp; LAND STEWARDSHIP.
              </RevealText>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#173F35] sm:text-lg">
                SD Consulting structures its property management and real estate consultancy
                capabilities across diverse asset types in Hyderabad. The categories below
                illustrate our intended service scope, not existing managed inventory.
              </p>

              <div className="mt-7 flex flex-wrap gap-3.5">
                <ActionButton
                  label="Enquire About Your Property"
                  to="/contact"
                  variant="forest"
                  trackingLocation="hero-categories"
                />
                <ActionButton
                  label="View Property Management"
                  to="/property-management"
                  variant="outline-sage"
                  trackingLocation="hero-categories"
                />
              </div>
            </div>

            {/* Right Quick Index Strip */}
            <div className="grid grid-cols-2 gap-3 lg:col-span-4">
              {BENTO_PILLARS.map((item, idx) => (
                <a
                  key={item.title}
                  href="#typology-gallery"
                  onClick={() => setFocusedPillar(item.title)}
                  className="border border-[#FFFFFF]/25 bg-[#173F35]/85 p-4 text-[#FFFFFF] backdrop-blur-md transition-colors hover:bg-[#FFFFFF] hover:text-[#0E2821]"
                >
                  <span className="font-mono-tech text-[10px] opacity-75">0{idx + 1}</span>
                  <p className="mt-1 font-display text-2xl font-medium">{item.title}</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 1. Interactive Gallery (Crisp White Workbench) */}
      <section
        id="typology-gallery"
        className="border-b border-[#173F35]/15 bg-[#FFFFFF] py-16 sm:py-22"
      >
        <KineticScrollBand className="mx-auto max-w-[90rem] 2xl:max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="01"
            title="SELECT A PROPERTY CATEGORY TO INSPECT SERVICE SCOPE."
            description="Filter by Residential, Commercial, Industrial, or Land to view both property management and consultancy support."
            theme="botanical"
            align="split"
          />

          <div className="mt-8">
            <PropertyCategoryGallery theme="light" palette="botanical" />
          </div>
        </KineticScrollBand>
      </section>

      {/* 2. Asymmetric 12-Column Architectural Bento Showcase */}
      <section className="bg-[#F4F8F6] py-16 sm:py-22">
        <KineticScrollBand className="mx-auto max-w-[90rem] 2xl:max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="02"
            title="COVERAGE ACROSS EVERY STAGE OF PROPERTY OWNERSHIP."
            description="Asymmetric architectural composition presenting covered asset classes across white and deep green surfaces."
            theme="botanical"
            align="split"
          />

          {/* Interactive Scope Emphasis Comparison Matrix */}
          <div className="mt-8 border border-[#173F35]/20 bg-[#FFFFFF] p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#173F35]/15 pb-3">
              <span className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#173F35] uppercase">
                Asset Coordination Focus Visualization
              </span>
              <span className="font-mono-tech text-[10px] text-[#265E50] uppercase">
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
                    <div className="flex items-center justify-between font-mono-tech text-[9px] text-[#173F35] uppercase">
                      <span>Management</span>
                      <span>Primary</span>
                    </div>
                    <div className="h-1.5 w-full bg-[#D8E7E0]">
                      <div className="h-full bg-[#173F35]" style={{ width: `${stat.mgmt}%` }} />
                    </div>
                    <div className="flex items-center justify-between pt-1 font-mono-tech text-[9px] text-[#265E50] uppercase">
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
                      <span className="absolute top-3 left-3 bg-[#FFFFFF] px-2.5 py-1 font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#0E2821] uppercase">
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
                            'mt-4 inline-flex items-center gap-2 font-mono-tech text-[10px] font-semibold tracking-[0.18em] uppercase',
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

          <div className="mt-10 flex flex-wrap gap-4">
            <ActionButton
              label="Manage Your Property"
              externalMainSite
              variant="forest"
              trackingLocation="categories-footer"
            />
            <ActionButton
              label="Explore Consultancy Services"
              to="/real-estate-consultancy"
              variant="outline-sage"
              trackingLocation="categories-footer"
            />
          </div>
        </KineticScrollBand>
      </section>
    </div>
  );
};
