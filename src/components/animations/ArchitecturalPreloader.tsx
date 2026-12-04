import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);

interface ArchitecturalPreloaderProps {
  onComplete: () => void;
}

export const ArchitecturalPreloader: React.FC<ArchitecturalPreloaderProps> = ({ onComplete }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<SVGRectElement>(null);
  const pillarsRef = useRef<SVGPathElement>(null);
  const monogramRef = useRef<SVGTextElement>(null);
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

      if (frameRef.current) {
        const len = frameRef.current.getTotalLength();
        gsap.set(frameRef.current, { strokeDasharray: len, strokeDashoffset: len });
        tl.to(frameRef.current, {
          strokeDashoffset: 0,
          duration: 0.32,
          ease: 'power3.inOut',
        });
      }

      if (pillarsRef.current) {
        const len = pillarsRef.current.getTotalLength();
        gsap.set(pillarsRef.current, { strokeDasharray: len, strokeDashoffset: len });
        tl.to(
          pillarsRef.current,
          {
            strokeDashoffset: 0,
            duration: 0.25,
            ease: 'power2.out',
          },
          '-=0.18'
        );
      }

      if (monogramRef.current) {
        tl.fromTo(
          monogramRef.current,
          { opacity: 0, y: 6 },
          { opacity: 1, y: 0, duration: 0.24, ease: 'power3.out' },
          '-=0.15'
        );
      }

      if (wordmarkRef.current) {
        tl.fromTo(
          wordmarkRef.current,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.24, ease: 'power3.out' },
          '-=0.15'
        );
      }

      tl.to(containerRef.current, {
        clipPath: 'inset(0 0 100% 0)',
        duration: 0.36,
        delay: 0.1,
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
        <svg viewBox="0 0 80 80" fill="none" className="h-20 w-20" aria-hidden="true">
          <rect
            ref={frameRef}
            x="4"
            y="4"
            width="72"
            height="72"
            stroke="#A77B4F"
            strokeWidth="1.5"
          />
          <path
            ref={pillarsRef}
            d="M15 12V68M65 12V68M15 68H65"
            stroke="#173F35"
            strokeWidth="1.25"
          />
          <text
            ref={monogramRef}
            x="40"
            y="49"
            textAnchor="middle"
            fill="#F4F0E6"
            className="opacity-0"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '30px',
              fontWeight: 600,
              letterSpacing: '0.12em',
            }}
          >
            SD
          </text>
        </svg>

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
