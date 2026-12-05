import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { CONSULTANCY_CORE_DIVISIONS } from '@/data/realEstateConsultancy';
import { ARCHITECTURAL_IMAGES } from '@/assets/images';
import { cn } from '@/lib/utils';

const DIVISION_IMAGES = {
  buying: ARCHITECTURAL_IMAGES.heroVilla,
  selling: ARCHITECTURAL_IMAGES.residentialApartments,
  'rental-owners': ARCHITECTURAL_IMAGES.interiorLiving,
  'rental-tenants': ARCHITECTURAL_IMAGES.commercialTower,
} as const;

export const ConsultancyAdvisoryStage: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(CONSULTANCY_CORE_DIVISIONS[0].id);
  const current =
    CONSULTANCY_CORE_DIVISIONS.find((d) => d.id === activeId) ?? CONSULTANCY_CORE_DIVISIONS[0];
  const img =
    DIVISION_IMAGES[current.id as keyof typeof DIVISION_IMAGES] ??
    ARCHITECTURAL_IMAGES.commercialTower;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Interactive Advisory Selector Rail */}
      <div className="space-y-3 lg:col-span-4">
        {CONSULTANCY_CORE_DIVISIONS.map((div, idx) => {
          const active = div.id === current.id;
          const inactiveTones = [
            'liquid-glass-white',
            'liquid-glass-sage',
            'liquid-glass-sage',
            'liquid-glass-white',
          ];
          return (
            <motion.button
              key={div.id}
              id={div.id}
              type="button"
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.985 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              onClick={() => setActiveId(div.id)}
              className={cn(
                'relative flex w-full items-start justify-between gap-4 overflow-hidden border p-5 text-left transition-colors',
                active
                  ? 'border-[#173F35] text-[#FFFFFF]'
                  : cn(
                      inactiveTones[idx % inactiveTones.length],
                      'text-[#0E2821] hover:border-[#173F35]'
                    )
              )}
            >
              {active && (
                <motion.span
                  layoutId="consultancy-advisory-active"
                  transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                  className="absolute inset-0 bg-gradient-to-r from-[#173F35] to-[#173F35]"
                />
              )}
              <div className="relative z-10">
                <span
                  className={cn(
                    'font-mono-tech text-xs',
                    active ? 'text-[#C2D6CD]' : 'text-[#265E50]'
                  )}
                >
                  {div.number}
                </span>
                <h3 className="mt-1.5 font-display text-2xl font-medium">{div.title}</h3>
              </div>
              <ArrowRight
                className={cn(
                  'relative z-10 mt-2 h-4 w-4 shrink-0 transition-transform',
                  active ? 'text-[#FFFFFF]' : 'text-[#265E50]/60'
                )}
              />
            </motion.button>
          );
        })}
      </div>

      {/* Animated Stage Content Panel */}
      <div className="lg:col-span-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 14, clipPath: 'inset(0 0 8% 0)' }}
            animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="liquid-glass-white overflow-hidden text-[#0E2821]"
          >
            <div className="relative aspect-[16/7] overflow-hidden bg-[#173F35]">
              <motion.img
                initial={{ scale: 1.08 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                src={img.src}
                alt={img.alt}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E2821]/90 via-[#173F35]/30 to-transparent" />
              <div className="absolute right-6 bottom-5 left-6 flex items-end justify-between">
                <div>
                  <span className="font-display text-4xl font-semibold text-[#C2D6CD]">
                    {current.number}
                  </span>
                  <h3 className="mt-1 font-display text-3xl text-[#FFFFFF] sm:text-4xl">
                    {current.title}
                  </h3>
                </div>
              </div>
            </div>

            <div className="space-y-6 p-6 sm:p-8">
              <p className="text-base leading-relaxed text-[#173F35]">{current.description}</p>

              <ul className="grid grid-cols-1 gap-x-6 gap-y-2.5 border-t border-[#173F35]/15 pt-5 sm:grid-cols-2">
                {current.services.map((service, idx) => (
                  <motion.li
                    key={service}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: Math.min(idx * 0.025, 0.25), duration: 0.25 }}
                    className="flex items-start gap-2.5 text-sm text-[#0E2821]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#173F35]" />
                    <span>{service}</span>
                  </motion.li>
                ))}
              </ul>

              {current.note && (
                <p className="liquid-glass-sage border-l-2 border-l-[#173F35] p-3.5 text-xs leading-relaxed text-[#173F35]">
                  {current.note}
                </p>
              )}

              <div className="pt-2">
                <Link
                  to={`/contact?tab=consultancy&purpose=${encodeURIComponent(current.title)}`}
                  className="inline-flex items-center gap-2 border border-[#173F35] bg-[#173F35] px-5 py-3 text-xs font-medium tracking-[0.18em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#FFFFFF] hover:text-[#173F35]"
                >
                  <span>Enquire for {current.title}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
