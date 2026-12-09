import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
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
  const [openId, setOpenId] = useState<string | null>(PROPERTY_MANAGEMENT_SERVICES[0].id);

  const currentFilter = SERVICE_FILTERS.find((f) => f.id === filterId) ?? SERVICE_FILTERS[0];
  const visibleServices = currentFilter.ids
    ? PROPERTY_MANAGEMENT_SERVICES.filter((s) =>
        (currentFilter.ids as readonly string[]).includes(s.id)
      )
    : PROPERTY_MANAGEMENT_SERVICES;

  const handleFilterChange = (id: (typeof SERVICE_FILTERS)[number]['id']) => {
    setFilterId(id);
    const nextFilter = SERVICE_FILTERS.find((f) => f.id === id);
    if (nextFilter?.ids && nextFilter.ids.length > 0) {
      setOpenId(nextFilter.ids[0]);
    } else {
      setOpenId(PROPERTY_MANAGEMENT_SERVICES[0].id);
    }
  };

  return (
    <div className="space-y-5">
      {/* Minimal Filter Strip */}
      <div className="flex flex-wrap gap-2">
        {SERVICE_FILTERS.map((f) => {
          const active = f.id === filterId;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => handleFilterChange(f.id)}
              className={cn(
                'border px-3.5 py-2 font-mono-tech text-[10px] tracking-[0.16em] uppercase transition-colors',
                active
                  ? 'border-[#173F35] bg-[#173F35] text-[#FFFFFF]'
                  : 'border-[#173F35] bg-[#FFFFFF] text-[#173F35] hover:bg-[#EBF2EE]'
              )}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Inline Dropdown Accordion Modules with Architectural Imagery */}
      <div className="divide-y divide-[#173F35]/20 border border-[#173F35] bg-[#FFFFFF]">
        {visibleServices.map((service) => {
          const isOpen = openId === service.id;
          const img = ARCHITECTURAL_IMAGES[service.imageKey];
          return (
            <div key={service.id} id={service.id}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : service.id)}
                className={cn(
                  'flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors sm:px-6',
                  isOpen
                    ? 'bg-[#173F35] text-[#FFFFFF]'
                    : 'bg-[#FFFFFF] text-[#0E2821] hover:bg-[#F4F8F6]'
                )}
              >
                <div className="min-w-0">
                  <h3 className="font-display text-xl font-medium sm:text-2xl">{service.title}</h3>
                  {service.subtitle && (
                    <p
                      className={cn(
                        'mt-0.5 text-xs',
                        isOpen ? 'text-[#C2D6CD]' : 'text-[#265E50]'
                      )}
                    >
                      {service.subtitle}
                    </p>
                  )}
                </div>

                <ChevronDown
                  className={cn(
                    'h-4 w-4 shrink-0 transition-transform duration-200',
                    isOpen ? 'rotate-180 text-[#FFFFFF]' : 'text-[#173F35]'
                  )}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden border-t border-[#173F35]/20 bg-[#F4F8F6]"
                  >
                    <div className="grid grid-cols-1 gap-6 p-5 sm:p-6 lg:grid-cols-12">
                      <div className="lg:col-span-4">
                        <div className="overflow-hidden border border-[#173F35] bg-[#0E2821]">
                          <img
                            src={img.src}
                            alt={img.alt}
                            loading="lazy"
                            className="aspect-[16/10] w-full object-cover"
                          />
                        </div>
                      </div>

                      <div className="space-y-4 lg:col-span-8">
                        <p className="text-sm leading-relaxed text-[#173F35]">
                          {service.description}
                        </p>

                        <ul className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                          {service.services.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs text-[#0E2821] sm:text-sm"
                            >
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#173F35]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        {service.importantNotes && service.importantNotes.length > 0 && (
                          <div className="border-l-2 border-[#173F35] bg-[#FFFFFF] px-4 py-2.5 text-xs text-[#173F35]">
                            {service.importantNotes[0]}
                          </div>
                        )}

                        <div className="pt-1">
                          <Link
                            to={service.ctaTo}
                            className="inline-flex items-center gap-2 border border-[#173F35] bg-[#173F35] px-4 py-2 text-xs font-medium tracking-[0.16em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#FFFFFF] hover:text-[#173F35]"
                          >
                            <span>{service.ctaLabel}</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
};
