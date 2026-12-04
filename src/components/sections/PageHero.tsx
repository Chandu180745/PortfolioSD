import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ActionButton } from '@/components/animations/ActionButton';
import { ARCHITECTURAL_IMAGES } from '@/assets/images';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { ArchitecturalImageKey } from '@/types';

gsap.registerPlugin(ScrollTrigger);

interface PageHeroProps {
  eyebrow?: string;
  headline: string;
  introduction: string;
  imageKey: ArchitecturalImageKey;
  breadcrumbLabel: string;
  primaryCta?: { label: string; to: string; externalMainSite?: boolean };
  secondaryCta?: { label: string; to: string; externalMainSite?: boolean };
}

export const PageHero: React.FC<PageHeroProps> = ({
  headline,
  introduction,
  imageKey,
  breadcrumbLabel,
  primaryCta,
  secondaryCta,
}) => {
  const image = ARCHITECTURAL_IMAGES[imageKey];
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const frameRef = useRef<SVGRectElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const introRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      if (frameRef.current) {
        const len = frameRef.current.getTotalLength();
        gsap.set(frameRef.current, { strokeDasharray: len, strokeDashoffset: len });
        tl.to(frameRef.current, { strokeDashoffset: 0, duration: 1.15, ease: 'power2.inOut' }, 0.05);
      }

      if (headlineRef.current) {
        tl.fromTo(
          headlineRef.current,
          { y: 36, opacity: 0, clipPath: 'inset(0 0 100% 0)' },
          { y: 0, opacity: 1, clipPath: 'inset(0 0 0% 0)', duration: 0.9 },
          0.14
        );
      }

      if (ruleRef.current) {
        tl.fromTo(
          ruleRef.current,
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 0.85, ease: 'power3.out' },
          0.26
        );
      }

      if (introRef.current) {
        tl.fromTo(
          introRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75 },
          0.34
        );
      }

      if (ctaRef.current) {
        tl.fromTo(
          ctaRef.current,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7 },
          0.46
        );
      }

      if (cardRef.current) {
        tl.fromTo(
          cardRef.current,
          { y: 28, opacity: 0, clipPath: 'inset(0 0 14% 0)' },
          { y: 0, opacity: 1, clipPath: 'inset(0 0 0% 0)', duration: 0.95 },
          0.2
        );
      }

      if (bgRef.current) {
        tl.fromTo(
          bgRef.current,
          { scale: 1.14 },
          { scale: 1.02, duration: 1.25, ease: 'power2.out' },
          0.18
        );

        gsap.to(bgRef.current, {
          yPercent: 14,
          scale: 1.09,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        });
      }

      if (contentRef.current) {
        gsap.to(contentRef.current, {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: '50% top',
            end: 'bottom top',
            scrub: 0.5,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-[#173F35]/20 bg-[#FFFFFF] pt-28 pb-12 text-[#0E2821] sm:pt-34 sm:pb-16"
    >
      {/* Dynamic Dual-Layer Background: White Left + Deep Forest Right Wing */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 bottom-0 hidden w-2/5 bg-gradient-to-br from-[#173F35] via-[#0E2821] to-[#101613] lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(23, 63, 53, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(23, 63, 53, 0.05) 1px, transparent 1px)',
          backgroundSize: '84px 84px',
        }}
      />

      {/* Architectural SVG Perimeter Draw */}
      <svg
        className="pointer-events-none absolute inset-4 hidden h-[calc(100%-2rem)] w-[calc(100%-2rem)] lg:block"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <rect
          ref={frameRef}
          x="0.5"
          y="0.5"
          width="99.9%"
          height="99.9%"
          fill="none"
          stroke="#173F35"
          strokeOpacity="0.18"
          strokeWidth="1"
        />
      </svg>

      <div ref={contentRef} className="relative mx-auto max-w-[90rem] 2xl:max-w-[100rem] px-4 sm:px-6 lg:px-8">
        {/* Crisp Pure White & Green Breadcrumb Datum Bar */}
        <div className="liquid-glass-white mb-7 flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 font-mono-tech text-[10px] tracking-[0.16em] text-[#265E50] uppercase sm:px-5 sm:py-3 sm:text-[11px] sm:tracking-[0.2em]">
          <div className="flex items-center gap-2">
            <Link to="/" className="transition-colors hover:text-[#0E2821]">
              Home
            </Link>
            <span className="text-[#173F35]">/</span>
            <span className="font-semibold text-[#0E2821]">{breadcrumbLabel}</span>
          </div>
          <span className="bg-[#173F35] px-2.5 py-1 text-[9px] font-medium tracking-[0.2em] text-[#FFFFFF]">
            HYDERABAD · TELANGANA
          </span>
        </div>

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Typographic Composition on Pure White */}
          <div className="lg:col-span-7 lg:pr-6">
            <h1
              ref={headlineRef}
              className="text-page-hero-fluid font-display font-medium tracking-tight text-[#0E2821]"
            >
              {headline}
            </h1>

            <div
              ref={ruleRef}
              aria-hidden="true"
              className="mt-5 h-[2px] w-32 bg-gradient-to-r from-[#0E2821] via-[#173F35] to-transparent"
            />

            <p
              ref={introRef}
              className="mt-5 max-w-2xl text-base leading-relaxed text-[#173F35] sm:text-lg"
            >
              {introduction}
            </p>

            {(primaryCta || secondaryCta) && (
              <div ref={ctaRef} className="mt-8 flex flex-wrap gap-3.5">
                {primaryCta && (
                  <ActionButton
                    label={primaryCta.label}
                    to={primaryCta.to}
                    externalMainSite={primaryCta.externalMainSite}
                    variant="forest"
                    trackingLocation={`hero-${breadcrumbLabel.toLowerCase()}`}
                  />
                )}
                {secondaryCta && (
                  <ActionButton
                    label={secondaryCta.label}
                    to={secondaryCta.to}
                    externalMainSite={secondaryCta.externalMainSite}
                    variant="outline-sage"
                    trackingLocation={`hero-${breadcrumbLabel.toLowerCase()}`}
                  />
                )}
              </div>
            )}
          </div>

          {/* Right Overlapping Architectural Viewport Anchored Over Deep Forest Wing */}
          <div ref={cardRef} className="lg:col-span-5">
            <div className="border border-[#173F35]/25 bg-[#FFFFFF] p-3 shadow-[0_24px_60px_rgba(14,40,33,0.22)]">
              <div className="relative aspect-[16/11] overflow-hidden bg-[#0E2821]">
                <img
                  ref={bgRef}
                  src={image.src}
                  alt={image.alt}
                  className="h-full w-full object-cover"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E2821]/75 via-transparent to-transparent" />
                <div className="liquid-glass-forest absolute right-3 bottom-3 left-3 flex items-center justify-between gap-3 px-4 py-2.5 text-[#FFFFFF]">
                  <span className="font-mono-tech text-[10px] tracking-[0.2em] uppercase">
                    {breadcrumbLabel}
                  </span>
                  <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#C2D6CD] uppercase">
                    SD Consulting
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
