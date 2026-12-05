import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Info } from 'lucide-react';
import { PROPERTY_MANAGEMENT_SERVICES } from '@/data/propertyManagement';
import { ARCHITECTURAL_IMAGES } from '@/assets/images';
import { cn } from '@/lib/utils';

const SERVICE_FILTERS = [
  { id: 'all', label: 'All 15 Modules', ids: null },
  {
    id: 'tenancy',
    label: 'Onboarding & Tenancy',
    ids: [
      'onboarding-assessment',
      'tenant-sourcing-screening',
      'rental-lease-administration',
      'tenant-coordination-support',
      'handover-exit-management',
    ],
  },
  {
    id: 'finance',
    label: 'Finance & Documentation',
    ids: [
      'financial-rent-coordination',
      'utilities-administration',
      'documentation-agreement-management',
      'owner-communication-reporting',
    ],
  },
  {
    id: 'upkeep',
    label: 'Inspections & Upkeep',
    ids: [
      'property-inspections',
      'repairs-maintenance',
      'vendor-coordination',
      'vacant-property-supervision',
    ],
  },
  {
    id: 'assets',
    label: 'Commercial & Industrial',
    ids: ['commercial-property-management', 'industrial-warehouse-management'],
  },
] as const;

export const InteractiveServiceExplorer: React.FC = () => {
  const [filterId, setFilterId] = useState<(typeof SERVICE_FILTERS)[number]['id']>('all');
  const currentFilter = SERVICE_FILTERS.find((f) => f.id === filterId) ?? SERVICE_FILTERS[0];
  const visibleServices = currentFilter.ids
    ? PROPERTY_MANAGEMENT_SERVICES.filter((s) =>
        (currentFilter.ids as readonly string[]).includes(s.id)
      )
    : PROPERTY_MANAGEMENT_SERVICES;

  const [activeId, setActiveId] = useState<string>(PROPERTY_MANAGEMENT_SERVICES[0].id);

  const activeIndex = Math.max(
    0,
    visibleServices.findIndex((s) => s.id === activeId)
  );
  const activeService = visibleServices[activeIndex] ?? visibleServices[0];
  const image = ARCHITECTURAL_IMAGES[activeService.imageKey];

  const handleFilterChange = (id: (typeof SERVICE_FILTERS)[number]['id']) => {
    setFilterId(id);
    const nextFilter = SERVICE_FILTERS.find((f) => f.id === id);
    if (nextFilter?.ids && nextFilter.ids.length > 0) {
      setActiveId(nextFilter.ids[0]);
    } else {
      setActiveId(PROPERTY_MANAGEMENT_SERVICES[0].id);
    }
  };

  const stepModule = (delta: number) => {
    const nextIdx = (activeIndex + delta + visibleServices.length) % visibleServices.length;
    setActiveId(visibleServices[nextIdx].id);
  };

  return (
    <div className="space-y-6">
      {/* Interactive Filter Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#173F35]/20 pb-4">
        <div className="flex flex-wrap gap-2">
          {SERVICE_FILTERS.map((f) => {
            const active = f.id === filterId;
            return (
              <motion.button
                key={f.id}
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => handleFilterChange(f.id)}
                className={cn(
                  'relative overflow-hidden border px-3.5 py-2 font-mono-tech text-[10px] tracking-[0.18em] uppercase transition-colors',
                  active
                    ? 'border-[#173F35] text-[#FFFFFF]'
                    : 'liquid-glass-white border-[#173F35]/20 text-[#173F35] hover:border-[#173F35]'
                )}
              >
                {active && (
                  <motion.span
                    layoutId="pm-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-[#173F35]"
                  />
                )}
                <span className="relative z-10">{f.label}</span>
              </motion.button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => stepModule(-1)}
            aria-label="Previous service module"
            className="flex h-8 w-8 items-center justify-center border border-[#173F35]/25 bg-[#FFFFFF] text-[#173F35] transition-colors hover:border-[#173F35] hover:bg-[#173F35] hover:text-[#FFFFFF]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
          </button>
          <span className="bg-[#EBF2EE] px-2.5 py-1 font-mono-tech text-[10px] font-medium tracking-[0.18em] text-[#173F35] uppercase">
            {String(activeIndex + 1).padStart(2, '0')} /{' '}
            {String(visibleServices.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={() => stepModule(1)}
            aria-label="Next service module"
            className="flex h-8 w-8 items-center justify-center border border-[#173F35]/25 bg-[#FFFFFF] text-[#173F35] transition-colors hover:border-[#173F35] hover:bg-[#173F35] hover:text-[#FFFFFF]"
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Interactive Index Rail */}
        <div className="lg:col-span-5">
          <div className="divide-y divide-[#173F35]/15 border border-[#173F35]/20 bg-[#FFFFFF]">
            {visibleServices.map((service) => {
              const isActive = service.id === activeService.id;
              return (
                <motion.button
                  key={service.id}
                  id={service.id}
                  type="button"
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setActiveId(service.id)}
                  className={cn(
                    'group relative flex w-full items-start justify-between gap-4 px-4 py-3 text-left transition-colors',
                    isActive ? 'text-[#FFFFFF]' : 'text-[#0E2821] hover:bg-[#EBF2EE]/65'
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="pm-service-active-bg"
                      transition={{ type: 'spring', stiffness: 390, damping: 34 }}
                      className="absolute inset-0 bg-gradient-to-r from-[#173F35] to-[#173F35]"
                    />
                  )}
                  <div className="relative z-10 flex items-baseline gap-3.5">
                    <span
                      className={cn(
                        'font-mono-tech text-xs font-medium',
                        isActive ? 'text-[#C2D6CD]' : 'text-[#265E50]'
                      )}
                    >
                      {service.number}
                    </span>
                    <div>
                      <p className="font-display text-xl font-medium">{service.title}</p>
                      {service.subtitle && (
                        <p
                          className={cn(
                            'mt-0.5 text-xs',
                            isActive ? 'text-[#D8E7E0]' : 'text-[#265E50]'
                          )}
                        >
                          {service.subtitle}
                        </p>
                      )}
                    </div>
                  </div>
                  <ArrowRight
                    className={cn(
                      'relative z-10 mt-1.5 h-4 w-4 shrink-0 transition-transform duration-200',
                      isActive
                        ? 'text-[#FFFFFF]'
                        : 'text-[#265E50]/45 group-hover:translate-x-1 group-hover:text-[#173F35]'
                    )}
                  />
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Right Sticky Glassmorphic Dossier */}
        <div className="lg:col-span-7">
          <div className="lg:sticky lg:top-24">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeService.id}
                initial={{ opacity: 0, y: 16, clipPath: 'inset(0 0 8% 0)' }}
                animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                className="liquid-glass-white overflow-hidden text-[#0E2821]"
              >
                <div className="relative aspect-[16/8] overflow-hidden bg-[#173F35]">
                  <motion.img
                    initial={{ scale: 1.09 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    src={image.src}
                    alt={image.alt}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E2821]/90 via-[#173F35]/30 to-transparent" />
                  <div className="absolute right-6 bottom-5 left-6 flex items-end justify-between gap-4">
                    <div>
                      <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#C2D6CD] uppercase">
                        SERVICE MODULE {activeService.number} / 15
                      </span>
                      <h3 className="mt-1 font-display text-3xl font-medium text-[#FFFFFF] sm:text-4xl">
                        {activeService.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="space-y-6 p-6 sm:p-7">
                  <p className="text-base leading-relaxed text-[#173F35]">
                    {activeService.description}
                  </p>

                  <div>
                    <h4 className="font-mono-tech text-[11px] font-medium tracking-[0.2em] text-[#265E50] uppercase">
                      Included Coordination Activities
                    </h4>
                    <ul className="mt-3.5 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                      {activeService.services.map((item, idx) => (
                        <motion.li
                          key={item}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: Math.min(idx * 0.02, 0.25), duration: 0.25 }}
                          className="flex items-start gap-2.5 text-sm text-[#0E2821]"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#173F35]" />
                          <span>{item}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {activeService.highlights && activeService.highlights.length > 0 && (
                    <div className="liquid-glass-sage p-4">
                      <p className="font-mono-tech text-[10px] font-medium tracking-[0.2em] text-[#173F35] uppercase">
                        Owner Visibility
                      </p>
                      <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {activeService.highlights.map((h) => (
                          <p key={h} className="text-xs font-medium text-[#0E2821]">
                            • {h}
                          </p>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeService.workflow && (
                    <div className="border-t border-[#173F35]/15 pt-4">
                      <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#265E50] uppercase">
                        {activeService.workflow.title}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        {activeService.workflow.steps.map((step, i) => (
                          <React.Fragment key={step}>
                            <span className="border border-[#173F35]/20 bg-[#EBF2EE] px-2.5 py-1 font-mono-tech text-[10px] tracking-wider text-[#0E2821] uppercase">
                              {step}
                            </span>
                            {i < activeService.workflow!.steps.length - 1 && (
                              <span className="text-xs text-[#265E50]">&rarr;</span>
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeService.importantNotes && activeService.importantNotes.length > 0 && (
                    <div className="liquid-glass-sage border-l-2 border-l-[#173F35] p-4">
                      <div className="flex items-center gap-2 font-mono-tech text-[10px] font-medium tracking-[0.18em] text-[#173F35] uppercase">
                        <Info className="h-3.5 w-3.5 text-[#173F35]" />
                        <span>Governance &amp; Scope Clarity</span>
                      </div>
                      <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#0E2821]/85">
                        {activeService.importantNotes.map((note) => (
                          <li key={note}>{note}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#173F35]/15 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {activeService.relatedCategories.map((cat) => (
                        <span
                          key={cat}
                          className="border border-[#173F35]/20 bg-[#FFFFFF] px-2.5 py-1 font-mono-tech text-[10px] text-[#173F35] uppercase"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>

                    {activeService.ctaTo.startsWith('#') ? (
                      <a
                        href={activeService.ctaTo}
                        className="inline-flex items-center gap-2 border border-[#173F35] bg-[#173F35] px-5 py-2.5 text-xs font-medium tracking-[0.18em] text-[#FFFFFF] uppercase transition-all hover:bg-[#FFFFFF] hover:text-[#173F35] active:scale-[0.98]"
                      >
                        <span>{activeService.ctaLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <Link
                        to={activeService.ctaTo}
                        className="inline-flex items-center gap-2 border border-[#173F35] bg-[#173F35] px-5 py-2.5 text-xs font-medium tracking-[0.18em] text-[#FFFFFF] uppercase transition-all hover:bg-[#FFFFFF] hover:text-[#173F35] active:scale-[0.98]"
                      >
                        <span>{activeService.ctaLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};
