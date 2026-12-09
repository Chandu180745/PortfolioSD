import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Download,
  ShieldCheck,
} from 'lucide-react';
import { ArchitecturalTicker } from '@/components/animations/ArchitecturalTicker';
import { KineticScrollBand } from '@/components/animations/KineticScrollBand';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { BRAND_DATA } from '@/data/brand';
import { ARCHITECTURAL_IMAGES } from '@/assets/images';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

const ABOUT_LENSES = [
  {
    id: 'identity',
    label: 'Identity',
    title: 'Sole Proprietorship · Hyderabad',
    body: BRAND_DATA.about.positioningSummary,
  },
  {
    id: 'management',
    label: 'Primary Practice',
    title: 'Supervised Property Management',
    body: 'End-to-end residential, commercial, and industrial oversight covering inspections, tenant administration, maintenance approvals, and remote coordination.',
  },
  {
    id: 'consultancy',
    label: 'Advisory Scope',
    title: 'Real Estate Consultancy',
    body: 'Requirement-based property shortlisting, site visits, buying/selling coordination, and transparent market evaluation across Hyderabad.',
  },
] as const;

export const AboutPage: React.FC = () => {
  useDocumentMeta({
    title: 'About SD Consulting | Supervised Property Stewardship — Hyderabad',
    description:
      'Learn about SD Consulting in Hyderabad—a trusted property management & consultancy sole proprietorship offering tension-free ownership through security, transparency, and end-to-end care.',
    canonicalPath: '/about',
    keywords:
      'About SD Consulting Hyderabad, Hassle Free Property Management, Tension Free Property Ownership, Transparent Asset Stewardship Telangana',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About SD Consulting', path: '/about' },
    ],
    schemaType: 'AboutPage',
  });

  const reducedMotion = useReducedMotion();
  const [activeLensIdx, setActiveLensIdx] = useState<number>(0);
  const [activeDiffIdx, setActiveDiffIdx] = useState<number>(0);

  const activeDiff = BRAND_DATA.differentiators[activeDiffIdx] ?? BRAND_DATA.differentiators[0];

  const stepPrinciple = (delta: number) => {
    setActiveDiffIdx(
      (prev) => (prev + delta + BRAND_DATA.differentiators.length) % BRAND_DATA.differentiators.length
    );
  };

  const dossierUrl = `${import.meta.env.BASE_URL}SD-Consulting-Company-Dossier.pdf?v=20261209r2`;
  const activeLens = ABOUT_LENSES[activeLensIdx] ?? ABOUT_LENSES[0];

  return (
    <div className="bg-[#FFFFFF] text-[#0E2821]">
      {/* CREATIVE ARCHITECTURAL OPENING: STRUCTURED STEWARDSHIP FOR MODERN OWNERSHIP */}
      <section className="relative overflow-hidden border-b border-[#265E50] bg-[#0B1410] pt-28 pb-16 text-[#F4F0E6] sm:pt-36 sm:pb-22">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 18% 24%, rgba(23, 63, 53, 0.52) 0%, transparent 52%), radial-gradient(circle at 86% 76%, rgba(38, 94, 80, 0.25) 0%, transparent 48%)',
          }}
        />

        <div className="relative mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left 6 Columns: Kinetic Display Title & Interactive Accordion Focus Stack */}
            <div className="space-y-8 lg:col-span-6">
              <motion.h1
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-[clamp(1.5rem,5.1vw,2.6rem)] leading-[1.08] font-medium tracking-tight whitespace-nowrap text-[#F4F0E6] md:text-[clamp(2rem,4.6vw,3.2rem)] lg:text-[clamp(1.85rem,2.9vw,3.15rem)]"
              >
                OWNERSHIP, <span className="text-[#A77B4F]">REDEFINED</span>
              </motion.h1>

              {/* Mobile Interactive Lens Switcher (< md) */}
              <div className="space-y-3 md:hidden">
                <div className="grid grid-cols-3 gap-1.5">
                  {ABOUT_LENSES.map((lens, idx) => {
                    const active = idx === activeLensIdx;
                    return (
                      <button
                        key={lens.id}
                        type="button"
                        onClick={() => setActiveLensIdx(idx)}
                        className={cn(
                          'relative overflow-hidden border px-2 py-2 font-mono-tech text-[9px] font-semibold tracking-[0.1em] uppercase transition-colors',
                          active
                            ? 'border-[#FFFFFF] text-[#0E2821]'
                            : 'border-[#265E50] bg-[#101C17]/70 text-[#C2D6CD]'
                        )}
                      >
                        {active && (
                          <motion.span
                            layoutId="about-lens-mobile"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 bg-[#FFFFFF]"
                          />
                        )}
                        <span className="relative z-10">{lens.label}</span>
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
                    transition={{ duration: 0.22 }}
                    className="border border-[#265E50] bg-[#101C17]/90 p-4"
                  >
                    <p className="font-mono-tech text-[9px] tracking-[0.16em] text-[#E8CFA9] uppercase">
                      {activeLens.title}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#EBF2EE]">
                      {activeLens.body}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="hidden divide-y divide-[#265E50] border-y border-[#265E50] md:block">
                {ABOUT_LENSES.map((lens, idx) => {
                  const active = idx === activeLensIdx;
                  return (
                    <button
                      key={lens.id}
                      type="button"
                      onClick={() => setActiveLensIdx(idx)}
                      className={cn(
                        'w-full py-4 text-left transition-colors',
                        active ? 'bg-[#101C17]/80 px-4' : 'px-2 hover:bg-[#101C17]/40'
                      )}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={cn(
                            'font-display text-xl font-medium transition-colors sm:text-2xl',
                            active ? 'text-[#FFFFFF]' : 'text-[#C2D6CD]'
                          )}
                        >
                          {lens.label}
                        </span>
                        <span
                          className={cn(
                            'h-2 w-2 rounded-full transition-colors',
                            active ? 'bg-[#FFFFFF]' : 'bg-[#265E50]'
                          )}
                        />
                      </div>

                      <AnimatePresence initial={false}>
                        {active && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <p className="mt-2 font-mono-tech text-[10px] tracking-[0.16em] text-[#C2D6CD] uppercase">
                              {lens.title}
                            </p>
                            <p className="mt-1.5 text-sm leading-relaxed text-[#EBF2EE]">
                              {lens.body}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right 6 Columns: Layered Architectural Dual-Plate Visual Composition */}
            <div className="relative pb-6 lg:col-span-6 lg:pb-10">
              <div className="relative border border-[#265E50] bg-[#101C17] p-2.5 sm:p-3">
                <div className="relative aspect-[5/4] overflow-hidden bg-[#0E2821]">
                  <motion.img
                    initial={reducedMotion ? false : { scale: 1.05, opacity: 0.85 }}
                    animate={{ scale: 1, opacity: 0.94 }}
                    transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                    src={ARCHITECTURAL_IMAGES.aboutStewardship.src}
                    alt={ARCHITECTURAL_IMAGES.aboutStewardship.alt}
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1410]/80 via-transparent to-transparent" />
                </div>
              </div>

              {/* Overlapping Architectural Inset Plate + Brand Seal */}
              <div className="relative z-10 mx-4 -mt-12 grid grid-cols-12 items-center gap-3 border border-[#265E50] bg-[#0B1410] p-3 shadow-[0_22px_50px_rgba(0,0,0,0.65)] sm:mx-6 sm:-mt-14">
                <div className="col-span-4 aspect-[4/3] overflow-hidden border border-[#265E50]">
                  <img
                    src={ARCHITECTURAL_IMAGES.aboutInset.src}
                    alt={ARCHITECTURAL_IMAGES.aboutInset.alt}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="col-span-8 flex flex-col justify-between gap-1.5 px-1">
                  <BrandLogo variant="wordmark" tone="light" size="sm" />
                  <p className="text-xs leading-snug text-[#C2D6CD]">
                    Trusted start-to-end care for residential, commercial &amp; land holdings.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ArchitecturalTicker
        theme="dark"
        items={[
          'HASSLE-FREE END-TO-END CARE',
          'RENT & DEPOSIT HANDLING',
          'SECURITY & COMPLETE TRUST',
          'RECONCILED STATEMENTS',
          'TENSION-FREE OWNERSHIP',
        ]}
      />

      {/* EIGHT PRINCIPLES GUIDING EVERY ENGAGEMENT */}
      <section className="relative overflow-hidden border-b border-[#265E50] bg-[#0E2821] py-14 text-[#FFFFFF] sm:py-20">
        <KineticScrollBand className="relative mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-section-fluid font-display font-medium tracking-tight text-[#FFFFFF]">
              EIGHT PRINCIPLES GUIDING EVERY ENGAGEMENT.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#C2D6CD] sm:text-base">
              Select a principle to inspect how security, trust, and hassle-free execution shape our
              practice.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4 xl:grid-cols-8">
            {BRAND_DATA.differentiators.map((diff, idx) => {
              const active = idx === activeDiffIdx;
              return (
                <button
                  key={diff.title}
                  type="button"
                  onClick={() => setActiveDiffIdx(idx)}
                  className={cn(
                    'relative overflow-hidden border px-3 py-3 text-left font-mono-tech text-[10px] tracking-[0.12em] uppercase transition-colors active:scale-[0.98]',
                    active
                      ? 'border-[#FFFFFF] font-semibold text-[#0E2821]'
                      : 'border-[#265E50] bg-[#173F35]/60 text-[#FFFFFF] hover:border-[#FFFFFF]'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="about-diff-active"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 bg-[#FFFFFF]"
                    />
                  )}
                  <span className="relative z-10 line-clamp-2">{diff.title}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeDiff.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 grid grid-cols-1 border border-[#265E50] lg:grid-cols-12"
            >
              <div className="flex flex-col justify-between bg-[#FFFFFF] p-7 text-[#0E2821] sm:p-9 lg:col-span-5">
                <h3 className="font-display text-3xl font-medium text-[#0E2821] sm:text-4xl">
                  {activeDiff.title}
                </h3>

                <div className="mt-8 flex items-center justify-between gap-3 border-t border-[#173F35]/20 pt-5">
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => stepPrinciple(-1)}
                      aria-label="Previous principle"
                      className="flex h-10 w-10 items-center justify-center border border-[#173F35] bg-[#FFFFFF] text-[#0E2821] transition-colors active:scale-95 hover:bg-[#173F35] hover:text-[#FFFFFF]"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepPrinciple(1)}
                      aria-label="Next principle"
                      className="flex h-10 w-10 items-center justify-center border border-[#173F35] bg-[#FFFFFF] text-[#0E2821] transition-colors active:scale-95 hover:bg-[#173F35] hover:text-[#FFFFFF]"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                  <span className="font-mono-tech text-[11px] font-semibold tracking-[0.16em] text-[#173F35]">
                    {activeDiff.code} / 0{BRAND_DATA.differentiators.length}
                  </span>
                </div>
              </div>

              <div className="flex flex-col justify-between bg-[#173F35] p-7 text-[#FFFFFF] sm:p-10 lg:col-span-7">
                <p className="text-xl leading-relaxed font-light text-[#FFFFFF] sm:text-2xl">
                  {activeDiff.description}
                </p>

                <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#265E50] pt-6 sm:grid-cols-2">
                  <div className="border border-[#265E50] bg-[#0E2821]/70 p-4">
                    <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#C2D6CD] uppercase">
                      Security &amp; Trust
                    </p>
                    <p className="mt-1.5 text-xs text-[#EBF2EE]">
                      Simply register your property near SD Consulting—we handle rents, deposits,
                      tenants, and upkeep cleanly so you stay tension-free.
                    </p>
                  </div>
                  <div className="border border-[#265E50] bg-[#0E2821]/70 p-4">
                    <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#C2D6CD] uppercase">
                      Operational Standard
                    </p>
                    <p className="mt-1.5 text-xs text-[#EBF2EE]">
                      Backed by a clear signed agreement, transparent monthly statements, and
                      manual staff supervision.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </KineticScrollBand>
      </section>

      {/* STANDALONE SD CONSULTING COMPANY DOSSIER BOX */}
      <section
        id="company-dossier"
        className="border-b border-[#173F35]/20 bg-[#F4F0E6] py-12 text-[#0E2821] sm:py-16"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden border border-[#265E50] bg-[#0B1410] p-7 text-[#F4F0E6] shadow-[0_22px_56px_rgba(14,40,33,0.16)] sm:p-10">
            <div className="flex items-center justify-between border-b border-[#265E50] pb-4">
              <BrandLogo variant="wordmark" tone="light" size="sm" />
              <span className="border border-[#265E50] bg-[#173F35] px-2.5 py-0.5 font-mono-tech text-[9px] tracking-[0.18em] text-[#FFFFFF] uppercase">
                Complete Dossier · PDF
              </span>
            </div>

            <h2 className="mt-6 font-display text-3xl font-medium text-[#FFFFFF]">
              SD Consulting Company Dossier
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#C2D6CD]">
              Open in your browser or save a printable copy detailing how SD Consulting supervises
              residential, commercial, industrial, and land mandates.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={dossierUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 border border-[#265E50] bg-[#A77B4F] px-5 py-3 text-xs font-semibold tracking-[0.16em] text-[#081612] uppercase transition-colors hover:border-[#FFFFFF] hover:bg-[#FFFFFF]"
              >
                <span>Know More · View Dossier</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={dossierUrl}
                download="SD-Consulting-Company-Dossier.pdf"
                className="inline-flex items-center justify-center gap-2 border border-[#265E50] bg-[#173F35] px-5 py-3 text-xs font-semibold tracking-[0.16em] text-[#FFFFFF] uppercase transition-colors hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0E2821]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Save PDF</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CREATIVE & MINIMALISTIC: CLEAR EXPECTATIONS FROM DAY ONE (4 Points Only, Zero Numbering) */}
      <section id="disclosures" className="bg-[#EBF2EE] py-14 text-[#0E2821] sm:py-20">
        <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-3xl leading-[1.08] font-medium tracking-tight text-[#0E2821] sm:text-4xl">
                Clear Expectations From Day One
              </h2>
            </div>

            <div className="grid grid-cols-1 border border-[#173F35] bg-[#FFFFFF] sm:grid-cols-2 lg:col-span-8">
              {BRAND_DATA.about.disclosures.map((item) => (
                <div
                  key={item}
                  className="flex flex-col justify-between gap-4 border-b border-[#173F35]/20 p-6 transition-colors hover:bg-[#F4F8F6] sm:border-r sm:last:border-b-0 sm:[&:nth-last-child(-n+2)]:border-b-0 sm:[&:nth-child(2n)]:border-r-0 sm:p-7"
                >
                  <ShieldCheck className="h-4 w-4 text-[#173F35]" />
                  <p className="text-sm leading-relaxed text-[#0E2821]">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
