import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);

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
  parallax = true,
  priority = false,
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !wrapperRef.current || !imgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wrapperRef.current,
        { clipPath: 'inset(8% 0 8% 0)', opacity: 0.7 },
        {
          clipPath: 'inset(0% 0 0% 0)',
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: 'top 88%',
            once: true,
          },
        }
      );

      if (parallax) {
        gsap.fromTo(
          imgRef.current,
          { scale: 1.09, yPercent: -3 },
          {
            scale: 1.09,
            yPercent: 3,
            ease: 'none',
            scrollTrigger: {
              trigger: wrapperRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      }
    }, wrapperRef);

    return () => ctx.revert();
  }, [parallax, reducedMotion]);

  return (
    <div
      ref={wrapperRef}
      className={cn(
        'group relative overflow-hidden border border-[#B8AD9B]/25 bg-[#101613]',
        aspectRatio,
        className
      )}
    >
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101613]/65 via-transparent to-[#101613]/15" />

      {/* Architectural corner registration ticks */}
      <span className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t border-l border-[#A77B4F]/80" />
      <span className="pointer-events-none absolute top-3 right-3 h-3 w-3 border-t border-r border-[#A77B4F]/80" />
      <span className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-[#A77B4F]/80" />
      <span className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-[#A77B4F]/80" />

      {coordinateLabel && (
        <div className="pointer-events-none absolute right-5 bottom-4 left-5 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.2em] text-[#F4F0E6]/85 uppercase">
          <span>{coordinateLabel}</span>
          <span className="hidden text-[#A77B4F] sm:inline">SD / HYD</span>
        </div>
      )}
    </div>
  );
};
