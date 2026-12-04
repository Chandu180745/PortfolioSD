import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { ARCHITECTURAL_IMAGES } from '@/assets/images';
import { BRAND_DATA } from '@/data/brand';
import { ActionButton } from '@/components/animations/ActionButton';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { ArchitecturalImageKey } from '@/types';

const HERO_PLATES: {
  id: string;
  code: string;
  label: string;
  imageKey: ArchitecturalImageKey;
}[] = [
  { id: 'villa', code: '01', label: 'Villa Stewardship', imageKey: 'heroVilla' },
  { id: 'commercial', code: '02', label: 'Commercial Advisory', imageKey: 'commercialTower' },
  { id: 'residential', code: '03', label: 'Residential Enclaves', imageKey: 'residentialApartments' },
];

export const CinematicHero: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [plateIdx, setPlateIdx] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = setInterval(() => {
      setPlateIdx((prev) => (prev + 1) % HERO_PLATES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [reducedMotion]);

  const activePlate = HERO_PLATES[plateIdx];
  const heroImage = ARCHITECTURAL_IMAGES[activePlate.imageKey];

  return (
    <section className="relative flex min-h-[min(100svh,60rem)] items-end overflow-hidden bg-[#101613] pt-28 pb-10 text-[#F4F0E6] sm:pt-32 sm:pb-14 lg:pb-16">
      {/* Multi-Plate Architectural Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <AnimatePresence mode="sync">
          <motion.img
            key={activePlate.id}
            src={heroImage.src}
            alt={heroImage.alt}
            initial={reducedMotion ? { opacity: 0.72 } : { opacity: 0, scale: 1.06 }}
            animate={reducedMotion ? { opacity: 0.72 } : { opacity: 0.74, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            loading="eager"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-[#101613] via-[#101613]/55 to-[#101613]/40" />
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
          stroke="#A77B4F"
          strokeOpacity="0.28"
          strokeWidth="1"
        />
      </svg>

      <div className="relative z-10 mx-auto w-full max-w-[90rem] 2xl:max-w-[100rem] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-8"
          >
            <div className="liquid-glass-dark mb-5 inline-flex max-w-full items-center gap-2.5 px-3 py-1.5 sm:mb-6 sm:gap-3 sm:px-3.5">
              <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-[#A77B4F]" />
              <span className="font-mono-tech text-[9px] tracking-[0.18em] text-[#F4F0E6] uppercase sm:text-[10px] sm:tracking-[0.26em]">
                {BRAND_DATA.heroSubheading}
              </span>
            </div>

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

          {/* Right Standalone Scroll Cue */}
          <div className="flex justify-start lg:col-span-4 lg:justify-end">
            <a
              href="#company-intro"
              aria-label="Scroll to company introduction"
              className="group inline-flex items-center gap-4 font-mono-tech text-[10px] tracking-[0.24em] text-[#F4F0E6]/85 uppercase transition-colors hover:text-[#A77B4F]"
            >
              <span>Scroll to Explore</span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B8AD9B]/40 transition-all duration-300 group-hover:scale-110 group-hover:border-[#A77B4F]">
                <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
