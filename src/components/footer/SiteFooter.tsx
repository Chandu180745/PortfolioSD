import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Check, Copy, Mail, MapPin } from 'lucide-react';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { ActionButton } from '@/components/animations/ActionButton';
import { SITE_CONFIG } from '@/config/site';

export const SiteFooter: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#173F35] bg-[#000000] text-[#FFFFFF]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
          backgroundSize: '84px 84px',
        }}
      />

      <div className="relative mx-auto max-w-[90rem] 2xl:max-w-[100rem] px-4 py-6 sm:px-6 sm:py-7 lg:px-8">
        {/* Top Architectural Split Strip (Minimalistic, Zero Void Space) */}
        <div className="grid grid-cols-1 border border-[#FFFFFF]/20 lg:grid-cols-12">
          <div className="flex flex-col justify-center gap-3 bg-[#173F35] px-5 py-4 sm:px-6 sm:py-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link to="/" aria-label="SD Consulting Home" className="inline-block w-fit">
                <BrandLogo variant="wordmark" tone="light" size="sm" />
              </Link>
              <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#C2D6CD] uppercase">
                Hyderabad · Telangana
              </span>
            </div>

            <div className="flex flex-col gap-1 border-t border-[#FFFFFF]/15 pt-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <p className="font-display text-xl leading-tight font-medium tracking-tight text-[#FFFFFF] sm:text-2xl">
                {SITE_CONFIG.tagline}
              </p>
              <p className="text-xs text-[#EBF2EE]/90">
                Property Management &amp; Real Estate Consultancy
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center gap-3 bg-[#FFFFFF] px-5 py-4 text-[#0E2821] sm:px-6 sm:py-5 lg:col-span-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#173F35] uppercase">
                Start With SD Consulting
              </p>
              <span className="text-xs text-[#265E50]">Asset onboarding &amp; advisory</span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <ActionButton
                label="Manage Your Property"
                externalMainSite
                variant="forest"
                trackingLocation="footer-top"
              />
              <ActionButton
                label="Contact Us"
                to="/contact"
                variant="outline-sage"
                trackingLocation="footer-top"
              />
            </div>
          </div>
        </div>

        {/* Neatly Organised Directory & Direct Advisory Desk */}
        <div className="mt-5 grid grid-cols-1 gap-6 border-b border-[#FFFFFF]/15 pb-5 lg:grid-cols-12 lg:items-start">
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 sm:gap-6 lg:col-span-7">
            <div>
              <h3 className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#C2D6CD] uppercase">
                Property Management
              </h3>
              <ul className="mt-2.5 space-y-1.5 text-xs text-[#EBF2EE] sm:text-sm">
                <li>
                  <Link to="/property-management" className="transition-colors hover:text-[#FFFFFF]">
                    All 15 Management Services
                  </Link>
                </li>
                <li>
                  <Link
                    to="/property-management#nri"
                    className="transition-colors hover:text-[#FFFFFF]"
                  >
                    NRI Property Oversight
                  </Link>
                </li>
                <li>
                  <Link
                    to="/property-management#packages"
                    className="transition-colors hover:text-[#FFFFFF]"
                  >
                    Proposed Management Tiers
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about#sample-report"
                    className="transition-colors hover:text-[#FFFFFF]"
                  >
                    Inspection &amp; Owner Reports
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#C2D6CD] uppercase">
                Consultancy &amp; Assets
              </h3>
              <ul className="mt-2.5 space-y-1.5 text-xs text-[#EBF2EE] sm:text-sm">
                <li>
                  <Link
                    to="/real-estate-consultancy"
                    className="transition-colors hover:text-[#FFFFFF]"
                  >
                    Real Estate Consultancy
                  </Link>
                </li>
                <li>
                  <Link
                    to="/real-estate-consultancy#investment"
                    className="transition-colors hover:text-[#FFFFFF]"
                  >
                    Investment Guidance
                  </Link>
                </li>
                <li>
                  <Link to="/property-categories" className="transition-colors hover:text-[#FFFFFF]">
                    Property Categories
                  </Link>
                </li>
                <li>
                  <Link
                    to="/real-estate-consultancy#comparison"
                    className="transition-colors hover:text-[#FFFFFF]"
                  >
                    Shortlisting &amp; Comparison
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#C2D6CD] uppercase">
                Practice
              </h3>
              <ul className="mt-2.5 space-y-1.5 text-xs text-[#EBF2EE] sm:text-sm">
                <li>
                  <Link to="/about" className="transition-colors hover:text-[#FFFFFF]">
                    About SD Consulting
                  </Link>
                </li>
                <li>
                  <Link to="/about#approach" className="transition-colors hover:text-[#FFFFFF]">
                    Supervised Approach
                  </Link>
                </li>
                <li>
                  <Link to="/locations" className="transition-colors hover:text-[#FFFFFF]">
                    Hyderabad Locations
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="transition-colors hover:text-[#FFFFFF]">
                    Visitor Journeys
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Compact Direct Advisory Desk Panel */}
          <div className="lg:col-span-5">
            <div className="border border-[#FFFFFF]/20 bg-[#101613] p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#FFFFFF]/15 pb-2">
                <span className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#FFFFFF] uppercase">
                  Advisory Desk
                </span>
                <span className="font-mono-tech text-[10px] text-[#C2D6CD]">
                  {SITE_CONFIG.businessStructure} · {SITE_CONFIG.businessStage}
                </span>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C2D6CD]" />
                  <span className="text-xs leading-snug text-[#EBF2EE]">{SITE_CONFIG.location}</span>
                </div>

                <div className="flex items-start gap-2">
                  <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C2D6CD]" />
                  <div className="min-w-0 flex-1">
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="block break-all text-xs font-medium text-[#FFFFFF] underline decoration-[#C2D6CD]/50 underline-offset-4 hover:text-[#EBF2EE]"
                    >
                      {SITE_CONFIG.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="mt-1 inline-flex items-center gap-1 font-mono-tech text-[10px] tracking-[0.16em] text-[#C2D6CD] uppercase transition-colors hover:text-[#FFFFFF]"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3 w-3 text-[#FFFFFF]" />
                          <span className="text-[#FFFFFF]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-[#FFFFFF]/15 pt-2.5">
                <Link
                  to="/locations"
                  className="inline-flex items-center gap-1 font-mono-tech text-[10px] font-semibold tracking-[0.16em] text-[#FFFFFF] uppercase hover:text-[#C2D6CD]"
                >
                  <span>20 Hyderabad Localities</span>
                  <ArrowUpRight className="h-3 w-3" />
                </Link>

                <motion.button
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.94 }}
                  type="button"
                  onClick={scrollToTop}
                  aria-label="Back to top"
                  className="inline-flex items-center gap-1.5 border border-[#FFFFFF]/30 bg-[#173F35] px-3 py-1 font-mono-tech text-[10px] font-semibold tracking-[0.16em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#FFFFFF] hover:text-[#0E2821]"
                >
                  <span>Top</span>
                  <ArrowUp className="h-3 w-3" />
                </motion.button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Pre-Launch Transparency Row */}
        <div className="flex flex-col justify-between gap-2 pt-3.5 text-[11px] leading-relaxed text-[#C2D6CD] lg:flex-row lg:items-center">
          <p className="max-w-3xl">
            <strong className="font-semibold text-[#FFFFFF]">Pre-Launch Scope Note:</strong>{' '}
            Services described represent intended capabilities. SD Consulting does not provide
            independent legal, tax certification, structural engineering, or regulated investment
            advice, and does not guarantee returns or automated transfers. Security deposits remain
            with the property owner.
          </p>
          <p className="shrink-0 font-mono-tech text-[10px] tracking-[0.18em] text-[#EBF2EE] uppercase">
            &copy; {new Date().getFullYear()} SD Consulting · 17.3850&deg; N · 78.4867&deg; E
          </p>
        </div>
      </div>
    </footer>
  );
};
