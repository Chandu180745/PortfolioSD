import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ARCHITECTURAL_IMAGES } from '@/assets/images';
import { BRAND_DATA } from '@/data/brand';
import { ActionButton } from '@/components/animations/ActionButton';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';
import type { ArchitecturalImageKey } from '@/types';

const HERO_PLATES: {
  id: string;
  label: string;
  imageKey: ArchitecturalImageKey;
}[] = [
  { id: 'villa', label: 'Villas', imageKey: 'heroVilla' },
  { id: 'commercial', label: 'Commercial', imageKey: 'commercialTower' },
  { id: 'residential', label: 'Residences', imageKey: 'residentialApartments' },
];

export const CinematicHero: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [plateIdx, setPlateIdx] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = setInterval(() => {
      setPlateIdx((prev) => (prev + 1) % HERO_PLATES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [reducedMotion]);

  const activePlate = HERO_PLATES[plateIdx];
  const heroImage = ARCHITECTURAL_IMAGES[activePlate.imageKey];

  return (
    <section className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden bg-[#101613] pt-24 pb-[max(2rem,env(safe-area-inset-bottom))] text-[#F4F0E6] md:block md:min-h-[min(100svh,60rem)] md:pt-32 md:pb-14 lg:pb-16">
      {/* Multi-Plate Architectural Background Carousel */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <AnimatePresence mode="sync">
          <motion.img
            key={activePlate.id}
            src={heroImage.src}
            alt={heroImage.alt}
            initial={reducedMotion ? { opacity: 0.72 } : { opacity: 0, scale: 1.08 }}
            animate={reducedMotion ? { opacity: 0.72 } : { opacity: 0.74, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            loading="eager"
            fetchPriority={plateIdx === 0 ? 'high' : 'auto'}
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-[#101613] via-[#101613]/60 to-[#101613]/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#101613]/92 via-[#101613]/45 to-transparent" />
      </div>

      {/* Architectural Elevation SVG Line Overlay */}
      <svg
        className="pointer-events-none absolute inset-6 hidden h-[calc(100%-3rem)] w-[calc(100%-3rem)] lg:block"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <rect
          x="0.5"
          y="0.5"
          width="99.9%"
          height="99.9%"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
      </svg>

      {/* STRICT MOBILE: Content Anchored Dynamically Just Above Bottom Explore More Button */}
      <div className="relative z-10 mx-auto flex w-full max-w-[96rem] flex-1 flex-col justify-end gap-5 px-4 md:hidden">
        {/* Interactive Mobile Showcase Plate Pills */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-1.5"
        >
          {HERO_PLATES.map((plate, idx) => {
            const active = idx === plateIdx;
            return (
              <button
                key={plate.id}
                type="button"
                onClick={() => setPlateIdx(idx)}
                aria-label={`View ${plate.label} showcase`}
                className={cn(
                  'relative overflow-hidden border px-2.5 py-1 font-mono-tech text-[9px] tracking-[0.14em] uppercase transition-colors',
                  active
                    ? 'border-[#A77B4F] bg-[#101613]/85 text-[#E8CFA9]'
                    : 'border-[#FFFFFF]/20 bg-[#101613]/50 text-[#C2D6CD]/75'
                )}
              >
                {plate.label}
                {active && !reducedMotion && (
                  <motion.span
                    key={`progress-${plate.id}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 6, ease: 'linear' }}
                    style={{ transformOrigin: 'left center' }}
                    className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#A77B4F]"
                  />
                )}
              </button>
            );
          })}
        </motion.div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-3.5"
        >
          <h1 className="font-display text-[clamp(2.35rem,10.2vw,3.35rem)] leading-[0.98] font-medium tracking-tight text-[#F4F0E6]">
            <span className="block">YOUR PROPERTY.</span>
            <span className="block text-[#A77B4F]">OUR RESPONSIBILITY.</span>
          </h1>

          <p className="max-w-md text-[0.98rem] leading-relaxed text-[#F4F0E6]/88">
            {BRAND_DATA.heroSupportingText}
          </p>
        </motion.div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-2.5"
        >
          <ActionButton
            label="Explore Property Management"
            to="/property-management"
            variant="primary"
            className="w-full"
            trackingLocation="homepage-hero-mobile"
          />
          <ActionButton
            label="About & Company Dossier"
            to="/about"
            variant="secondary"
            className="w-full"
            trackingLocation="homepage-hero-mobile-about"
          />
        </motion.div>
      </div>

      {/* DESKTOP & TABLET HERO (>= md) */}
      <div className="relative z-10 mx-auto hidden w-full max-w-[96rem] px-4 sm:px-6 md:flex md:min-h-[calc(min(100svh,60rem)-11.5rem)] md:items-end lg:px-8">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          <h1 className="text-hero-fluid font-display font-medium tracking-tight text-[#F4F0E6]">
            <span className="block">YOUR PROPERTY.</span>
            <span className="block text-[#A77B4F]">OUR RESPONSIBILITY.</span>
          </h1>

          <div className="mt-7 max-w-xl">
            <p className="text-base leading-relaxed text-[#F4F0E6]/85 sm:text-lg">
              {BRAND_DATA.heroSupportingText}
            </p>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <ActionButton
              label="Explore Our Services"
              to="#business-divisions"
              variant="primary"
              trackingLocation="homepage-hero"
            />
            <ActionButton
              label="Manage Your Property"
              externalMainSite
              variant="secondary"
              trackingLocation="homepage-hero"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
