import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Building2, CheckCircle2 } from 'lucide-react';
import { CATEGORY_GROUPS, PROPERTY_CATEGORIES_DATA } from '@/data/propertyCategories';
import { ARCHITECTURAL_IMAGES } from '@/assets/images';
import { cn } from '@/lib/utils';

interface PropertyCategoryGalleryProps {
  compact?: boolean;
  theme?: 'dark' | 'light';
  palette?: 'classic' | 'botanical';
}

export const PropertyCategoryGallery: React.FC<PropertyCategoryGalleryProps> = ({
  compact = false,
  theme = 'dark',
  palette = 'classic',
}) => {
  const [activeGroup, setActiveGroup] = useState<(typeof CATEGORY_GROUPS)[number]>('All');
  const filteredCategories =
    activeGroup === 'All'
      ? PROPERTY_CATEGORIES_DATA
      : PROPERTY_CATEGORIES_DATA.filter((item) => item.group === activeGroup);

  const [selectedId, setSelectedId] = useState<string>(PROPERTY_CATEGORIES_DATA[0].id);

  const activeCategory =
    filteredCategories.find((item) => item.id === selectedId) ?? filteredCategories[0];

  const isBotanical = palette === 'botanical';
  const isLight = theme === 'light';
  const activeImage = ARCHITECTURAL_IMAGES[activeCategory.imageKey];

  return (
    <div className="space-y-6">
      {/* Group Filter Tabs */}
      <div
        className={cn(
          'flex flex-wrap items-center justify-between gap-4 border-b pb-4',
          isBotanical ? 'border-[#173F35]/20' : 'border-[#FFFFFF]/20'
        )}
      >
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Property category groups">
          {CATEGORY_GROUPS.map((group) => {
            const active = activeGroup === group;
            return (
              <motion.button
                key={group}
                type="button"
                role="tab"
                aria-selected={active}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  setActiveGroup(group);
                  const first =
                    group === 'All'
                      ? PROPERTY_CATEGORIES_DATA[0]
                      : PROPERTY_CATEGORIES_DATA.find((c) => c.group === group);
                  if (first) setSelectedId(first.id);
                }}
                className={cn(
                  'relative overflow-hidden border px-4 py-2 font-mono-tech text-[11px] tracking-[0.2em] uppercase transition-colors',
                  isBotanical
                    ? active
                      ? 'border-[#173F35] font-semibold text-[#FFFFFF]'
                      : 'liquid-glass-white border-[#173F35]/20 text-[#173F35] hover:border-[#173F35]'
                    : active
                      ? 'border-[#FFFFFF] font-semibold text-[#101613]'
                      : isLight
                        ? 'liquid-glass-light text-[#173F35] hover:border-[#173F35]'
                        : 'liquid-glass-dark text-[#D8E7E0] hover:border-[#FFFFFF] hover:text-[#F4F0E6]'
                )}
              >
                {active && (
                  <motion.span
                    layoutId={`category-filter-pill-${theme}-${palette}`}
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className={cn('absolute inset-0', isBotanical ? 'bg-[#173F35]' : 'bg-[#A77B4F]')}
                  />
                )}
                <span className="relative z-10">{group}</span>
              </motion.button>
            );
          })}
        </div>

        <p
          className={cn(
            'font-mono-tech text-[10px] tracking-[0.18em] uppercase',
            isBotanical ? 'text-[#265E50]' : isLight ? 'text-[#173F35]/75' : 'text-[#B8AD9B]'
          )}
        >
          Active Practice Coverage · Scoped Per Property
        </p>
      </div>

      {/* Interactive Split Gallery */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Interactive Selector List */}
        <div className="lg:col-span-5">
          <div
            className={cn(
              'divide-y border-t border-b',
              isBotanical
                ? 'divide-[#173F35]/15 border-[#173F35]/20 bg-[#FFFFFF]'
                : 'divide-[#FFFFFF]/15 border-[#FFFFFF]/20'
            )}
          >
            {filteredCategories.map((category, idx) => {
              const selected = category.id === activeCategory.id;
              return (
                <motion.button
                  key={category.id}
                  type="button"
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setSelectedId(category.id)}
                  className={cn(
                    'group relative flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left transition-all duration-200',
                    isBotanical
                      ? selected
                        ? 'text-[#FFFFFF]'
                        : 'text-[#0E2821] hover:bg-[#EBF2EE]'
                      : selected
                        ? 'text-[#F4F0E6]'
                        : isLight
                          ? 'bg-[#fcfaf5]/60 text-[#101613] hover:bg-[#173F35]/6'
                          : 'bg-[#101613]/40 text-[#F4F0E6]/80 hover:bg-[#173F35]/25'
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId={`category-active-row-${theme}-${palette}`}
                      transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                      className={cn(
                        'absolute inset-0',
                        isBotanical ? 'bg-gradient-to-r from-[#173F35] to-[#0E2821]' : 'bg-[#173F35]'
                      )}
                    />
                  )}
                  <div className="relative z-10 flex items-baseline gap-3.5">
                    <span
                      className={cn(
                        'font-mono-tech text-[11px]',
                        isBotanical
                          ? selected
                            ? 'text-[#C2D6CD]'
                            : 'text-[#265E50]'
                          : 'text-[#A77B4F]'
                      )}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <p className="font-display text-xl font-medium sm:text-2xl">
                        {category.title}
                      </p>
                      <p
                        className={cn(
                          'mt-0.5 font-mono-tech text-[10px] tracking-[0.16em] uppercase',
                          isBotanical
                            ? selected
                              ? 'text-[#C2D6CD]'
                              : 'text-[#265E50]'
                            : selected
                              ? 'text-[#B8AD9B]'
                              : isLight
                                ? 'text-[#173F35]/70'
                                : 'text-[#B8AD9B]/75'
                        )}
                      >
                        {category.group}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className={cn(
                      'relative z-10 h-4 w-4 shrink-0 transition-transform duration-200',
                      selected
                        ? isBotanical
                          ? 'translate-x-0 text-[#FFFFFF]'
                          : 'translate-x-0 text-[#A77B4F]'
                        : '-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                    )}
                  />
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Right Spotlight Liquid Glass Panel */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory.id}
              initial={{ opacity: 0, y: 14, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.99 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                'flex h-full flex-col overflow-hidden',
                isBotanical
                  ? 'liquid-glass-white text-[#0E2821]'
                  : isLight
                    ? 'liquid-glass-light text-[#101613]'
                    : 'liquid-glass-dark text-[#F4F0E6]'
              )}
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-[#173F35]">
                <motion.img
                  initial={{ scale: 1.07 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  src={activeImage.src}
                  alt={activeImage.alt}
                  className="h-full w-full object-cover"
                />
                <div
                  className={cn(
                    'absolute inset-0 bg-gradient-to-t via-transparent to-transparent',
                    isBotanical ? 'from-[#0E2821]/85' : 'from-[#101613]/85'
                  )}
                />
                <div className="absolute right-6 bottom-5 left-6 flex items-end justify-between">
                  <div>
                    <span
                      className={cn(
                        'font-mono-tech text-[10px] tracking-[0.22em] uppercase',
                        isBotanical ? 'text-[#C2D6CD]' : 'text-[#A77B4F]'
                      )}
                    >
                      {activeCategory.group} CATEGORY
                    </span>
                    <h3 className="mt-1 font-display text-3xl text-[#FFFFFF] sm:text-4xl">
                      {activeCategory.title}
                    </h3>
                  </div>
                  <Building2
                    className={cn(
                      'hidden h-6 w-6 sm:block',
                      isBotanical ? 'text-[#C2D6CD]' : 'text-[#A77B4F]'
                    )}
                  />
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <p
                    className={cn(
                      'text-base leading-relaxed',
                      isBotanical
                        ? 'text-[#173F35]'
                        : isLight
                          ? 'text-[#173F35]/90'
                          : 'text-[#F4F0E6]/85'
                    )}
                  >
                    {compact ? activeCategory.shortDescription : activeCategory.description}
                  </p>

                  <div
                    className={cn(
                      'mt-5 grid grid-cols-1 gap-4 border-t pt-5 sm:grid-cols-2',
                      isBotanical ? 'border-[#173F35]/15' : 'border-[#FFFFFF]/20'
                    )}
                  >
                    <div
                      className={cn(
                        'p-4 transition-colors',
                        isBotanical
                          ? 'liquid-glass-sage'
                          : isLight
                            ? 'liquid-glass-light hover:border-[#173F35]'
                            : 'liquid-glass-dark hover:border-[#FFFFFF]/55'
                      )}
                    >
                      <div
                        className={cn(
                          'flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.18em] uppercase',
                          isBotanical ? 'text-[#173F35]' : 'text-[#A77B4F]'
                        )}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Property Management</span>
                      </div>
                      <p
                        className={cn(
                          'mt-2 text-xs leading-relaxed',
                          isBotanical
                            ? 'text-[#0E2821]'
                            : isLight
                              ? 'text-[#101613]/80'
                              : 'text-[#B8AD9B]'
                        )}
                      >
                        {activeCategory.managementAvailable}
                      </p>
                    </div>

                    <div
                      className={cn(
                        'p-4 transition-colors',
                        isBotanical
                          ? 'bg-[#FFFFFF] border border-[#173F35]/20'
                          : isLight
                            ? 'liquid-glass-light hover:border-[#173F35]'
                            : 'liquid-glass-dark hover:border-[#FFFFFF]/55'
                      )}
                    >
                      <div
                        className={cn(
                          'flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.18em] uppercase',
                          isBotanical ? 'text-[#173F35]' : 'text-[#A77B4F]'
                        )}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Real Estate Consultancy</span>
                      </div>
                      <p
                        className={cn(
                          'mt-2 text-xs leading-relaxed',
                          isBotanical
                            ? 'text-[#0E2821]'
                            : isLight
                              ? 'text-[#101613]/80'
                              : 'text-[#B8AD9B]'
                        )}
                      >
                        {activeCategory.consultancyAvailable}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    to={`/contact?tab=${activeCategory.enquiryType}&category=${encodeURIComponent(activeCategory.title)}`}
                    className={cn(
                      'inline-flex items-center gap-2 border px-5 py-3 text-xs font-semibold tracking-[0.18em] uppercase transition-all active:scale-[0.98]',
                      isBotanical
                        ? 'border-[#173F35] bg-[#173F35] text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#173F35]'
                        : isLight
                          ? 'border-[#173F35] bg-[#173F35] text-[#FFFFFF] hover:bg-transparent hover:text-[#101613]'
                          : 'border-[#FFFFFF]/30 bg-[#A77B4F] text-[#101613] hover:border-[#FFFFFF] hover:bg-transparent hover:text-[#FFFFFF]'
                    )}
                  >
                    <span>Discuss {activeCategory.title}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/property-management"
                    className={cn(
                      'inline-flex items-center gap-2 border px-4 py-3 text-xs font-medium tracking-[0.18em] uppercase transition-all active:scale-[0.98]',
                      isBotanical
                        ? 'border-[#173F35]/35 bg-[#FFFFFF] text-[#173F35] hover:border-[#173F35] hover:bg-[#173F35] hover:text-[#FFFFFF]'
                        : isLight
                          ? 'border-[#173F35]/35 bg-[#FFFFFF] text-[#173F35] hover:border-[#173F35] hover:bg-[#173F35] hover:text-[#FFFFFF]'
                          : 'border-[#FFFFFF]/30 text-[#F4F0E6] hover:border-[#FFFFFF]'
                    )}
                  >
                    <span>Management Scope</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
