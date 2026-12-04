import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownRight, Check, Info } from 'lucide-react';
import { SectionHeader } from '@/components/sections/SectionHeader';
import { RevealText } from '@/components/animations/RevealText';
import { ActionButton } from '@/components/animations/ActionButton';
import { StaggerGrid } from '@/components/animations/StaggerGrid';
import { KineticScrollBand } from '@/components/animations/KineticScrollBand';
import { ConsultancyAdvisoryStage } from '@/components/services/ConsultancyAdvisoryStage';
import { ConsultancyComparisonPreview } from '@/components/services/ConsultancyComparisonPreview';
import { ConsultancyProcessTimeline } from '@/components/process/ConsultancyProcessTimeline';
import {
  CONSULTANCY_ASSET_PRACTICES,
  CONSULTANCY_EXECUTION_PILLARS,
  CONSULTANCY_HERO,
  INVESTMENT_GUIDANCE,
} from '@/data/realEstateConsultancy';
import { ARCHITECTURAL_IMAGES } from '@/assets/images';
import { cn } from '@/lib/utils';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

const INACTIVE_BLADE_TONES = [
  'bg-[#FFFFFF] text-[#0E2821] border-[#173F35]/20',
  'bg-[#EBF2EE] text-[#0E2821] border-[#173F35]/25',
  'bg-[#173F35] text-[#FFFFFF] border-[#173F35]',
  'bg-[#D8E7E0] text-[#0E2821] border-[#173F35]/25',
] as const;

export const RealEstateConsultancyPage: React.FC = () => {
  useDocumentMeta({
    title: 'Real Estate Consultancy in Hyderabad | Buying, Selling & Leasing — SD Consulting',
    description:
      'Property buying consultancy, selling assistance, rental consultancy, investment guidance, and NRI transaction coordination across residential, commercial, industrial, and land requirements in Hyderabad.',
    canonicalPath: '/real-estate-consultancy',
  });

  const [activeSectorId, setActiveSectorId] = useState<string>(
    CONSULTANCY_ASSET_PRACTICES[0].id
  );
  const [activeInvestmentFactor, setActiveInvestmentFactor] = useState<string>(
    INVESTMENT_GUIDANCE.services[0]
  );

  return (
    <div className="bg-[#FFFFFF] text-[#0E2821]">
      {/* BESPOKE OPENING 03: Centered Architectural Exhibition Header + 4 Advisory Portal Cards */}
      <section className="relative overflow-hidden border-b border-[#173F35]/15 bg-gradient-to-b from-[#FFFFFF] via-[#F4F8F6] to-[#EBF2EE] pt-28 pb-14 sm:pt-36 sm:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 50% 0%, rgba(23, 63, 53, 0.08) 0%, transparent 58%)',
          }}
        />
        <div className="relative mx-auto max-w-[90rem] 2xl:max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-2 border-b border-[#173F35]/15 pb-3 font-mono-tech text-[10px] tracking-[0.18em] text-[#265E50] uppercase">
            <div className="flex items-center gap-2">
              <Link to="/" className="hover:text-[#0E2821]">
                Home
              </Link>
              <span>/</span>
              <span className="font-semibold text-[#0E2821]">Real Estate Consultancy</span>
            </div>
            <span>ADVISORY PRACTICE · HYDERABAD</span>
          </div>

          <div className="mx-auto max-w-4xl text-center">
            <RevealText
              as="h1"
              className="text-page-hero-fluid font-display font-medium tracking-tight text-[#0E2821]"
            >
              {CONSULTANCY_HERO.headline}
            </RevealText>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#173F35] sm:text-lg">
              {CONSULTANCY_HERO.introduction}
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <ActionButton
                label={CONSULTANCY_HERO.ctaLabel}
                to="/contact?tab=consultancy"
                variant="forest"
                trackingLocation="hero-consultancy"
              />
              <ActionButton
                label="Explore Property Categories"
                to="/property-categories"
                variant="outline-sage"
                trackingLocation="hero-consultancy"
              />
            </div>
          </div>

          {/* 4-Portal Advisory Bar Anchored Across Header Base */}
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                code: '01',
                title: 'Buying Advisory',
                href: '#advisory-stage',
                tone: 'border-[#173F35]/20 bg-[#FFFFFF] text-[#0E2821]',
              },
              {
                code: '02',
                title: 'Selling Coordination',
                href: '#advisory-stage',
                tone: 'border-[#173F35] bg-[#173F35] text-[#FFFFFF]',
              },
              {
                code: '03',
                title: 'Sector Practice',
                href: '#residential',
                tone: 'border-[#173F35]/20 bg-[#FFFFFF] text-[#0E2821]',
              },
              {
                code: '04',
                title: 'Investment Guidance',
                href: '#investment',
                tone: 'border-[#0E2821] bg-[#0E2821] text-[#FFFFFF]',
              },
            ].map((portal) => (
              <a
                key={portal.code}
                href={portal.href}
                className={cn(
                  'group flex items-center justify-between border p-5 transition-transform duration-200 hover:-translate-y-1',
                  portal.tone
                )}
              >
                <div>
                  <span className="font-mono-tech text-[10px] opacity-70">{portal.code}</span>
                  <p className="mt-1 font-display text-2xl font-medium">{portal.title}</p>
                </div>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 1. Interactive Advisory Stage (White Canvas) */}
      <section
        id="advisory-stage"
        className="border-b border-[#173F35]/15 bg-[#FFFFFF] py-16 sm:py-22"
      >
        <KineticScrollBand className="relative mx-auto max-w-[90rem] 2xl:max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="01"
            title="BUYING, SELLING & RENTAL CONSULTANCY."
            description="Select an advisory division to inspect how SD Consulting coordinates requirement definition, comparison, walkthroughs, and follow-up."
            theme="botanical"
            align="split"
          />

          <div className="mt-8">
            <ConsultancyAdvisoryStage />
          </div>
        </KineticScrollBand>
      </section>

      {/* 2. Kinetic Expanding Architectural Sector Blades */}
      <section className="border-b border-[#173F35]/15 bg-[#EBF2EE] py-16 sm:py-22">
        <KineticScrollBand className="relative mx-auto max-w-[90rem] 2xl:max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="02"
            title="RESIDENTIAL, COMMERCIAL, INDUSTRIAL & LAND CONSULTANCY."
            description="Select or hover any vertical architectural blade to expand its full blueprint, property classes covered, and consultancy deliverables."
            theme="botanical"
            align="split"
          />

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 xl:flex xl:flex-row">
            {CONSULTANCY_ASSET_PRACTICES.map((practice, idx) => {
              const img = ARCHITECTURAL_IMAGES[practice.imageKey];
              const isExpanded = activeSectorId === practice.id;
              const isDarkIdle = idx === 2;
              return (
                <motion.article
                  key={practice.id}
                  id={practice.id}
                  layout
                  onMouseEnter={() => setActiveSectorId(practice.id)}
                  onClick={() => setActiveSectorId(practice.id)}
                  transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                  className={cn(
                    'cursor-pointer overflow-hidden border transition-colors duration-300',
                    isExpanded
                      ? 'border-[#0E2821] bg-[#0E2821] text-[#FFFFFF] shadow-[0_22px_48px_rgba(14,40,33,0.22)] xl:flex-[2.15]'
                      : cn(INACTIVE_BLADE_TONES[idx % INACTIVE_BLADE_TONES.length], 'xl:flex-1')
                  )}
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#0E2821]">
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className={cn(
                        'h-full w-full object-cover transition-transform duration-700',
                        isExpanded ? 'scale-105 opacity-95' : 'opacity-80'
                      )}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0E2821]/85 via-[#0E2821]/25 to-transparent" />
                    <span className="absolute top-3 left-4 bg-[#FFFFFF] px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#0E2821] uppercase">
                      0{idx + 1}
                    </span>
                    <h3 className="absolute right-5 bottom-4 left-5 font-display text-2xl text-[#FFFFFF] sm:text-3xl">
                      {practice.title}
                    </h3>
                  </div>

                  <div className="space-y-4 p-6">
                    <div>
                      <p
                        className={cn(
                          'font-mono-tech text-[10px] font-semibold tracking-[0.2em] uppercase',
                          isExpanded || isDarkIdle ? 'text-[#C2D6CD]' : 'text-[#265E50]'
                        )}
                      >
                        Property Types Covered
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {practice.propertyTypes.map((type) => (
                          <span
                            key={type}
                            className={cn(
                              'border px-2.5 py-1 text-xs',
                              isExpanded || isDarkIdle
                                ? 'border-[#FFFFFF]/25 bg-[#173F35]/60 text-[#FFFFFF]'
                                : 'border-[#173F35]/20 bg-[#FFFFFF] text-[#0E2821]'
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
                          className="overflow-hidden border-t border-[#FFFFFF]/20 pt-4"
                        >
                          <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#C2D6CD] uppercase">
                            Consultancy Scope
                          </p>
                          <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {practice.services.map((srv) => (
                              <li key={srv} className="flex items-start gap-2 text-xs text-[#EBF2EE]">
                                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#C2D6CD]" />
                                <span>{srv}</span>
                              </li>
                            ))}
                          </ul>

                          {practice.note && (
                            <div className="mt-4 flex items-start gap-2.5 border-l-2 border-[#FFFFFF] bg-[#173F35] p-3 text-xs text-[#EBF2EE]">
                              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C2D6CD]" />
                              <p>{practice.note}</p>
                            </div>
                          )}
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

      {/* 3. Real Estate Investment Guidance Interactive Lens */}
      <section id="investment" className="border-b border-[#173F35]/15 bg-[#FFFFFF] py-16 sm:py-22">
        <KineticScrollBand className="mx-auto max-w-[90rem] 2xl:max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
              <SectionHeader
                index="03"
                title={INVESTMENT_GUIDANCE.headline}
                theme="botanical"
              />
              <div className="mt-7 border-l-2 border-[#173F35] bg-[#F4F8F6] p-5 text-sm leading-relaxed text-[#173F35]">
                <p className="font-mono-tech text-[10px] font-semibold tracking-[0.18em] text-[#0E2821] uppercase">
                  Important Advisory Boundary
                </p>
                <p className="mt-2">{INVESTMENT_GUIDANCE.disclaimer}</p>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeInvestmentFactor}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="mt-5 border border-[#0E2821] bg-[#0E2821] p-6 text-[#FFFFFF]"
                >
                  <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#C2D6CD] uppercase">
                    Selected Evaluation Dimension
                  </p>
                  <p className="mt-2 font-display text-2xl">{activeInvestmentFactor}</p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#EBF2EE]">
                    Evaluated strictly as property-related consultancy alongside your stated budget,
                    holding horizon, and locality objectives—never as guaranteed return projections.
                  </p>

                  {/* Qualitative 5-Axis Evaluation Polygon Visualizer */}
                  <div className="mt-5 border-t border-[#FFFFFF]/15 pt-4">
                    <div className="flex items-center justify-between text-[9px] font-mono-tech tracking-[0.16em] text-[#C2D6CD] uppercase">
                      <span>Qualitative Focus Compass</span>
                      <span>No Return Promises</span>
                    </div>
                    <svg
                      viewBox="0 0 220 130"
                      className="mt-2 h-32 w-full"
                      aria-hidden="true"
                    >
                      <polygon
                        points="110,16 172,50 150,114 70,114 48,50"
                        fill="none"
                        stroke="rgba(255,255,255,0.16)"
                        strokeWidth="1"
                      />
                      <polygon
                        points="110,38 148,58 134,98 86,98 72,58"
                        fill="none"
                        stroke="rgba(255,255,255,0.14)"
                        strokeWidth="1"
                      />
                      <motion.polygon
                        key={activeInvestmentFactor}
                        initial={{ opacity: 0.4, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4 }}
                        style={{ transformOrigin: '110px 68px' }}
                        points="110,24 162,54 140,104 78,100 58,52"
                        fill="rgba(194,214,205,0.22)"
                        stroke="#FFFFFF"
                        strokeWidth="1.5"
                      />
                      <text x="110" y="10" textAnchor="middle" fill="#FFFFFF" fontSize="7" fontFamily="monospace">
                        LOCATION FIT
                      </text>
                      <text x="180" y="50" textAnchor="start" fill="#C2D6CD" fontSize="7" fontFamily="monospace">
                        ACCESS
                      </text>
                      <text x="158" y="124" textAnchor="start" fill="#C2D6CD" fontSize="7" fontFamily="monospace">
                        TENANTABILITY
                      </text>
                      <text x="64" y="124" textAnchor="end" fill="#C2D6CD" fontSize="7" fontFamily="monospace">
                        DOCUMENTS
                      </text>
                      <text x="42" y="50" textAnchor="end" fill="#C2D6CD" fontSize="7" fontFamily="monospace">
                        HORIZON
                      </text>
                    </svg>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="lg:col-span-7">
              <StaggerGrid stagger={0.04} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {INVESTMENT_GUIDANCE.services.map((item, idx) => {
                  const active = activeInvestmentFactor === item;
                  return (
                    <motion.button
                      key={item}
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.985 }}
                      onClick={() => setActiveInvestmentFactor(item)}
                      className={cn(
                        'relative flex items-center gap-3 overflow-hidden border px-5 py-4 text-left transition-colors',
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
                      <span
                        className={cn(
                          'relative z-10 font-mono-tech text-xs font-semibold',
                          active ? 'text-[#C2D6CD]' : 'text-[#265E50]'
                        )}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="relative z-10 text-sm font-medium">{item}</span>
                    </motion.button>
                  );
                })}
              </StaggerGrid>
            </div>
          </div>
        </KineticScrollBand>
      </section>

      {/* 4. Asymmetric Execution Triptych + Shortlist Comparator */}
      <section className="border-b border-[#173F35]/15 bg-[#EBF2EE] py-16 sm:py-22">
        <KineticScrollBand className="mx-auto max-w-[90rem] 2xl:max-w-[100rem] space-y-10 px-4 sm:px-6 lg:px-8">
          <div>
            <SectionHeader
              index="04"
              title="SHORTLISTING, SITE VISITS, DOCUMENTATION & NRI SUPPORT."
              theme="botanical"
            />

            <StaggerGrid stagger={0.06} className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {CONSULTANCY_EXECUTION_PILLARS.map((pillar, idx) => {
                const surfaceClass =
                  idx === 0
                    ? 'bg-[#0E2821] text-[#FFFFFF] border-[#0E2821]'
                    : idx === 1
                      ? 'bg-[#173F35] text-[#FFFFFF] border-[#173F35]'
                      : 'bg-[#FFFFFF] text-[#0E2821] border-[#173F35]/20';
                const isDark = idx < 2;
                return (
                  <motion.div
                    key={pillar.id}
                    id={pillar.id}
                    whileHover={{ y: -4 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className={cn('flex flex-col justify-between border p-7', surfaceClass)}
                  >
                    <div>
                      <span
                        className={cn(
                          'font-display text-3xl font-semibold',
                          isDark ? 'text-[#C2D6CD]' : 'text-[#173F35]'
                        )}
                      >
                        {pillar.number}
                      </span>
                      <h3 className="mt-3 font-display text-2xl">{pillar.title}</h3>
                      <ul
                        className={cn(
                          'mt-5 space-y-2 border-t pt-4',
                          isDark ? 'border-[#FFFFFF]/20' : 'border-[#173F35]/15'
                        )}
                      >
                        {pillar.services.map((s) => (
                          <li
                            key={s}
                            className={cn(
                              'flex items-start gap-2 text-xs',
                              isDark ? 'text-[#EBF2EE]' : 'text-[#173F35]'
                            )}
                          >
                            <Check
                              className={cn(
                                'mt-0.5 h-3.5 w-3.5 shrink-0',
                                isDark ? 'text-[#C2D6CD]' : 'text-[#173F35]'
                              )}
                            />
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {pillar.note && (
                      <p
                        className={cn(
                          'mt-5 border-l-2 pl-3 text-xs',
                          isDark
                            ? 'border-[#C2D6CD] text-[#C2D6CD]'
                            : 'border-[#173F35] text-[#265E50]'
                        )}
                      >
                        {pillar.note}
                      </p>
                    )}
                  </motion.div>
                );
              })}
            </StaggerGrid>
          </div>

          <ConsultancyComparisonPreview />
        </KineticScrollBand>
      </section>

      {/* 5. Six-Stage Consultancy Process */}
      <section className="bg-[#FFFFFF] py-16 sm:py-22">
        <KineticScrollBand className="mx-auto max-w-[90rem] 2xl:max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="05"
            title="SIX METHODICAL STAGES FROM REQUIREMENT TO COORDINATION."
            theme="botanical"
            align="split"
          />

          <div className="mt-8">
            <ConsultancyProcessTimeline />
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <ActionButton
              label="DISCUSS YOUR PROPERTY REQUIREMENTS"
              to="/contact?tab=consultancy"
              variant="forest"
              trackingLocation="consultancy-footer"
            />
            <ActionButton
              label="Manage Your Property"
              externalMainSite
              variant="outline-sage"
              trackingLocation="consultancy-footer"
            />
          </div>
        </KineticScrollBand>
      </section>
    </div>
  );
};
