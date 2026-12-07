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
    <footer
      className="relative overflow-hidden border-t border-[#A77B4F]/40 text-[#FFFFFF]"
      style={{
        background:
          'radial-gradient(circle at 14% 12%, rgba(23, 63, 53, 0.45) 0%, transparent 45%), radial-gradient(circle at 86% 88%, rgba(167, 123, 79, 0.12) 0%, transparent 42%), linear-gradient(165deg, #0E251E 0%, #091813 60%, #0C1E18 100%)',
      }}
    >
      <div className="relative mx-auto max-w-[96rem] px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        {/* Minimal Brand & CTA Header Row */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#FFFFFF]/12 pb-8 lg:flex-row lg:items-center">
          <div className="space-y-2.5">
            <Link to="/" aria-label="SD Consulting Home" className="inline-block w-fit">
              <BrandLogo variant="wordmark" tone="light" size="sm" />
            </Link>
            <p className="font-display text-xl font-medium tracking-tight text-[#F4F0E6] sm:text-2xl">
              {SITE_CONFIG.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <ActionButton
              label="Manage Your Property"
              externalMainSite
              variant="forest"
              trackingLocation="footer-top"
            />
            <ActionButton
              label="Contact Us"
              to="/contact"
              variant="white"
              trackingLocation="footer-top"
            />
          </div>
        </div>

        {/* Streamlined Open Directory & Contact */}
        <div className="grid grid-cols-2 gap-8 py-8 sm:grid-cols-4 lg:gap-10">
          <div>
            <h3 className="font-mono-tech text-[0.6875rem] font-semibold tracking-[0.18em] text-[#D9B68C] uppercase">
              Management
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-xs text-[#D8E7E0] sm:text-sm">
              <li>
                <Link
                  to="/property-management"
                  className="transition-colors duration-200 hover:text-[#FFFFFF]"
                >
                  All 15 Services
                </Link>
              </li>
              <li>
                <Link
                  to="/property-management#ownership-coverage"
                  className="transition-colors duration-200 hover:text-[#FFFFFF]"
                >
                  Ownership Coverage
                </Link>
              </li>
              <li>
                <Link
                  to="/property-management#packages"
                  className="transition-colors duration-200 hover:text-[#FFFFFF]"
                >
                  Management Tiers
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono-tech text-[0.6875rem] font-semibold tracking-[0.18em] text-[#D9B68C] uppercase">
              Consultancy
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-xs text-[#D8E7E0] sm:text-sm">
              <li>
                <Link
                  to="/real-estate-consultancy"
                  className="transition-colors duration-200 hover:text-[#FFFFFF]"
                >
                  Advisory Services
                </Link>
              </li>
              <li>
                <Link
                  to="/real-estate-consultancy#consultancy-process"
                  className="transition-colors duration-200 hover:text-[#FFFFFF]"
                >
                  6-Stage Process
                </Link>
              </li>
              <li>
                <Link
                  to="/real-estate-consultancy#sector-practice"
                  className="transition-colors duration-200 hover:text-[#FFFFFF]"
                >
                  Sector Practice
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono-tech text-[0.6875rem] font-semibold tracking-[0.18em] text-[#D9B68C] uppercase">
              Practice
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-xs text-[#D8E7E0] sm:text-sm">
              <li>
                <Link to="/about" className="transition-colors duration-200 hover:text-[#FFFFFF]">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/about#company-dossier"
                  className="transition-colors duration-200 hover:text-[#FFFFFF]"
                >
                  Company Dossier
                </Link>
              </li>
              <li>
                <Link
                  to="/locations"
                  className="transition-colors duration-200 hover:text-[#FFFFFF]"
                >
                  Hyderabad Map
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <h3 className="font-mono-tech text-[0.6875rem] font-semibold tracking-[0.18em] text-[#D9B68C] uppercase">
              Advisory Desk
            </h3>
            <div className="mt-3.5 space-y-2.5 text-xs text-[#D8E7E0] sm:text-sm">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D9B68C]" />
                <span>{SITE_CONFIG.location}</span>
              </p>
              <div className="flex items-start gap-2">
                <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D9B68C]" />
                <div className="min-w-0">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="block break-all text-[#FFFFFF] underline decoration-[#A77B4F]/50 underline-offset-4 transition-colors hover:text-[#E8CFA9]"
                  >
                    {SITE_CONFIG.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="mt-1.5 inline-flex items-center gap-1.5 font-mono-tech text-[0.6875rem] tracking-[0.14em] text-[#C2D6CD] uppercase transition-colors hover:text-[#FFFFFF]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3 w-3 text-[#E8CFA9]" />
                        <span className="text-[#E8CFA9]">Copied</span>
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
              <Link
                to="/locations"
                className="group inline-flex items-center gap-1 pt-0.5 font-mono-tech text-[0.6875rem] tracking-[0.14em] text-[#E8CFA9] uppercase transition-colors hover:text-[#FFFFFF]"
              >
                <span>20 Hyderabad Localities</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Minimal Bottom Sign-off Row */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#FFFFFF]/12 pt-5 sm:flex-row sm:items-center">
          <p className="font-mono-tech text-[0.6875rem] tracking-[0.16em] text-[#C2D6CD] uppercase">
            &copy; {new Date().getFullYear()} SD Consulting · Hyderabad, Telangana
          </p>

          <motion.button
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 border border-[#173F35] bg-[#173F35] px-3.5 py-1.5 font-mono-tech text-[0.6875rem] font-semibold tracking-[0.16em] text-[#FFFFFF] uppercase transition-colors duration-200 hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#173F35]"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};
