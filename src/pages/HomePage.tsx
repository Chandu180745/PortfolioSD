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
import { NRI_PROPERTY_MANAGEMENT } from '@/data/propertyManagement';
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
        className="bg-architectural-grain-light relative hidden overflow-hidden border-b border-[#B8AD9B]/45 bg-[#F4F0E6] py-14 text-[#101613] sm:py-20 md:block"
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
                  className="liquid-glass-light p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#A77B4F]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-3xl font-semibold text-[#A77B4F]">
                      {principle.number}
                    </span>
                    <Icon className="h-5 w-5 text-[#173F35]" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-medium text-[#101613]">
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
        className="relative overflow-hidden border-b border-[#B8AD9B]/20 bg-[#101613] py-10 text-[#F4F0E6] sm:py-16 md:py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'radial-gradient(circle at 38% 22%, rgba(23, 63, 53, 0.34) 0%, transparent 44%)',
          }}
        />

        <div className="relative mx-auto max-w-[96rem] px-4 sm:px-6 lg:px-8">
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
                  onMouseEnter={() => setHoveredDivision(division.id)}
                  onFocus={() => setHoveredDivision(division.id)}
                  transition={{ type: 'spring', stiffness: 260, damping: 30 }}
                  className={cn(
                    'liquid-glass-dark group relative flex flex-col justify-between overflow-hidden transition-colors duration-300 hover:border-[#A77B4F]',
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
                      <span className="liquid-glass-dark px-3 py-1 font-mono-tech text-[0.6875rem] tracking-[0.2em] text-[#A77B4F] uppercase">
                        {division.label}
                      </span>
                    </div>
                    <span className="pointer-events-none absolute right-6 bottom-3 font-display text-7xl leading-none font-semibold text-[#F4F0E6]/20 transition-transform duration-500 group-hover:-translate-y-1 sm:text-8xl">
                      {division.number}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-7 md:p-9">
                    <div>
                      <h3 className="font-display text-2xl font-medium tracking-tight text-[#F4F0E6] sm:text-3xl md:text-4xl">
                        {division.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#B8AD9B] sm:mt-4 sm:text-base">
                        {division.description}
                      </p>

                      <ul className="mt-6 grid grid-cols-1 gap-2.5 border-t border-[#B8AD9B]/15 pt-5 sm:grid-cols-2">
                        {division.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-center gap-2 text-xs text-[#F4F0E6]/85"
                          >
                            <span className="h-1 w-1 rounded-full bg-[#A77B4F]" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8">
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

      {/* 4. WHY SD CONSULTING & NRI SPOTLIGHT (Dark Forest / Obsidian) */}
      <section
        id="nri-oversight"
        className="relative overflow-hidden border-b border-[#B8AD9B]/20 bg-[#101613] py-10 text-[#F4F0E6] sm:py-16 md:py-20"
      >
        <div className="architectural-grid-lines pointer-events-none absolute inset-0 opacity-20" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'radial-gradient(circle at 84% 12%, rgba(23, 63, 53, 0.36) 0%, transparent 42%)',
          }}
        />
        <div className="relative mx-auto max-w-[96rem] px-4 sm:px-6 lg:px-8">
          {/* STRICT MOBILE VERSION: Minimalistic Single-Screen Architectural Fit */}
          <div className="space-y-4 md:hidden">
            <div>
              <h2 className="font-display text-3xl leading-[1.06] font-medium tracking-tight text-[#F4F0E6]">
                ORGANISED OVERSIGHT.{' '}
                <span className="text-[#A77B4F]">OWNER AUTHORITY PRESERVED.</span>
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#C2D6CD]">
                Owner visibility, written approvals, and disciplined execution across Hyderabad.
              </p>
            </div>

            {/* Minimal 2x2 Architectural Core Guarantees */}
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { code: '01', label: 'Owner approval before repairs' },
                { code: '02', label: 'Deposits retained by owner' },
                { code: '03', label: 'Human vendor supervision' },
                { code: '04', label: 'Monthly reconciled statements' },
              ].map((item) => (
                <div
                  key={item.code}
                  className="flex flex-col justify-between border border-[#A77B4F]/25 bg-[#15241E]/90 p-3.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[10px] font-semibold text-[#A77B4F]">
                      {item.code}
                    </span>
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#A77B4F]/85" />
                  </div>
                  <p className="mt-2.5 font-display text-base leading-snug text-[#F4F0E6]">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Compact NRI & Coverage Bar */}
            <div className="border border-[#A77B4F]/35 bg-[#0D1A15] p-4">
              <div>
                <h3 className="font-display text-xl font-medium text-[#F4F0E6]">
                  {NRI_PROPERTY_MANAGEMENT.headline}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#B8AD9B]">
                  Photo inspections, tenant coordination &amp; monthly reporting across 20
                  Hyderabad localities.
                </p>
              </div>
              <div className="mt-3.5 grid grid-cols-2 gap-2">
                <Link
                  to="/property-management#capabilities"
                  className="inline-flex min-h-[40px] items-center justify-center gap-1.5 bg-[#A77B4F] px-3 py-2 text-[10px] font-semibold tracking-[0.14em] text-[#101613] uppercase"
                >
                  <span>NRI Care</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
                <Link
                  to="/locations"
                  className="inline-flex min-h-[40px] items-center justify-center gap-1.5 border border-[#B8AD9B]/35 px-3 py-2 text-[10px] font-semibold tracking-[0.14em] text-[#F4F0E6] uppercase"
                >
                  <span>20 Localities</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </div>

          {/* DESKTOP & TABLET VERSION (Unchanged >= md) */}
          <div className="hidden grid-cols-1 gap-8 md:grid lg:grid-cols-12">
            <div className="lg:col-span-5">
              <RevealText
                as="h2"
                className="font-display text-4xl leading-[1.05] font-medium text-[#F4F0E6] sm:text-5xl"
              >
                ORGANISED OVERSIGHT. OWNER AUTHORITY PRESERVED.
              </RevealText>
              <RevealText
                delay={0.08}
                as="p"
                className="mt-6 text-base leading-relaxed text-[#B8AD9B]"
              >
                Every aspect of SD Consulting&apos;s practice is designed around owner
                visibility, documented approvals, and disciplined local execution in Hyderabad.
              </RevealText>

              <div className="liquid-glass-dark-elevated mt-8 p-6 transition-colors duration-300 hover:border-[#A77B4F]">
                <h3 className="font-display text-2xl text-[#F4F0E6]">
                  {NRI_PROPERTY_MANAGEMENT.headline}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#B8AD9B]">
                  Local inspections, tenant coordination, maintenance tracking, and structured
                  monthly statements for overseas property owners.
                </p>
                <Link
                  to="/property-management#capabilities"
                  className="group mt-5 inline-flex items-center gap-2 font-mono-tech text-xs tracking-[0.18em] text-[#A77B4F] uppercase hover:text-[#F4F0E6]"
                >
                  <span>Explore NRI Property Management</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <StaggerGrid stagger={0.055} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {BRAND_DATA.whyHighlights.map((highlight, idx) => (
                  <div
                    key={highlight}
                    className="liquid-glass-dark flex flex-col justify-between p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#A77B4F]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-xs text-[#A77B4F]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <CheckCircle2 className="h-4 w-4 text-[#A77B4F]/80" />
                    </div>
                    <p className="mt-6 font-display text-xl leading-snug text-[#F4F0E6]">
                      {highlight}
                    </p>
                  </div>
                ))}
              </StaggerGrid>

              <div className="liquid-glass-dark mt-6 flex flex-wrap items-center justify-between gap-4 p-6 transition-colors hover:border-[#A77B4F]/60">
                <div>
                  <p className="font-mono-tech text-[0.6875rem] tracking-[0.18em] text-[#A77B4F] uppercase">
                    Hyderabad Coverage
                  </p>
                  <p className="mt-1 text-sm text-[#F4F0E6]/85">
                    20 Hyderabad localities across West, Central, North, East &amp; South
                    corridors.
                  </p>
                </div>
                <Link
                  to="/locations"
                  className="group inline-flex items-center gap-2 border border-[#B8AD9B]/35 px-4 py-2.5 font-mono-tech text-[0.6875rem] tracking-[0.16em] text-[#F4F0E6] uppercase transition-colors hover:border-[#A77B4F] hover:text-[#A77B4F]"
                >
                  <span>View Hyderabad Map</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. HOMEPAGE CONVERSION SECTION (Light Editorial) */}
      <section className="relative overflow-hidden bg-[#F4F0E6] py-10 text-[#101613] sm:py-16 md:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'radial-gradient(circle at 42% 92%, rgba(23, 63, 53, 0.12) 0%, transparent 38%)',
          }}
        />

        <div className="relative mx-auto max-w-[96rem] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="04"
            title={BRAND_DATA.conversionSection.headline}
            description={BRAND_DATA.conversionSection.subtitle}
            theme="light"
            align="split"
          />

          <StaggerGrid stagger={0.1} className="mt-6 grid grid-cols-1 gap-4 md:mt-8 md:gap-5 lg:grid-cols-3">
            {BRAND_DATA.conversionSection.options.map((opt) => (
              <div
                key={opt.title}
                className="liquid-glass-light flex flex-col justify-between p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#A77B4F] sm:p-8"
              >
                <div>
                  <h3 className="font-display text-2xl font-medium text-[#101613] sm:text-3xl">
                    {opt.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#173F35]/85 md:mt-3">
                    {opt.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-col gap-3 border-t border-[#B8AD9B]/40 pt-4 md:mt-8 md:pt-6">
                  <Link
                    to={opt.to}
                    className="group inline-flex min-h-[44px] items-center justify-between border border-[#173F35] bg-[#173F35] px-5 py-3 text-xs font-medium tracking-[0.18em] text-[#FFFFFF] uppercase transition-all hover:bg-[#FFFFFF] hover:text-[#173F35] active:scale-[0.98]"
                  >
                    <span>{opt.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link
                    to={`/contact?tab=${opt.enquiryPreset}`}
                    className="group hidden items-center justify-between border border-[#173F35]/35 bg-[#FFFFFF] px-5 py-2.5 text-xs font-medium tracking-[0.16em] text-[#173F35] uppercase transition-all hover:border-[#173F35] hover:bg-[#173F35] hover:text-[#FFFFFF] active:scale-[0.98] md:inline-flex"
                  >
                    <span>Start Direct Enquiry</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            ))}
          </StaggerGrid>
        </div>
      </section>
    </div>
  );
};
