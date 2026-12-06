import React from 'react';
import { useInViewReveal } from '@/hooks/useInViewReveal';
import { cn } from '@/lib/utils';

interface ArchitecturalFrameImageProps {
  src: string;
  alt: string;
  aspectRatio?: string;
  coordinateLabel?: string;
  className?: string;
  parallax?: boolean;
  priority?: boolean;
}

export const ArchitecturalFrameImage: React.FC<ArchitecturalFrameImageProps> = ({
  src,
  alt,
  aspectRatio = 'aspect-[16/10]',
  coordinateLabel,
  className,
  priority = false,
}) => {
  const { ref, visible, reducedMotion } = useInViewReveal<HTMLDivElement>(priority);

  return (
    <div
      ref={ref}
      style={
        reducedMotion
          ? undefined
          : {
              transitionProperty: 'opacity, transform, clip-path',
              transitionDuration: '680ms',
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
            }
      }
      className={cn(
        'group relative overflow-hidden border border-[#B8AD9B]/25 bg-[#101613]',
        visible || reducedMotion
          ? 'translate-y-0 opacity-100 [clip-path:inset(0%_0_0_0)]'
          : 'translate-y-4 opacity-0 [clip-path:inset(8%_0_0_0)]',
        aspectRatio,
        className
      )}
    >
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101613]/65 via-transparent to-[#101613]/15 transition-opacity duration-500 group-hover:opacity-85" />

      {/* Architectural corner registration ticks with hover expansion */}
      <span className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t border-l border-[#A77B4F]/80 transition-all duration-300 group-hover:h-4 group-hover:w-4 group-hover:border-[#E8CFA9]" />
      <span className="pointer-events-none absolute top-3 right-3 h-3 w-3 border-t border-r border-[#A77B4F]/80 transition-all duration-300 group-hover:h-4 group-hover:w-4 group-hover:border-[#E8CFA9]" />
      <span className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-[#A77B4F]/80 transition-all duration-300 group-hover:h-4 group-hover:w-4 group-hover:border-[#E8CFA9]" />
      <span className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-[#A77B4F]/80 transition-all duration-300 group-hover:h-4 group-hover:w-4 group-hover:border-[#E8CFA9]" />

      {coordinateLabel && (
        <div className="pointer-events-none absolute right-5 bottom-4 left-5 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.2em] text-[#F4F0E6]/85 uppercase">
          <span>{coordinateLabel}</span>
          <span className="hidden text-[#A77B4F] sm:inline">SD / HYD</span>
        </div>
      )}
    </div>
  );
};
