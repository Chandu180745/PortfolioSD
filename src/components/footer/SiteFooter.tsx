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
    <footer className="border-t border-[#A77B4F]/30 bg-[#081511] text-[#FFFFFF]">
      <div className="mx-auto max-w-[96rem] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {/* Compact Unified Minimalist Grid (Preserving All Brand, Directory, Actions & Contact) */}
        <div className="grid grid-cols-1 gap-8 pb-7 lg:grid-cols-12 lg:gap-10">
          {/* Left Identity, Tagline & Direct Actions */}
          <div className="flex flex-col justify-between space-y-5 lg:col-span-5">
            <div className="space-y-2.5">
              <Link to="/" aria-label="SD Consulting Home" className="inline-block w-fit">
                <BrandLogo variant="wordmark" tone="light" size="sm" />
              </Link>
              <p className="font-display text-lg font-medium tracking-tight text-[#F4F0E6]/90 sm:text-xl">
                {SITE_CONFIG.tagline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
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

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs text-[#C2D6CD]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#A77B4F]" />
                <span>{SITE_CONFIG.location}</span>
              </span>

              <span className="inline-flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#A77B4F]" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-[#FFFFFF]/90 transition-colors hover:text-[#E8CFA9]"
                >
                  {SITE_CONFIG.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy Email"
                  className="inline-flex items-center gap-1 border border-[#FFFFFF]/15 px-1.5 py-0.5 font-mono-tech text-[10px] tracking-wider text-[#C2D6CD] uppercase transition-colors hover:border-[#A77B4F] hover:text-[#FFFFFF]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-2.5 w-2.5 text-[#E8CFA9]" />
                      <span className="text-[#E8CFA9]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-2.5 w-2.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </span>
            </div>
          </div>

          {/* Right Minimal 3-Column Directory */}
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="font-mono-tech text-[10px] font-medium tracking-[0.18em] text-[#D9B68C]/85 uppercase">
                Management
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-[#D8E7E0]/85 sm:text-[13px]">
                <li>
                  <Link
                    to="/property-management"
                    className="transition-colors hover:text-[#FFFFFF]"
                  >
                    All 15 Services
                  </Link>
                </li>
                <li>
                  <Link
                    to="/property-management#ownership-coverage"
                    className="transition-colors hover:text-[#FFFFFF]"
                  >
                    Ownership Coverage
                  </Link>
                </li>
                <li>
                  <Link
                    to="/property-management#packages"
                    className="transition-colors hover:text-[#FFFFFF]"
                  >
                    Management Tiers
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono-tech text-[10px] font-medium tracking-[0.18em] text-[#D9B68C]/85 uppercase">
                Consultancy
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-[#D8E7E0]/85 sm:text-[13px]">
                <li>
                  <Link
                    to="/real-estate-consultancy"
                    className="transition-colors hover:text-[#FFFFFF]"
                  >
                    Advisory Services
                  </Link>
                </li>
                <li>
                  <Link
                    to="/real-estate-consultancy#consultancy-process"
                    className="transition-colors hover:text-[#FFFFFF]"
                  >
                    6-Stage Process
                  </Link>
                </li>
                <li>
                  <Link
                    to="/real-estate-consultancy#sector-practice"
                    className="transition-colors hover:text-[#FFFFFF]"
                  >
                    Sector Practice
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-mono-tech text-[10px] font-medium tracking-[0.18em] text-[#D9B68C]/85 uppercase">
                Practice
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-[#D8E7E0]/85 sm:text-[13px]">
                <li>
                  <Link to="/about" className="transition-colors hover:text-[#FFFFFF]">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about#company-dossier"
                    className="transition-colors hover:text-[#FFFFFF]"
                  >
                    Company Dossier
                  </Link>
                </li>
                <li>
                  <Link to="/locations" className="transition-colors hover:text-[#FFFFFF]">
                    Hyderabad Map
                  </Link>
                </li>
                <li>
                  <Link
                    to="/locations"
                    className="group inline-flex items-center gap-1 pt-0.5 text-[#E8CFA9]/90 transition-colors hover:text-[#FFFFFF]"
                  >
                    <span>20 Hyderabad Localities</span>
                    <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Hairline Bottom Legal & Back-to-Top Row */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-[#FFFFFF]/10 pt-5 sm:flex-row sm:items-center">
          <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[#C2D6CD]/75 uppercase">
            &copy; {new Date().getFullYear()} SD Consulting · Hyderabad, Telangana
          </p>

          <motion.button
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 border border-[#FFFFFF]/15 px-3 py-1 font-mono-tech text-[10px] font-medium tracking-[0.16em] text-[#D8E7E0] uppercase transition-colors hover:border-[#A77B4F] hover:text-[#FFFFFF]"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3 w-3" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};
