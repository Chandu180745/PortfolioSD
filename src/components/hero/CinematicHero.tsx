import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ARCHITECTURAL_IMAGES } from '@/assets/images';
import { BRAND_DATA } from '@/data/brand';
import { ActionButton } from '@/components/animations/ActionButton';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { ArchitecturalImageKey } from '@/types';

const HERO_PLATES: {
  id: string;
  imageKey: ArchitecturalImageKey;
}[] = [
  { id: 'villa', imageKey: 'heroVilla' },
  { id: 'commercial', imageKey: 'commercialTower' },
  { id: 'residential', imageKey: 'residentialApartments' },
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
    <section className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden bg-[#101613] pt-24 pb-8 text-[#F4F0E6] md:block md:min-h-[min(100svh,60rem)] md:pt-32 md:pb-14 lg:pb-16">
      {/* Multi-Plate Architectural Background Carousel */}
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
            fetchPriority={plateIdx === 0 ? 'high' : 'auto'}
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
          stroke="#FFFFFF"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
      </svg>

      {/* STRICT MOBILE: Full-Screen Composition Filling the Screen (No Ticker / Next Section Peeking) */}
      <div className="relative z-10 mx-auto flex w-full max-w-[96rem] flex-1 flex-col justify-between px-4 md:hidden">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-1 flex-col justify-center gap-6 py-6"
        >
          <h1 className="font-display text-[clamp(2.45rem,10.8vw,3.5rem)] leading-[0.98] font-medium tracking-tight text-[#F4F0E6]">
            <span className="block">YOUR PROPERTY.</span>
            <span className="block text-[#A77B4F]">OUR RESPONSIBILITY.</span>
          </h1>

          <p className="max-w-md text-[1.0625rem] leading-relaxed text-[#F4F0E6]/88">
            {BRAND_DATA.heroSupportingText}
          </p>
        </motion.div>

        <div className="pt-2">
          <ActionButton
            label="Explore More"
            to="/about"
            variant="primary"
            className="w-full"
            trackingLocation="homepage-hero-mobile"
          />
        </div>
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
