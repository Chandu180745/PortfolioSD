import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Shield, Compass, FileText } from 'lucide-react';
import { CinematicHero } from '@/components/hero/CinematicHero';
import { ArchitecturalTicker } from '@/components/animations/ArchitecturalTicker';
import { SectionHeader } from '@/components/sections/SectionHeader';
import { ArchitecturalFrameImage } from '@/components/animations/ArchitecturalFrameImage';
import { ActionButton } from '@/components/animations/ActionButton';
import { RevealText } from '@/components/animations/RevealText';
import { StaggerGrid } from '@/components/animations/StaggerGrid';
import { ScrollRule } from '@/components/animations/ScrollRule';
import { BRAND_DATA } from '@/data/brand';
import { ARCHITECTURAL_IMAGES } from '@/assets/images';
import { cn } from '@/lib/utils';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

export const HomePage: React.FC = () => {
  useDocumentMeta({
    title: 'SD Consulting | Property Management & Real Estate Consultancy in Hyderabad',
    description:
      "SD Consulting delivers supervised residential, commercial, industrial, land and NRI property management plus real estate consultancy in Hyderabad.",
    canonicalPath: '/',
    keywords:
      'SD Consulting, Property Management Hyderabad, NRI Property Management Hyderabad, Real Estate Consultancy Hyderabad, Residential Property Care, Commercial Property Stewardship',
    breadcrumbs: [{ name: 'Home', path: '/' }],
    schemaType: 'WebPage',
  });

  const [hoveredDivision, setHoveredDivision] = useState<string | null>(null);
  const principleIcons = [Shield, FileText, Compass];

  return (
    <div>
      {/* 1. CINEMATIC HERO (Dark) */}
      <CinematicHero />

      {/* KINETIC ARCHITECTURAL TICKER */}
      <ArchitecturalTicker theme="dark" />

      {/* 2. COMPANY INTRODUCTION (Light Editorial — Hidden strictly in mobile version) */}
      <section
        id="company-intro"
        className="bg-architectural-grain-light relative hidden overflow-hidden border-b border-[#173F35]/15 bg-[#F4F0E6] py-14 text-[#101613] sm:py-20 md:block"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 88% 8%, rgba(167, 123, 79, 0.14) 0%, transparent 36%), radial-gradient(circle at 8% 92%, rgba(23, 63, 53, 0.1) 0%, transparent 38%)',
          }}
        />

        <div className="relative mx-auto max-w-[96rem] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <RevealText
                as="h2"
                className="font-display text-4xl leading-[1.04] font-medium tracking-tight text-[#101613] sm:text-5xl lg:text-6xl"
              >
                {BRAND_DATA.intro.headline}
              </RevealText>

              <RevealText
                delay={0.1}
                className="mt-8 space-y-5 text-base leading-relaxed text-[#173F35]/90 sm:text-lg"
              >
                {BRAND_DATA.intro.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </RevealText>

              <div className="mt-9 flex flex-wrap gap-4">
                <ActionButton
                  label="About SD Consulting"
                  to="/about"
                  variant="light"
                  trackingLocation="home-intro"
                />
                <ActionButton
                  label="Company Dossier"
                  to="/about#company-dossier"
                  variant="outline-dark"
                  trackingLocation="home-intro"
                />
              </div>
            </div>

            <div className="lg:col-span-5">
              <ArchitecturalFrameImage
                src={ARCHITECTURAL_IMAGES.interiorLiving.src}
                alt={ARCHITECTURAL_IMAGES.interiorLiving.alt}
                aspectRatio="aspect-[4/4]"
                coordinateLabel="ASSET STEWARDSHIP"
              />
            </div>
          </div>

          <ScrollRule theme="light" className="mt-10" />

          {/* Three Core Principles */}
          <StaggerGrid className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3">
            {BRAND_DATA.intro.principles.map((principle, idx) => {
              const Icon = principleIcons[idx % principleIcons.length];
              return (
                <div
                  key={principle.title}
                  className="liquid-glass-light p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#173F35]"
                >
                  <div className="flex items-center justify-end">
                    <Icon className="h-5 w-5 text-[#173F35]" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-medium text-[#101613]">
                    {principle.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#173F35]/85">
                    {principle.description}
                  </p>
                </div>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. BUSINESS DIVISIONS — Dynamic Expanding Split Showcase (Dark Cinematic) */}
      <section
        id="business-divisions"
        className="relative overflow-hidden border-b border-[#FFFFFF]/15 bg-[#101613] py-10 text-[#F4F0E6] sm:py-16 md:py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'radial-gradient(circle at 38% 22%, rgba(23, 63, 53, 0.34) 0%, transparent 44%)',
          }}
        />

        <div className="relative mx-auto max-w-[96rem] px-4 sm:px-6 lg:px-8">
          <div className="mb-6 md:hidden">
            <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#E8CFA9] uppercase">
              01 / Practice Divisions
            </p>
            <h2 className="mt-1.5 font-display text-3xl leading-[1.08] font-medium tracking-tight text-[#F4F0E6]">
              PROPERTY MANAGEMENT FIRST. CONSULTANCY ALONGSIDE.
            </h2>
          </div>

          <div className="hidden md:block">
            <SectionHeader
              index="02"
              title="PROPERTY MANAGEMENT FIRST. REAL ESTATE CONSULTANCY ALONGSIDE."
              description="Property management forms the core practice of SD Consulting, complemented by structured real estate consultancy for buying, selling, leasing, and evaluation."
              theme="dark"
              align="split"
            />
          </div>

          <div
            onMouseLeave={() => setHoveredDivision(null)}
            className="flex flex-col gap-5 md:mt-8 md:gap-6 lg:flex-row"
          >
            {BRAND_DATA.divisions.map((division) => {
              const img = ARCHITECTURAL_IMAGES[division.imageKey];
              const isExpanded = hoveredDivision === division.id;
              const isCompressed = hoveredDivision !== null && hoveredDivision !== division.id;

              return (
                <motion.article
                  key={division.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  whileTap={{ scale: 0.99 }}
                  onMouseEnter={() => setHoveredDivision(division.id)}
                  onFocus={() => setHoveredDivision(division.id)}
                  transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                  className={cn(
                    'liquid-glass-dark group relative flex flex-col justify-between overflow-hidden transition-colors duration-300 hover:border-[#34826E]',
                    isExpanded
                      ? 'lg:flex-[1.35]'
                      : isCompressed
                        ? 'lg:flex-[0.75] lg:opacity-85'
                        : 'lg:flex-1'
                  )}
                >
                  <div className="relative aspect-[16/8] overflow-hidden bg-[#0c120f] sm:aspect-[16/10]">
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover opacity-80 transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#101613] via-[#101613]/40 to-transparent" />
                    <div className="absolute top-5 left-6 flex items-center gap-3">
                      <span className="liquid-glass-dark px-3 py-1 font-mono-tech text-[0.6875rem] tracking-[0.2em] text-[#E8CFA9] uppercase">
                        {division.label}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-7">
                    <div>
                      <h3 className="font-display text-2xl font-medium tracking-tight text-[#F4F0E6] sm:text-3xl">
                        {division.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#B8AD9B] sm:mt-3">
                        {division.description}
                      </p>

                      <ul className="mt-5 grid grid-cols-1 gap-2 border-t border-[#173F35] pt-4">
                        {division.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-center gap-2 text-xs text-[#F4F0E6]/85"
                          >
                            <span className="h-1 w-1 rounded-full bg-[#265E50]" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7">
                      <ActionButton
                        label={division.ctaLabel}
                        to={division.to}
                        variant="primary"
                        trackingLocation={`home-division-${division.id}`}
                      />
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. WHY SD CONSULTING (Brief & Minimalistic — No NRI Box or Map) */}
      <section
        id="nri-oversight"
        className="relative overflow-hidden border-b border-[#173F35] bg-[#101613] py-12 text-[#F4F0E6] sm:py-16"
      >
        <div className="relative mx-auto max-w-[96rem] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-3xl leading-[1.08] font-medium tracking-tight text-[#F4F0E6] sm:text-4xl">
                ORGANISED OVERSIGHT. COMPLETELY TENSION-FREE OWNERSHIP.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#C2D6CD] sm:text-base">
                Register your property with SD Consulting and sign the management agreement—from
                rents and deposits to maintenance and reporting, we handle everything with complete
                security and trust.
              </p>
            </div>

            <div className="lg:col-span-7">
              <StaggerGrid
                stagger={0.04}
                className="grid grid-cols-2 gap-2.5 lg:grid-cols-3 lg:gap-3"
              >
                {BRAND_DATA.whyHighlights.map((highlight, idx) => {
                  const isLast = idx === BRAND_DATA.whyHighlights.length - 1;
                  return (
                    <div
                      key={highlight}
                      className={cn(
                        'flex h-full items-start gap-2 border border-[#265E50] bg-[#0D1E18] p-3.5 text-xs text-[#F4F0E6] transition-transform duration-200 active:scale-[0.985] sm:p-4 sm:text-sm',
                        isLast && 'col-span-2 lg:col-span-1'
                      )}
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A77B4F] sm:h-4 sm:w-4 sm:text-[#C2D6CD]" />
                      <span>{highlight}</span>
                    </div>
                  );
                })}
              </StaggerGrid>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CREATIVE MINIMALISTIC NEXT-STEP SECTION */}
      <section className="relative overflow-hidden bg-[#F4F0E6] py-14 text-[#101613] sm:py-20">
        <div className="relative mx-auto max-w-[96rem] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#173F35]/20 pb-8 md:flex-row md:items-end">
            <h2 className="max-w-xl text-section-fluid font-display font-medium tracking-tight text-[#101613]">
              {BRAND_DATA.conversionSection.headline}
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-[#173F35]/85">
              {BRAND_DATA.conversionSection.subtitle}
            </p>
          </div>

          <StaggerGrid stagger={0.08} className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {BRAND_DATA.conversionSection.options.map((opt, idx) => {
              const Icon = principleIcons[idx % principleIcons.length];
              return (
                <div
                  key={opt.title}
                  className="group flex flex-col justify-between border border-[#173F35] bg-[#FFFFFF] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(14,40,33,0.12)] sm:p-7"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center border border-[#173F35] bg-[#F4F8F6] text-[#173F35] transition-colors group-hover:bg-[#173F35] group-hover:text-[#FFFFFF]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-medium text-[#101613]">
                      {opt.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#173F35]/85">
                      {opt.description}
                    </p>
                  </div>

                  <Link
                    to={opt.to}
                    className="mt-7 inline-flex min-h-[42px] items-center justify-between border border-[#173F35] bg-[#173F35] px-4 py-2.5 text-xs font-medium tracking-[0.16em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#FFFFFF] hover:text-[#173F35]"
                  >
                    <span>{opt.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              );
            })}
          </StaggerGrid>
        </div>
      </section>
    </div>
  );
};
