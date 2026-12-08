import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import sdLogoLight from '@/assets/sd-logo-light.png';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';

interface ArchitecturalPreloaderProps {
  onComplete: () => void;
}

export const ArchitecturalPreloader: React.FC<ArchitecturalPreloaderProps> = ({ onComplete }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      onComplete();
      return;
    }

    const safetyTimer = window.setTimeout(() => {
      onComplete();
    }, 700);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          window.clearTimeout(safetyTimer);
          onComplete();
        },
      });

      if (logoWrapRef.current) {
        tl.fromTo(
          logoWrapRef.current,
          { opacity: 0, scale: 0.94, y: 6 },
          { opacity: 1, scale: 1, y: 0, duration: 0.22, ease: 'power3.out' }
        );
      }

      if (wordmarkRef.current) {
        tl.fromTo(
          wordmarkRef.current,
          { opacity: 0, y: 6 },
          { opacity: 1, y: 0, duration: 0.18, ease: 'power3.out' },
          '-=0.1'
        );
      }

      tl.to(containerRef.current, {
        clipPath: 'inset(0 0 100% 0)',
        duration: 0.24,
        delay: 0.06,
        ease: 'power4.inOut',
      });
    }, containerRef);

    return () => {
      window.clearTimeout(safetyTimer);
      ctx.revert();
    };
  }, [onComplete, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      ref={containerRef}
      style={{ clipPath: 'inset(0 0 0% 0)' }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#101613] text-[#F4F0E6]"
      aria-label="Loading SD Consulting"
    >
      <div className="architectural-grid-lines pointer-events-none absolute inset-0 opacity-35" />

      <div className="relative flex flex-col items-center gap-6 px-6 text-center">
        <div ref={logoWrapRef} className="opacity-0">
          <img
            src={sdLogoLight}
            alt="SD Consulting official logo"
            className="h-22 w-22 object-contain"
          />
        </div>

        <div ref={wordmarkRef} className="opacity-0">
          <p className="font-display text-xl tracking-[0.34em] text-[#F4F0E6] uppercase">
            SD CONSULTING
          </p>
          <p className="mt-2 font-mono-tech text-[10px] tracking-[0.28em] text-[#A77B4F] uppercase">
            YOUR PROPERTY. OUR RESPONSIBILITY.
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onComplete}
        className={cn(
          'mt-12 border border-[#FFFFFF]/30 px-4 py-1.5 font-mono-tech text-[10px] tracking-[0.22em] text-[#FFFFFF]/80 uppercase transition-colors hover:border-[#FFFFFF] hover:text-[#FFFFFF]'
        )}
      >
        Enter
      </button>
    </div>
  );
};
