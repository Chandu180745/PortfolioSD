import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUp, ArrowUpRight, Check, Copy, Mail, MapPin } from 'lucide-react';
import { BrandLogo } from '@/components/brand/BrandLogo';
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
    <footer className="border-t border-[#FFFFFF]/15 bg-[#081511] text-[#FFFFFF]">
      <div className="mx-auto max-w-[96rem] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {/* Top Minimal Identity Strip */}
        <div className="flex flex-col justify-between gap-5 border-b border-[#FFFFFF]/10 pb-6 sm:flex-row sm:items-center">
          <div className="space-y-1.5">
            <Link to="/" aria-label="SD Consulting Home" className="inline-block w-fit">
              <BrandLogo variant="wordmark" tone="light" size="sm" />
            </Link>
            <p className="font-display text-base font-medium tracking-tight text-[#F4F0E6]/85 sm:text-lg">
              {SITE_CONFIG.tagline}
            </p>
          </div>

          <Link
            to="/contact"
            className="group inline-flex min-h-[42px] w-full items-center justify-center gap-2 border border-[#FFFFFF] bg-[#FFFFFF] px-5 py-2.5 text-xs font-semibold tracking-[0.18em] text-[#0E2821] uppercase transition-colors hover:bg-[#173F35] hover:text-[#FFFFFF] sm:w-auto"
          >
            <span>Contact Us</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Minimalist 4-Column Directory + Coordinates */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-7 py-7 sm:grid-cols-4">
          <div>
            <h3 className="font-mono-tech text-[10px] font-medium tracking-[0.18em] text-[#D9B68C]/85 uppercase">
              Management
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-[#D8E7E0]/85 sm:text-[13px]">
              <li>
                <Link to="/property-management" className="transition-colors hover:text-[#FFFFFF]">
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

          <div>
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
              <li className="hidden md:block">
                <Link to="/locations" className="transition-colors hover:text-[#FFFFFF]">
                  Hyderabad Map
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono-tech text-[10px] font-medium tracking-[0.18em] text-[#D9B68C]/85 uppercase">
              Desk
            </h3>
            <div className="mt-3 space-y-2 text-xs text-[#D8E7E0]/85">
              <p className="flex items-start gap-1.5">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A77B4F]" />
                <span>{SITE_CONFIG.location}</span>
              </p>
              <div className="space-y-1.5">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-start gap-1.5 break-all text-[#FFFFFF]/90 transition-colors hover:text-[#E8CFA9]"
                >
                  <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A77B4F]" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy Email"
                  className="inline-flex items-center gap-1 border border-[#265E50] bg-[#173F35] px-2 py-0.5 font-mono-tech text-[9px] tracking-wider text-[#FFFFFF] uppercase transition-colors hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0E2821]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-2.5 w-2.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-2.5 w-2.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <Link
                to="/locations"
                className="group hidden items-center gap-1 pt-0.5 font-mono-tech text-[10px] tracking-[0.14em] text-[#C2D6CD] uppercase transition-colors hover:text-[#FFFFFF] md:inline-flex"
              >
                <span>20 Localities</span>
                <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Minimalist Bottom Legal + Back to Top Row (Centered Back-to-Top on Mobile) */}
        <div className="flex flex-col items-center justify-between gap-3.5 border-t border-[#FFFFFF]/10 pt-5 text-center sm:flex-row sm:text-left">
          <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[#C2D6CD]/75 uppercase">
            &copy; {new Date().getFullYear()} SD Consulting · Hyderabad, Telangana
          </p>

          <motion.button
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={scrollToTop}

            className="inline-flex min-h-[36px] items-center gap-1.5 border border-[#265E50] bg-[#173F35] px-3.5 py-1.5 font-mono-tech text-[10px] font-medium tracking-[0.16em] text-[#FFFFFF] uppercase transition-colors hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0E2821]"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="h-3 w-3" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};
