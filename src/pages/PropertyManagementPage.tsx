import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import { SectionHeader } from '@/components/sections/SectionHeader';
import { RevealText } from '@/components/animations/RevealText';
import { InteractiveServiceExplorer } from '@/components/services/InteractiveServiceExplorer';
import { OwnershipCoverageArchitect } from '@/components/services/OwnershipCoverageArchitect';
import { ActionButton } from '@/components/animations/ActionButton';
import { KineticScrollBand } from '@/components/animations/KineticScrollBand';
import { SeoFaqBand, type SeoFaqItem } from '@/components/sections/SeoFaqBand';
import {
  PROPERTY_MANAGEMENT_HERO,
  PROPERTY_MANAGEMENT_PACKAGES,
} from '@/data/propertyManagement';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

const PM_FAQS: readonly SeoFaqItem[] = [
  {
    question: 'How does SD Consulting coordinate property maintenance for NRI owners in Hyderabad?',
    answer:
      'Every repair begins with an on-site check and a written cost estimate sent to the owner for approval before execution. SD Consulting staff manually supervise local vendors and provide before-and-after photographic verification once completed.',
  },
  {
    question: 'Who holds tenant security deposits and collects rent?',
    answer:
      'Property owners retain 100% authority and direct custody over security deposits. Rent receipts, utility checks, and owner-approved expenses are reconciled monthly in clean itemised statements.',
  },
  {
    question: 'Which types of properties are covered under property management?',
    answer:
      'SD Consulting manages apartments, villas, independent houses, offices, retail shops, warehouses, industrial sheds, and open land or plotted parcels across Hyderabad.',
  },
  {
    question: 'Which areas in Hyderabad does SD Consulting service?',
    answer:
      'Active field supervision spans 20 key localities across five Hyderabad corridors—including Gachibowli, Financial District, Kokapet, HITEC City, Jubilee Hills, Banjara Hills, Kompally, Uppal, and Shamshabad.',
  },
];

export const PropertyManagementPage: React.FC = () => {
  useDocumentMeta({
    title: 'Property Management Services in Hyderabad | NRI & Owner Care — SD Consulting',
    description:
      'End-to-end property management in Hyderabad for apartments, villas, commercial spaces, industrial sheds, plots & NRI owners—inspections, tenants, and rent ledgers.',
    canonicalPath: '/property-management',
    keywords:
      'Property Management Services Hyderabad, NRI Property Care India, Villa Apartment Management Hyderabad, Tenant Screening Hyderabad, Rent Reconciliation Ledger',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Property Management', path: '/property-management' },
    ],
    schemaType: 'ServicePage',
    faqs: PM_FAQS,
  });

  const [hoveredPackageId, setHoveredPackageId] = useState<string | null>(null);

  return (
    <div className="bg-[#FFFFFF] text-[#0E2821]">
      {/* BESPOKE OPENING 02: Deep Evergreen Operational Cockpit + Quick-Jump Capability Matrix */}
      <section className="relative overflow-hidden border-b border-[#173F35] bg-[#0E2821] pt-24 pb-12 text-[#FFFFFF] sm:pt-36 sm:pb-22">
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
              <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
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
                    title: 'Scope & Service Tiers',
                    desc: 'Compare tailored packages for your property profile.',
                    href: '#packages',
                    tone: 'bg-[#173F35] text-[#FFFFFF] border-[#FFFFFF]/25',
                  },
                  {
                    num: '03',
                    title: 'Ownership Coverage',
                    desc: 'Explore Residential, Commercial, Industrial & Land lifecycle stages.',
                    href: '#ownership-coverage',
                    tone: 'bg-[#173F35] text-[#FFFFFF] border-[#FFFFFF]/25',
                  },
                  {
                    num: '04',
                    title: 'Request Custom Brief',
                    desc: 'Submit your asset profile directly to our Hyderabad intake desk.',
                    href: '/contact?tab=property-management',
                    tone: 'bg-[#EBF2EE] text-[#0E2821]',
                  },
                ].map((quad) => (
                  <a
                    key={quad.num}
                    href={quad.href}
                    className={cn(
                      'group flex flex-col justify-between border p-3.5 transition-transform duration-300 hover:-translate-y-1 sm:p-6',
                      quad.tone
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-xs font-semibold opacity-75">
                        {quad.num}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 sm:h-4 sm:w-4" />
                    </div>
                    <div className="mt-4 sm:mt-6">
                      <h2 className="font-display text-lg leading-tight font-medium sm:text-2xl">
                        {quad.title}
                      </h2>
                      <p className="mt-1 hidden text-xs leading-relaxed opacity-85 sm:block">
                        {quad.desc}
                      </p>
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

      {/* 2. Architectural Tier Podium (Staggered White/Green Tiers) */}
      <section id="packages" className="border-b border-[#173F35]/15 bg-[#FFFFFF] py-16 sm:py-24">
        <KineticScrollBand className="mx-auto max-w-[90rem] 2xl:max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="02"
            title="STRUCTURED PACKAGES TAILORED TO YOUR PROPERTY."
            description="Service packages are tailored to each property without rigid preset pricing. Actual scope and fee terms depend on property category, location, and agreed requirements."
            theme="botanical"
            align="split"
          />

          <div className="mt-10">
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
                          {pkg.code} · TAILORED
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

      {/* 3. Redesigned Coverage Across Every Stage of Property Ownership */}
      <section id="ownership-coverage" className="bg-[#EBF2EE] py-16 sm:py-22">
        <KineticScrollBand className="mx-auto max-w-[96rem] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="03"
            title="COVERAGE ACROSS EVERY STAGE OF PROPERTY OWNERSHIP."
            description="Select an asset class to explore three-stage operational continuity from onboarding through ongoing supervision and tenant handover."
            theme="botanical"
            align="split"
          />

          <div className="mt-10">
            <OwnershipCoverageArchitect />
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

      <SeoFaqBand
        heading="FREQUENT QUESTIONS ON HYDERABAD PROPERTY MANAGEMENT."
        description="Key operational answers for resident and NRI owners evaluating structured property supervision in Hyderabad."
        items={PM_FAQS}
        theme="botanical"
      />
    </div>
  );
};
