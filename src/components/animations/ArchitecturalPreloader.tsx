import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import sdLogo from '@/assets/sd-logo.png';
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
    }, 1150);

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
          { opacity: 0, scale: 0.9, y: 10 },
          { opacity: 1, scale: 1, y: 0, duration: 0.36, ease: 'power3.out' }
        );
      }

      if (wordmarkRef.current) {
        tl.fromTo(
          wordmarkRef.current,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.28, ease: 'power3.out' },
          '-=0.16'
        );
      }

      tl.to(containerRef.current, {
        clipPath: 'inset(0 0 100% 0)',
        duration: 0.36,
        delay: 0.14,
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
        <div
          ref={logoWrapRef}
          className="border border-[#A77B4F]/60 bg-[#FFFFFF] p-2.5 shadow-[0_18px_44px_rgba(0,0,0,0.45)] opacity-0"
        >
          <img
            src={sdLogo}
            alt="SD Consulting official logo"
            className="h-20 w-20 object-contain"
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
          'mt-12 border border-[#B8AD9B]/25 px-4 py-1.5 font-mono-tech text-[10px] tracking-[0.22em] text-[#B8AD9B] uppercase transition-colors hover:border-[#A77B4F] hover:text-[#F4F0E6]'
        )}
      >
        Enter
      </button>
    </div>
  );
};
