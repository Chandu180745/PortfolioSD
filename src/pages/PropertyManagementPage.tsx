import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { RevealText } from '@/components/animations/RevealText';
import { InteractiveServiceExplorer } from '@/components/services/InteractiveServiceExplorer';
import { ActionButton } from '@/components/animations/ActionButton';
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
    question: 'How is maintenance approved and coordinated?',
    answer:
      'Written estimates are shared with the owner before execution, with on-site staff supervision and photo verification.',
  },
  {
    question: 'Who holds tenant security deposits and rent records?',
    answer:
      'Owners retain direct custody of security deposits while rent and approved expenses are reconciled monthly.',
  },
  {
    question: 'Which properties are managed?',
    answer:
      'Apartments, villas, independent houses, offices, retail spaces, warehouses, industrial premises, and open plots.',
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

  return (
    <div className="bg-[#FFFFFF] text-[#0E2821]">
      {/* BRIEF & FOCUSED OPENING */}
      <section className="relative overflow-hidden border-b border-[#265E50] bg-[#0E2821] pt-28 pb-14 text-[#FFFFFF] sm:pt-36 sm:pb-20">
        <div className="relative mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <RevealText
              as="h1"
              className="text-page-hero-fluid font-display font-medium tracking-tight text-[#FFFFFF]"
            >
              {PROPERTY_MANAGEMENT_HERO.headline}
            </RevealText>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#EBF2EE]">
              Structured property management covering tenant coordination, inspections, maintenance
              supervision, documentation, and monthly reporting under one accountable arrangement.
            </p>

            <div className="mt-8">
              <ActionButton
                label={PROPERTY_MANAGEMENT_HERO.ctaLabel}
                to="/contact?tab=property-management"
                variant="white"
                trackingLocation="hero-pm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FIFTEEN STRUCTURED CAPABILITIES — INLINE DROPDOWN MODULES */}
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
              Select any module below to expand deliverables and coordination workflow inline.
            </p>
          </div>

          <div className="mt-7">
            <InteractiveServiceExplorer />
          </div>
        </div>
      </section>

      {/* BRIEF & MINIMALISTIC 3-TIER PACKAGES */}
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

          <div className="mt-8 grid grid-cols-1 border border-[#173F35] lg:grid-cols-3">
            {PROPERTY_MANAGEMENT_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={cn(
                  'flex flex-col justify-between border-b border-[#173F35] p-6 last:border-b-0 sm:p-7 lg:border-r lg:border-b-0 lg:last:border-r-0',
                  pkg.featured ? 'bg-[#0E2821] text-[#FFFFFF]' : 'bg-[#FFFFFF] text-[#0E2821]'
                )}
              >
                <div>
                  <h3 className="font-display text-2xl font-medium">{pkg.name}</h3>
                  <p
                    className={cn(
                      'mt-2 text-xs leading-relaxed',
                      pkg.featured ? 'text-[#C2D6CD]' : 'text-[#173F35]'
                    )}
                  >
                    {pkg.tagline}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-current/15 pt-4">
                    {pkg.inclusions.slice(0, 4).map((inc) => (
                      <li key={inc} className="flex items-start gap-2 text-xs sm:text-sm">
                        <Check
                          className={cn(
                            'mt-0.5 h-3.5 w-3.5 shrink-0',
                            pkg.featured ? 'text-[#C2D6CD]' : 'text-[#173F35]'
                          )}
                        />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={`/contact?tab=property-management&package=${encodeURIComponent(pkg.name)}`}
                  onClick={() =>
                    trackEvent('package_select', { label: pkg.name, location: 'pm-packages' })
                  }
                  className={cn(
                    'mt-6 inline-flex w-full items-center justify-between border px-4 py-3 text-xs font-semibold tracking-[0.16em] uppercase transition-colors',
                    pkg.featured
                      ? 'border-[#FFFFFF] bg-[#FFFFFF] text-[#0E2821] hover:bg-[#173F35] hover:text-[#FFFFFF]'
                      : 'border-[#173F35] bg-[#173F35] text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#173F35]'
                  )}
                >
                  <span>{pkg.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SeoFaqBand heading="FREQUENT QUESTIONS." items={PM_FAQS} theme="botanical" />
    </div>
  );
};
