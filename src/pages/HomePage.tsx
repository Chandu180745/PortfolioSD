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
import { UltraRealisticHyderabadMap } from '@/components/locations/UltraRealisticHyderabadMap';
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

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-7 md:p-9">
                    <div>
                      <h3 className="font-display text-2xl font-medium tracking-tight text-[#F4F0E6] sm:text-3xl md:text-4xl">
                        {division.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#B8AD9B] sm:mt-4 sm:text-base">
                        {division.description}
                      </p>

                      <ul className="mt-6 grid grid-cols-1 gap-2.5 border-t border-[#173F35] pt-5 sm:grid-cols-2">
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

      {/* 4. WHY SD CONSULTING & INTERACTIVE HYDERABAD MAP (Brief & Minimalistic — Both Versions) */}
      <section
        id="nri-oversight"
        className="relative overflow-hidden border-b border-[#173F35] bg-[#101613] py-12 text-[#F4F0E6] sm:py-16"
      >
        <div className="relative mx-auto max-w-[96rem] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left 5 Columns: Brief, Minimalistic Oversight + NRI Note */}
            <div className="space-y-6 lg:col-span-5">
              <div>
                <h2 className="font-display text-3xl leading-[1.08] font-medium tracking-tight text-[#F4F0E6] sm:text-4xl">
                  ORGANISED OVERSIGHT. OWNER AUTHORITY PRESERVED.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#C2D6CD]">
                  Every aspect of SD Consulting&apos;s practice is designed around owner
                  visibility, documented approvals, and disciplined local execution in Hyderabad.
                </p>
              </div>

              <ul className="grid grid-cols-1 divide-y divide-[#173F35] border-y border-[#173F35] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-1 lg:divide-y">
                {BRAND_DATA.whyHighlights.slice(0, 6).map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-center gap-2.5 py-2.5 text-sm text-[#F4F0E6]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#C2D6CD]" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="border border-[#173F35] bg-[#0D1E18] p-5">
                <h3 className="font-display text-xl leading-snug font-medium text-[#F4F0E6]">
                  {NRI_PROPERTY_MANAGEMENT.headline}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#C2D6CD]">
                  Local inspections, tenant coordination, and monthly statements for overseas
                  owners.
                </p>
                <Link
                  to="/property-management#capabilities"
                  className="mt-3.5 inline-flex items-center gap-2 border border-[#265E50] bg-[#173F35] px-4 py-2 font-mono-tech text-[10px] font-medium tracking-[0.14em] text-[#FFFFFF] uppercase transition-colors hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0E2821]"
                >
                  <span>Explore NRI Property Management</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Right 7 Columns: Embedded Ultra-Realistic Interactive Hyderabad Map (No External Navigation) */}
            <div className="border border-[#173F35] bg-[#0D1E18] p-4 sm:p-5 lg:col-span-7">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#173F35] pb-2.5">
                <span className="font-mono-tech text-[10px] font-medium tracking-[0.16em] text-[#FFFFFF] uppercase">
                  Hyderabad Operational Footprint
                </span>
                <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#C2D6CD] uppercase">
                  Press Anywhere or Tap Red Marks
                </span>
              </div>

              <UltraRealisticHyderabadMap />
            </div>
          </div>
        </div>
      </section>

      {/* 6. HOMEPAGE CONVERSION SECTION (Brief & Minimalistic — Both Versions) */}
      <section className="relative overflow-hidden bg-[#F4F0E6] py-12 text-[#101613] sm:py-16">
        <div className="relative mx-auto max-w-[96rem] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-section-fluid font-display font-medium tracking-tight text-[#101613]">
              {BRAND_DATA.conversionSection.headline}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#173F35]/85">
              {BRAND_DATA.conversionSection.subtitle}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 border border-[#173F35] bg-[#FFFFFF] md:grid-cols-3">
            {BRAND_DATA.conversionSection.options.map((opt) => (
              <div
                key={opt.title}
                className="flex flex-col justify-between gap-5 border-b border-[#173F35] p-6 last:border-b-0 md:border-r md:border-b-0 md:last:border-r-0"
              >
                <div>
                  <h3 className="font-display text-2xl font-medium text-[#101613]">{opt.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#173F35]/85">
                    {opt.description}
                  </p>
                </div>

                <Link
                  to={opt.to}
                  className="group inline-flex min-h-[42px] items-center justify-between border border-[#173F35] bg-[#173F35] px-4 py-2.5 text-xs font-medium tracking-[0.16em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#FFFFFF] hover:text-[#173F35]"
                >
                  <span>{opt.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
