import React from 'react';
import { Link } from 'react-router-dom';
import { SectionHeader } from '@/components/sections/SectionHeader';
import { RevealText } from '@/components/animations/RevealText';
import { PropertyCategoryGallery } from '@/components/property-categories/PropertyCategoryGallery';
import { OwnershipCoverageArchitect } from '@/components/services/OwnershipCoverageArchitect';
import { ActionButton } from '@/components/animations/ActionButton';
import { KineticScrollBand } from '@/components/animations/KineticScrollBand';
import { ARCHITECTURAL_IMAGES } from '@/assets/images';
import { cn } from '@/lib/utils';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

export const PropertyCategoriesPage: React.FC = () => {
  useDocumentMeta({
    title: 'Property Categories | Residential, Commercial, Industrial & Land — SD Consulting',
    description:
      'Explore the residential, commercial, industrial, and land property categories SD Consulting intends to serve across Hyderabad.',
    canonicalPath: '/property-categories',
  });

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
            <span>FOUR ASSET SECTORS · ACTIVE SERVICE COVERAGE</span>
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
                SD Consulting provides structured property management and real estate consultancy
                across diverse asset types in Hyderabad. Explore the residential, commercial,
                industrial, and land categories supported under our active practice.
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
              {(['Residential', 'Commercial', 'Industrial', 'Land'] as const).map((title, idx) => (
                <a
                  key={title}
                  href="#typology-gallery"
                  className="border border-[#FFFFFF]/25 bg-[#173F35]/92 p-4 text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF] hover:text-[#0E2821]"
                >
                  <span className="font-mono-tech text-[10px] opacity-75">0{idx + 1}</span>
                  <p className="mt-1 font-display text-2xl font-medium">{title}</p>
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

      {/* 2. Redesigned Coverage Across Every Stage of Property Ownership */}
      <section className="bg-[#F4F8F6] py-16 sm:py-22">
        <KineticScrollBand className="mx-auto max-w-[96rem] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="02"
            title="COVERAGE ACROSS EVERY STAGE OF PROPERTY OWNERSHIP."
            description="Select an asset class to explore three-stage operational continuity from onboarding through ongoing supervision and tenant handover."
            theme="botanical"
            align="split"
          />

          <div className="mt-10">
            <OwnershipCoverageArchitect />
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
