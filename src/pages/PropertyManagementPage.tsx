import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { RevealText } from '@/components/animations/RevealText';
import { KineticScrollBand } from '@/components/animations/KineticScrollBand';
import { StaggerGrid } from '@/components/animations/StaggerGrid';
import { InteractiveServiceExplorer } from '@/components/services/InteractiveServiceExplorer';
import { ActionButton } from '@/components/animations/ActionButton';
import { SeoFaqBand, type SeoFaqItem } from '@/components/sections/SeoFaqBand';
import {
  ASSET_ENHANCEMENT_OFFERING,
  PROPERTY_MANAGEMENT_HERO,
  PROPERTY_MANAGEMENT_PACKAGES,
} from '@/data/propertyManagement';
import { ARCHITECTURAL_IMAGES } from '@/assets/images';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import type { ArchitecturalImageKey } from '@/types';

const PM_HERO_PLATES: { id: string; label: string; imageKey: ArchitecturalImageKey }[] = [
  { id: 'res', label: 'Apartments & Living', imageKey: 'pmApartments' },
  { id: 'villa', label: 'Independent Villas', imageKey: 'pmVillas' },
  { id: 'comm', label: 'Commercial Spaces', imageKey: 'pmCommercial' },
];

const PM_FAQS: readonly SeoFaqItem[] = [
  {
    question: 'How does SD Consulting handle maintenance and repairs?',
    answer:
      'Once registered under our management agreement, SD Consulting handles all routine, preventive, and urgent repairs end-to-end—auditing fair estimates, manually assigning vetted technicians, supervising work, and sharing before-and-after photo proof with invoices so you stay tension-free.',
  },
  {
    question: 'How are rent collection and tenant security deposits handled?',
    answer:
      'Everything starts by registering your property with SD Consulting and signing the management agreement. From start to end, SD Consulting handles everything hassle-free—collecting and maintaining monthly rents, holding and administering security deposits, managing upkeep, and settling net proceeds to you every month with full security and trust.',
  },
  {
    question: 'What does an owner need to do to get started?',
    answer:
      'You simply register your property with SD Consulting and sign the management agreement. After an effortless handover, SD Consulting manages the entire property—tenants, rents, deposits, inspections, maintenance, and reporting—so you enjoy complete peace of mind.',
  },
  {
    question: 'Which properties are managed?',
    answer:
      'Apartments, villas, independent houses, offices, retail spaces, warehouses, industrial premises, and open plots across Hyderabad.',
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

  const [heroPlateIdx, setHeroPlateIdx] = useState(0);
  const [expandedPkgId, setExpandedPkgId] = useState<string | null>(null);
  const activePlate = PM_HERO_PLATES[heroPlateIdx] ?? PM_HERO_PLATES[0];
  const heroImage = ARCHITECTURAL_IMAGES[activePlate.imageKey];

  return (
    <div className="bg-[#FFFFFF] text-[#0E2821]">
      {/* CREATIVE & VISUAL ARCHITECTURAL OPENING */}
      <section className="relative overflow-hidden border-b border-[#265E50] bg-[#0E2821] pt-28 pb-14 text-[#FFFFFF] sm:pt-36 sm:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 82% 22%, rgba(38, 94, 80, 0.45) 0%, transparent 50%)',
          }}
        />
        <div className="relative mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left 6 Columns: Crisp Brief Statement + Single Request Proposal Button */}
            <div className="lg:col-span-6">
              <RevealText
                as="h1"
                className="text-page-hero-fluid font-display font-medium tracking-tight text-[#FFFFFF]"
              >
                {PROPERTY_MANAGEMENT_HERO.headline}
              </RevealText>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#EBF2EE]">
                Simply register your property with SD Consulting and sign the management agreement—then
                relax completely tension-free. We handle rents, security deposits, tenants,
                inspections, maintenance, and monthly reporting end-to-end with complete security and
                trust.
              </p>

              <div className="mt-8 w-full sm:w-auto">
                <ActionButton
                  label={PROPERTY_MANAGEMENT_HERO.ctaLabel}
                  to="/contact?tab=property-management"
                  variant="white"
                  className="w-full sm:w-auto"
                  trackingLocation="hero-pm"
                />
              </div>
            </div>

            {/* Right 6 Columns: Interactive Architectural Showcase Frame */}
            <div className="lg:col-span-6">
              <div className="border border-[#265E50] bg-[#081612] p-2.5 sm:p-3">
                <div className="relative aspect-[16/10] overflow-hidden bg-[#101C17]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activePlate.id}
                      src={heroImage.src}
                      alt={heroImage.alt}
                      initial={{ opacity: 0.45, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.45 }}
                      transition={{ duration: 0.4 }}
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#081612]/80 via-transparent to-transparent" />
                  <p className="absolute right-4 bottom-3.5 left-4 font-display text-xl text-[#FFFFFF] sm:text-2xl">
                    {activePlate.label}
                  </p>
                </div>

                <div className="mt-2.5 grid grid-cols-3 gap-2">
                  {PM_HERO_PLATES.map((plate, idx) => {
                    const active = idx === heroPlateIdx;
                    return (
                      <button
                        key={plate.id}
                        type="button"
                        onClick={() => setHeroPlateIdx(idx)}
                        className={cn(
                          'relative overflow-hidden border px-2.5 py-2 font-mono-tech text-[9px] tracking-[0.12em] uppercase transition-colors active:scale-[0.98] sm:text-[10px]',
                          active
                            ? 'border-[#FFFFFF] font-semibold text-[#0E2821]'
                            : 'border-[#265E50] bg-[#0E2821] text-[#C2D6CD] hover:border-[#FFFFFF] hover:text-[#FFFFFF]'
                        )}
                      >
                        {active && (
                          <motion.span
                            layoutId="pm-hero-plate"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 bg-[#FFFFFF]"
                          />
                        )}
                        <span className="relative z-10">{plate.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* START-TO-END EFFORTLESS HANDOVER PROMISE */}
      <section className="border-b border-[#173F35]/20 bg-[#F4F0E6] py-10 sm:py-12">
        <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">
            {[
              {
                step: '01 / REGISTER & SIGN AGREEMENT',
                title: 'Simple Registration',
                detail:
                  'Register your property once near SD Consulting and sign a clear start-to-end management agreement.',
              },
              {
                step: '02 / EFFORTLESS HANDOVER',
                title: 'Stay Tension-Free',
                detail:
                  'Hand over keys and documents effortlessly—no tenant follow-ups, repair worries, or daily headaches.',
              },
              {
                step: '03 / SECURITY & TRUST',
                title: 'SD Consulting Handles All',
                detail:
                  'We maintain rents, handle security deposits, supervise upkeep, and remit clean monthly settlements with full trust.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="border border-[#173F35]/25 bg-[#FFFFFF] p-4 transition-transform duration-200 active:scale-[0.99] sm:p-5"
              >
                <span className="font-mono-tech text-[9px] font-semibold tracking-[0.18em] text-[#A77B4F] uppercase">
                  {item.step}
                </span>
                <h2 className="mt-1.5 font-display text-xl font-medium text-[#0E2821] sm:text-2xl">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#173F35]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEDICATED VALUE-ADD VERTICAL: ASSET ENHANCEMENT (Minimalist & Mobile-First) */}
      <section
        id="asset-enhancement"
        className="border-b border-[#173F35]/20 bg-[#FFFFFF] py-10 sm:py-16"
      >
        <KineticScrollBand className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-6 border border-[#173F35] bg-[#FFFFFF] p-4 sm:p-8 lg:grid-cols-12 lg:gap-10">
            {/* Architectural Visual Frame */}
            <div className="lg:order-2 lg:col-span-5">
              <div className="overflow-hidden border border-[#173F35] bg-[#0E2821]">
                <img
                  src={ARCHITECTURAL_IMAGES.pmAssetEnhancement.src}
                  alt={ARCHITECTURAL_IMAGES.pmAssetEnhancement.alt}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover sm:aspect-[4/3]"
                />
              </div>
            </div>

            {/* Minimal Editorial Scope */}
            <div className="space-y-4 lg:order-1 lg:col-span-7">
              <div className="space-y-2">
                <p className="font-mono-tech text-[10px] font-medium tracking-[0.16em] text-[#173F35] uppercase">
                  {ASSET_ENHANCEMENT_OFFERING.subtitle}
                </p>
                <h2 className="text-section-fluid font-display font-medium tracking-tight text-[#0E2821]">
                  {ASSET_ENHANCEMENT_OFFERING.title}
                </h2>
                <p className="max-w-xl text-sm leading-relaxed text-[#173F35]">
                  Systematic interior, functional, and market repositioning upgrades designed to grow
                  capital valuation and recurring rental cash flows.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {ASSET_ENHANCEMENT_OFFERING.pillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="flex items-start gap-2.5 border border-[#173F35]/20 bg-[#F4F8F6] px-3.5 py-2.5"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#173F35]" />
                    <span className="text-xs font-medium text-[#0E2821]">{pillar.title}</span>
                  </div>
                ))}
              </div>

              <div className="pt-1">
                <Link
                  to={ASSET_ENHANCEMENT_OFFERING.ctaTo}
                  className="inline-flex w-full items-center justify-center gap-2 border border-[#173F35] bg-[#173F35] px-5 py-3 text-xs font-semibold tracking-[0.16em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#0E2821] sm:w-auto"
                >
                  <span>{ASSET_ENHANCEMENT_OFFERING.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </KineticScrollBand>
      </section>

      {/* FIFTEEN STRUCTURED CAPABILITIES — INLINE DROPDOWN MODULES WITH PHOTOS */}
      <section
        id="capabilities"
        className="relative border-b border-[#173F35]/20 bg-[#F4F8F6] py-14 sm:py-18"
      >
        <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-section-fluid font-display font-medium tracking-tight text-[#0E2821]">
              FIFTEEN STRUCTURED CAPABILITIES. ONE COHESIVE SYSTEM.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#173F35]">
              Select any module below to expand deliverables, imagery, and coordination workflow
              inline.
            </p>
          </div>

          <div className="mt-7">
            <InteractiveServiceExplorer />
          </div>
        </div>
      </section>

      {/* UNIFORM-COLOUR 3-TIER PACKAGES */}
      <section id="packages" className="bg-[#FFFFFF] py-14 sm:py-18">
        <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-section-fluid font-display font-medium tracking-tight text-[#0E2821]">
              STRUCTURED PACKAGES TAILORED TO YOUR PROPERTY.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#173F35]">
              Scope and terms are customised per asset category and owner requirements.
            </p>
          </div>

          <StaggerGrid stagger={0.07} className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {PROPERTY_MANAGEMENT_PACKAGES.map((pkg) => {
              const showAll = expandedPkgId === pkg.id;
              const visibleInclusions = showAll ? pkg.inclusions : pkg.inclusions.slice(0, 4);
              const hasMore = pkg.inclusions.length > 4;
              return (
                <div
                  key={pkg.id}
                  className="flex h-full flex-col justify-between border border-[#265E50] bg-[#0E2821] p-6 text-[#FFFFFF] transition-transform duration-200 active:scale-[0.985] sm:p-7"
                >
                  <div>
                    <h3 className="font-display text-2xl font-medium">{pkg.name}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#C2D6CD]">{pkg.tagline}</p>

                    <ul className="mt-5 space-y-2 border-t border-[#265E50] pt-4">
                      {visibleInclusions.map((inc) => (
                        <li key={inc} className="flex items-start gap-2 text-xs sm:text-sm">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C2D6CD]" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>

                    {hasMore && (
                      <button
                        type="button"
                        onClick={() => setExpandedPkgId(showAll ? null : pkg.id)}
                        className="mt-3 font-mono-tech text-[10px] tracking-[0.14em] text-[#E8CFA9] uppercase underline-offset-4 hover:underline"
                      >
                        {showAll
                          ? 'Show fewer'
                          : `+ ${pkg.inclusions.length - 4} more inclusions`}
                      </button>
                    )}
                  </div>

                  <Link
                    to={`/contact?tab=property-management&package=${encodeURIComponent(pkg.name)}`}
                    onClick={() =>
                      trackEvent('package_select', { label: pkg.name, location: 'pm-packages' })
                    }
                    className="mt-6 inline-flex w-full items-center justify-between border border-[#FFFFFF] bg-[#FFFFFF] px-4 py-3 text-xs font-semibold tracking-[0.16em] text-[#0E2821] uppercase transition-colors hover:bg-[#173F35] hover:text-[#FFFFFF]"
                  >
                    <span>{pkg.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      <SeoFaqBand heading="FREQUENTLY ASKED QUESTIONS." items={PM_FAQS} theme="botanical" />
    </div>
  );
};
