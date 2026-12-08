import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { SITE_CONFIG, isMainWebsiteConfigured } from '@/config/site';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

interface ActionButtonProps {
  label: string;
  to?: string;
  externalMainSite?: boolean;
  variant?:
    | 'primary'
    | 'secondary'
    | 'light'
    | 'outline-dark'
    | 'forest'
    | 'outline-sage'
    | 'white';
  className?: string;
  trackingLocation?: string;
  onClick?: () => void;
}

export const ActionButton: React.FC<ActionButtonProps> = ({
  label,
  to = '/contact',
  externalMainSite = false,
  variant = 'primary',
  className,
  trackingLocation = 'general',
  onClick,
}) => {
  const baseStyles =
    'group relative inline-flex items-center justify-center gap-3 overflow-hidden px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] transition-all duration-300 border active:scale-[0.98]';

  const variantStyles = {
    primary:
      'border-[#FFFFFF]/30 bg-[#A77B4F] text-[#101613] hover:bg-transparent hover:text-[#FFFFFF] hover:border-[#FFFFFF]',
    secondary:
      'liquid-glass-dark border-[#FFFFFF]/35 text-[#FFFFFF] hover:border-[#FFFFFF] hover:bg-[#FFFFFF]/10',
    light:
      'border-[#173F35] bg-[#173F35] text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#173F35] hover:border-[#173F35] hover:shadow-[0_10px_28px_rgba(16,22,19,0.12)]',
    'outline-dark':
      'border-[#173F35]/40 bg-[#FFFFFF] text-[#173F35] hover:border-[#173F35] hover:bg-[#173F35] hover:text-[#FFFFFF]',
    forest:
      'border-[#173F35] bg-[#173F35] text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#173F35] hover:border-[#173F35] hover:shadow-[0_12px_28px_rgba(14,40,33,0.15)]',
    'outline-sage':
      'border-[#173F35]/35 bg-[#FFFFFF] text-[#0E2821] hover:border-[#173F35] hover:bg-[#173F35] hover:text-[#FFFFFF]',
    white:
      'border-[#FFFFFF] bg-[#FFFFFF] text-[#0E2821] hover:border-[#FFFFFF] hover:bg-[#173F35] hover:text-[#FFFFFF] hover:shadow-[0_12px_28px_rgba(14,40,33,0.22)]',
  }[variant];

  const wrapInteractive = (node: React.ReactNode) => (
    <motion.div
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 450, damping: 28 }}
      className="inline-block w-full sm:w-auto"
    >
      {node}
    </motion.div>
  );

  if (externalMainSite) {
    const configured = isMainWebsiteConfigured();
    if (configured) {
      return wrapInteractive(
        <a
          href={SITE_CONFIG.mainWebsiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            trackEvent('main_website_click', { label, location: trackingLocation });
            onClick?.();
          }}
          className={cn(baseStyles, variantStyles, className)}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
          />
          <span className="relative z-10">{label}</span>
          <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      );
    }

    return wrapInteractive(
      <Link
        to="/contact?tab=property-management&source=manage-property"
        onClick={() => {
          trackEvent('main_website_click', {
            label,
            location: trackingLocation,
            fallbackToEnquiry: true,
          });
          onClick?.();
        }}
        className={cn(baseStyles, variantStyles, className)}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
        />
        <span className="relative z-10">{label}</span>
        <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    );
  }

  if (to.startsWith('#')) {
    return wrapInteractive(
      <a
        href={to}
        onClick={() => {
          trackEvent('cta_click', { label, location: trackingLocation, target: to });
          onClick?.();
        }}
        className={cn(baseStyles, variantStyles, className)}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
        />
        <span className="relative z-10">{label}</span>
        <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      </a>
    );
  }

  return wrapInteractive(
    <Link
      to={to}
      onClick={() => {
        trackEvent('cta_click', { label, location: trackingLocation, target: to });
        onClick?.();
      }}
      className={cn(baseStyles, variantStyles, className)}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
      />
      <span className="relative z-10">{label}</span>
      <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  );
};
