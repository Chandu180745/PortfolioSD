import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, X } from 'lucide-react';
import { StaggerGrid } from '@/components/animations/StaggerGrid';
import { SeoFaqBand, type SeoFaqItem } from '@/components/sections/SeoFaqBand';
import {
  CONSULTANCY_ASSET_PRACTICES,
  CONSULTANCY_CORE_DIVISIONS,
  CONSULTANCY_HERO,
  CONSULTANCY_PROCESS_STEPS,
} from '@/data/realEstateConsultancy';
import { ARCHITECTURAL_IMAGES } from '@/assets/images';
import { cn } from '@/lib/utils';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import type { ArchitecturalImageKey } from '@/types';

const CONSULTANCY_FAQS: readonly SeoFaqItem[] = [
  {
    question: 'What does SD Consulting cover under Real Estate Consultancy?',
    answer:
      'Advisory covers requirement-led buying support, owner-side selling coordination, rental consultancy, and accompanied site evaluations.',
  },
  {
    question: 'Which property categories are covered?',
    answer:
      'Apartments, villas, independent houses, offices, retail units, warehouses, industrial premises, and open plots.',
  },
  {
    question: 'Can overseas NRI buyers or sellers coordinate remotely?',
    answer:
      'Yes, through curated shortlists, video walkthroughs, and cross-time-zone coordination.',
  },
  {
    question: 'How is Consultancy different from legal or financial advice?',
    answer:
      'SD Consulting provides practical evaluation and transaction coordination without substituting independent legal or tax counsel.',
  },
];

const DIVISION_IMAGES: Record<string, ArchitecturalImageKey> = {
  buying: 'consultBuying',
  selling: 'consultSelling',
  'rental-owners': 'consultLeaseOwner',
  'rental-tenants': 'consultLeaseTenant',
};

export const RealEstateConsultancyPage: React.FC = () => {
  useDocumentMeta({
    title: 'Real Estate Consultancy in Hyderabad | Buying, Selling & Leasing — SD Consulting',
    description:
      'Structured property buying advisory, selling coordination, rental consultancy, and NRI transaction guidance across residential, commercial, industrial, and land assets in Hyderabad.',
    canonicalPath: '/real-estate-consultancy',
    keywords:
      'Real Estate Consultancy Hyderabad, Property Buying Advisor Hyderabad, Hyderabad Villa Flat Shortlisting, Commercial Leasing Consultancy, Land Parcel Advisory',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Real Estate Consultancy', path: '/real-estate-consultancy' },
    ],
    schemaType: 'ServicePage',
    faqs: CONSULTANCY_FAQS,
  });

  const [activeDivisionIdx, setActiveDivisionIdx] = useState(0);
  const [mobileModalDivisionId, setMobileModalDivisionId] = useState<string | null>(null);
  const [activeProcessIdx, setActiveProcessIdx] = useState(0);

  const activeDivision = CONSULTANCY_CORE_DIVISIONS[activeDivisionIdx] ?? CONSULTANCY_CORE_DIVISIONS[0];
  const mobileModalDivision =
    CONSULTANCY_CORE_DIVISIONS.find((div) => div.id === mobileModalDivisionId) ?? null;
  const divisionImage = ARCHITECTURAL_IMAGES[DIVISION_IMAGES[activeDivision.id] ?? 'consultBuying'];
  const activeStep = CONSULTANCY_PROCESS_STEPS[activeProcessIdx] ?? CONSULTANCY_PROCESS_STEPS[0];

  useEffect(() => {
    if (!mobileModalDivisionId) {
      document.body.style.overflow = '';
      return;
    }
    if (typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileModalDivisionId]);

  return (
    <div className="bg-[#FFFFFF] text-[#0E2821]">
      {/* 1. CLEAN ARCHITECTURAL HERO (Desktop & Mobile Responsive) */}
      <section className="relative overflow-hidden border-b border-[#265E50] bg-[#081612] pt-28 pb-14 text-[#FFFFFF] sm:pt-36 sm:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 20% 25%, rgba(23, 63, 53, 0.45) 0%, transparent 52%)',
          }}
        />
        <div className="relative mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <h1 className="text-page-hero-fluid font-display font-medium tracking-tight text-[#FFFFFF]">
                {CONSULTANCY_HERO.headline}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#D8E7E0]">
                {CONSULTANCY_HERO.introduction}
              </p>
            </div>

            {/* Balanced Dual-Image Composition */}
            <div className="grid grid-cols-2 gap-3 lg:col-span-6">
              <div className="overflow-hidden border border-[#265E50] bg-[#0D231C]">
                <img
                  src={ARCHITECTURAL_IMAGES.consultHero1.src}
                  alt={ARCHITECTURAL_IMAGES.consultHero1.alt}
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="mt-6 overflow-hidden border border-[#265E50] bg-[#0D231C] sm:mt-8">
                <img
                  src={ARCHITECTURAL_IMAGES.consultHero2.src}
                  alt={ARCHITECTURAL_IMAGES.consultHero2.alt}
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BUYING, SELLING & RENTAL ADVISORY SWITCHER */}
      <section
        id="advisory-stage"
        className="border-b border-[#173F35]/20 bg-[#F4F0E6] py-14 sm:py-20"
      >
        <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-section-fluid font-display font-medium tracking-tight text-[#0E2821]">
              BUYING, SELLING &amp; RENTAL CONSULTANCY.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#173F35]">
              Select an advisory division to inspect key steps, walkthrough support, and deliverables.
            </p>
          </div>

          {/* MOBILE-EXCLUSIVE INTERACTIVE TYPE CARDS (Info Opens in Pop-Up Modal on Click) */}
          <StaggerGrid stagger={0.06} className="mt-6 grid grid-cols-1 gap-3.5 md:hidden">
            {CONSULTANCY_CORE_DIVISIONS.map((div) => {
              const img = ARCHITECTURAL_IMAGES[DIVISION_IMAGES[div.id] ?? 'consultBuying'];
              return (
                <button
                  key={div.id}
                  type="button"
                  onClick={() => setMobileModalDivisionId(div.id)}
                  className="group h-full w-full overflow-hidden border border-[#173F35] bg-[#FFFFFF] text-left transition-all duration-200 active:scale-[0.98]"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0E2821]">
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#081612]/80 via-[#081612]/20 to-transparent" />
                    <span className="absolute bottom-2.5 left-3.5 border border-[#FFFFFF] bg-[#FFFFFF] px-2.5 py-0.5 font-mono-tech text-[9px] font-semibold tracking-[0.16em] text-[#0E2821] uppercase">
                      Tap to View Scope
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3 p-4">
                    <div>
                      <h3 className="font-display text-xl font-medium text-[#0E2821]">
                        {div.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#173F35]">
                        {div.description}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#173F35]" />
                  </div>
                </button>
              );
            })}
          </StaggerGrid>

          {typeof document !== 'undefined' &&
            createPortal(
              <AnimatePresence>
                {mobileModalDivision && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="fixed inset-0 z-[120] flex items-end justify-center bg-[#081612]/82 px-3 pt-10 pb-3 backdrop-blur-sm sm:items-center sm:px-4 sm:py-8 md:hidden"
                    onClick={() => setMobileModalDivisionId(null)}
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 42, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 36, scale: 0.98 }}
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      role="dialog"
                      aria-modal="true"
                      aria-label={mobileModalDivision.title}
                      onClick={(e) => e.stopPropagation()}
                      className="relative flex max-h-[calc(100dvh-3.5rem)] w-full max-w-lg flex-col overflow-hidden border border-[#FFFFFF]/25 bg-[#FFFFFF] shadow-[0_28px_80px_rgba(0,0,0,0.65)]"
                    >
                      {/* Fixed Top Header with Close Button */}
                      <div className="flex items-start justify-between gap-3 border-b border-[#173F35]/20 bg-[#0E2821] px-5 py-4 text-[#FFFFFF]">
                        <div>
                          <p className="font-mono-tech text-[9px] font-semibold tracking-[0.18em] text-[#C2D6CD] uppercase">
                            Consultancy Scope
                          </p>
                          <h3 className="mt-1 font-display text-xl font-medium leading-snug text-[#FFFFFF]">
                            {mobileModalDivision.title}
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => setMobileModalDivisionId(null)}
                          aria-label="Close consultancy popup"
                          className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#FFFFFF]/40 bg-[#173F35] text-[#FFFFFF] transition-colors hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0E2821]"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>

                      {/* Scrollable Pop-up Content */}
                      <div
                        style={{ WebkitOverflowScrolling: 'touch' }}
                        className="flex-1 touch-pan-y overflow-y-auto overscroll-contain p-5"
                      >
                        <div className="overflow-hidden border border-[#173F35] bg-[#0E2821]">
                          <img
                            src={
                              ARCHITECTURAL_IMAGES[
                                DIVISION_IMAGES[mobileModalDivision.id] ?? 'consultBuying'
                              ].src
                            }
                            alt={
                              ARCHITECTURAL_IMAGES[
                                DIVISION_IMAGES[mobileModalDivision.id] ?? 'consultBuying'
                              ].alt
                            }
                            className="aspect-[16/9] w-full object-cover"
                          />
                        </div>

                        <p className="mt-4 text-xs leading-relaxed text-[#173F35]">
                          {mobileModalDivision.description}
                        </p>

                        <p className="mt-4 font-mono-tech text-[9px] font-semibold tracking-[0.18em] text-[#173F35] uppercase">
                          Included Support &amp; Deliverables
                        </p>
                        <ul className="mt-2.5 space-y-2">
                          {mobileModalDivision.services.map((srv) => (
                            <li
                              key={srv}
                              className="flex items-start gap-2.5 border border-[#173F35]/15 bg-[#F4F8F6] px-3 py-2 text-xs text-[#0E2821]"
                            >
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#173F35]" />
                              <span>{srv}</span>
                            </li>
                          ))}
                        </ul>

                        {mobileModalDivision.note && (
                          <p className="mt-4 border-l-2 border-[#173F35] bg-[#F4F8F6] px-3.5 py-2.5 text-[11px] leading-relaxed text-[#173F35]">
                            {mobileModalDivision.note}
                          </p>
                        )}
                      </div>

                      {/* Sticky Bottom Action + Close Bar */}
                      <div className="flex flex-col gap-2 border-t border-[#173F35]/20 bg-[#F4F8F6] p-4">
                        <Link
                          to={`/contact?tab=consultancy&purpose=${encodeURIComponent(
                            mobileModalDivision.title
                          )}`}
                          onClick={() => setMobileModalDivisionId(null)}
                          className="inline-flex w-full items-center justify-between border border-[#173F35] bg-[#173F35] px-4 py-3 text-xs font-semibold tracking-[0.16em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#0E2821]"
                        >
                          <span>Enquire Now</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => setMobileModalDivisionId(null)}
                          className="w-full border border-[#173F35] bg-[#FFFFFF] px-4 py-2.5 text-[11px] font-semibold tracking-[0.16em] text-[#173F35] uppercase"
                        >
                          Close
                        </button>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>,
              document.body
            )}

          {/* DESKTOP ADAPTIVE PANEL */}
          <div className="mt-7 hidden flex-wrap gap-2 md:flex">
            {CONSULTANCY_CORE_DIVISIONS.map((div, idx) => {
              const active = idx === activeDivisionIdx;
              return (
                <button
                  key={div.id}
                  type="button"
                  onClick={() => setActiveDivisionIdx(idx)}
                  className={cn(
                    'border px-4 py-2.5 font-mono-tech text-[10px] font-medium tracking-[0.14em] uppercase transition-colors sm:text-[11px]',
                    active
                      ? 'border-[#173F35] bg-[#173F35] text-[#FFFFFF]'
                      : 'border-[#173F35] bg-[#FFFFFF] text-[#173F35] hover:bg-[#EBF2EE]'
                  )}
                >
                  {div.title}
                </button>
              );
            })}
          </div>

          <div className="hidden md:block">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDivision.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
                className="mt-6 grid grid-cols-1 border border-[#173F35] bg-[#FFFFFF] lg:grid-cols-12"
              >
                <div className="flex flex-col justify-between bg-[#0E2821] p-6 text-[#FFFFFF] sm:p-8 lg:col-span-5">
                  <div>
                    <div className="overflow-hidden border border-[#265E50]">
                      <img
                        src={divisionImage.src}
                        alt={divisionImage.alt}
                        className="aspect-[16/9] w-full object-cover"
                      />
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-medium sm:text-3xl">
                      {activeDivision.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#D8E7E0]">
                      {activeDivision.description}
                    </p>
                  </div>

                  <Link
                    to={`/contact?tab=consultancy&purpose=${encodeURIComponent(activeDivision.title)}`}
                    className="mt-6 inline-flex w-full items-center justify-between border border-[#FFFFFF] bg-[#FFFFFF] px-4 py-3 text-xs font-semibold tracking-[0.16em] text-[#0E2821] uppercase transition-colors hover:bg-[#173F35] hover:text-[#FFFFFF]"
                  >
                    <span>Enquire Now</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="p-6 sm:p-8 lg:col-span-7">
                  <p className="font-mono-tech text-[10px] font-semibold tracking-[0.18em] text-[#173F35] uppercase">
                    Included Support &amp; Deliverables
                  </p>
                  <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {activeDivision.services.map((srv) => (
                      <li
                        key={srv}
                        className="flex items-start gap-2.5 border border-[#173F35]/20 bg-[#F4F8F6] px-3.5 py-2.5 text-xs text-[#0E2821] sm:text-sm"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#173F35]" />
                        <span>{srv}</span>
                      </li>
                    ))}
                  </ul>

                  {activeDivision.note && (
                    <p className="mt-5 border-l-2 border-[#173F35] bg-[#F4F8F6] px-4 py-3 text-xs text-[#173F35]">
                      {activeDivision.note}
                    </p>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 3. ASSET SECTOR PRACTICE VISUAL GRID (Responsive 4-Column Cards) */}
      <section
        id="sector-practice"
        className="border-b border-[#265E50] bg-[#0D1E18] py-14 text-[#FFFFFF] sm:py-20"
      >
        <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-section-fluid font-display font-medium tracking-tight text-[#FFFFFF]">
              RESIDENTIAL, COMMERCIAL, INDUSTRIAL &amp; LAND CONSULTANCY.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#C2D6CD]">
              Advisory coverage spans apartments, villas, commercial floors, warehouses, and land
              parcels across Hyderabad.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CONSULTANCY_ASSET_PRACTICES.map((practice) => {
              const img = ARCHITECTURAL_IMAGES[practice.imageKey];
              return (
                <article
                  key={practice.id}
                  id={practice.id}
                  className="flex flex-col justify-between border border-[#265E50] bg-[#081612]"
                >
                  <div>
                    <div className="overflow-hidden border-b border-[#265E50]">
                      <img
                        src={img.src}
                        alt={img.alt}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover"
                      />
                    </div>

                    <div className="p-5">
                      <h3 className="font-display text-2xl font-medium text-[#FFFFFF]">
                        {practice.title}
                      </h3>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {practice.propertyTypes.slice(0, 4).map((type) => (
                          <span
                            key={type}
                            className="border border-[#265E50] bg-[#0D1E18] px-2 py-0.5 text-[10px] text-[#D8E7E0]"
                          >
                            {type}
                          </span>
                        ))}
                      </div>

                      <ul className="mt-4 space-y-1.5 border-t border-[#265E50]/70 pt-3">
                        {practice.services.slice(0, 5).map((srv) => (
                          <li key={srv} className="flex items-start gap-2 text-xs text-[#EBF2EE]">
                            <Check className="mt-0.5 h-3 w-3 shrink-0 text-[#C2D6CD]" />
                            <span>{srv}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-5 pb-5">
                    <Link
                      to={`/contact?tab=consultancy&category=${encodeURIComponent(practice.title)}`}
                      className="inline-flex w-full items-center justify-between border border-[#FFFFFF] bg-[#FFFFFF] px-4 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#0E2821] uppercase transition-colors hover:bg-[#173F35] hover:text-[#FFFFFF]"
                    >
                      <span>Enquire</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. CLEAN 6-STAGE CONSULTANCY WORKFLOW (Mobile & Desktop) */}
      <section id="consultancy-process" className="bg-[#FFFFFF] py-14 text-[#0E2821] sm:py-18">
        <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-section-fluid font-display font-medium tracking-tight text-[#0E2821]">
              SIX METHODICAL STAGES FROM REQUIREMENT TO COORDINATION.
            </h2>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
            {CONSULTANCY_PROCESS_STEPS.map((item, idx) => {
              const active = idx === activeProcessIdx;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveProcessIdx(idx)}
                  className={cn(
                    'relative overflow-hidden border p-4 text-left transition-colors active:scale-[0.98]',
                    active
                      ? 'border-[#173F35] text-[#FFFFFF]'
                      : 'border-[#173F35]/25 bg-[#F4F8F6] text-[#0E2821] hover:border-[#173F35]'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="consultancy-process-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 bg-[#173F35]"
                    />
                  )}
                  <span
                    className={cn(
                      'relative z-10 block font-mono-tech text-[9px] font-semibold tracking-[0.16em]',
                      active ? 'text-[#E8CFA9]' : 'text-[#A77B4F]'
                    )}
                  >
                    {item.step}
                  </span>
                  <p className="relative z-10 mt-1 font-mono-tech text-[11px] font-semibold tracking-[0.14em] uppercase">
                    {item.title}
                  </p>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep.step}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 flex flex-col items-start justify-between gap-4 border border-[#173F35] bg-[#F4F8F6] p-6 sm:flex-row sm:items-center"
            >
              <div>
                <span className="font-mono-tech text-[10px] font-semibold tracking-[0.16em] text-[#A77B4F] uppercase">
                  Stage {activeStep.step} / 0{CONSULTANCY_PROCESS_STEPS.length}
                </span>
                <h3 className="mt-1 font-display text-2xl font-medium text-[#0E2821]">
                  {activeStep.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#173F35]">
                  {activeStep.description}
                </p>
              </div>

              <Link
                to="/contact?tab=consultancy"
                className="inline-flex w-full shrink-0 items-center justify-center gap-2 border border-[#173F35] bg-[#173F35] px-5 py-3 text-xs font-semibold tracking-[0.16em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#FFFFFF] hover:text-[#173F35] sm:w-auto"
              >
                <span>Discuss Requirements</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <SeoFaqBand heading="FREQUENTLY ASKED QUESTIONS" items={CONSULTANCY_FAQS} theme="light" />
    </div>
  );
};
