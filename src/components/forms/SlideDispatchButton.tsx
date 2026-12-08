import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Check, ChevronsRight, Loader2, Send } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SlideDispatchButtonProps {
  label: string;
  isSubmitting: boolean;
  onDispatch: () => void;
  hasValidationError?: boolean;
}

const HANDLE_SIZE_PX = 48;
const TRACK_PADDING_PX = 4;

export const SlideDispatchButton: React.FC<SlideDispatchButtonProps> = ({
  label,
  isSubmitting,
  onDispatch,
  hasValidationError = false,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const startXRef = useRef(0);
  const startProgressRef = useRef(0);
  const movedDistRef = useRef(0);

  const [maxTravel, setMaxTravel] = useState(240);
  const [isDragging, setIsDragging] = useState(false);
  const [progress, setProgress] = useState(0);
  const [locked, setLocked] = useState(false);

  const measureTrack = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setMaxTravel(Math.max(120, el.clientWidth - HANDLE_SIZE_PX - TRACK_PADDING_PX * 2));
  }, []);

  useEffect(() => {
    measureTrack();
    window.addEventListener('resize', measureTrack);
    return () => window.removeEventListener('resize', measureTrack);
  }, [measureTrack]);

  // Reset slider cleanly when submission stops (e.g. validation failure or completion)
  useEffect(() => {
    if (!isSubmitting) {
      const resetTimer = setTimeout(() => {
        setLocked(false);
        setProgress(0);
      }, 280);
      return () => clearTimeout(resetTimer);
    }
    const lockTimer = setTimeout(() => {
      setLocked(true);
      setProgress(1);
    }, 0);
    return () => clearTimeout(lockTimer);
  }, [isSubmitting]);

  const triggerCompleteSweep = () => {
    if (isSubmitting || locked) return;
    setLocked(true);
    setProgress(1);
    setTimeout(() => {
      onDispatch();
    }, 220);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isSubmitting || locked) return;
    measureTrack();
    const travel =
      trackRef.current != null
        ? Math.max(120, trackRef.current.clientWidth - HANDLE_SIZE_PX - TRACK_PADDING_PX * 2)
        : maxTravel;

    draggingRef.current = true;
    setIsDragging(true);
    startXRef.current = e.clientX;
    startProgressRef.current = progress;
    movedDistRef.current = 0;

    const onMove = (moveEvent: PointerEvent) => {
      if (!draggingRef.current) return;
      const dx = moveEvent.clientX - startXRef.current;
      movedDistRef.current = Math.max(movedDistRef.current, Math.abs(dx));
      const nextProgress = Math.min(1, Math.max(0, startProgressRef.current + dx / travel));
      setProgress(nextProgress);
    };

    const onUp = (upEvent: PointerEvent) => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);

      if (!draggingRef.current) return;
      draggingRef.current = false;
      setIsDragging(false);

      const finalDx = upEvent.clientX - startXRef.current;
      const finalProgress = Math.min(1, Math.max(0, startProgressRef.current + finalDx / travel));

      // Treat short taps (< 12px drag) OR >= 50% slides as intentional dispatch
      if (movedDistRef.current < 12 || finalProgress >= 0.5) {
        triggerCompleteSweep();
      } else {
        setProgress(0);
      }
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerCompleteSweep();
    }
  };

  const translateX = progress * maxTravel;

  return (
    <div
      ref={trackRef}
      role="button"
      tabIndex={0}
      aria-label={label}
      aria-disabled={isSubmitting}
      onPointerDown={handlePointerDown}
      onKeyDown={handleKeyDown}
      style={{ touchAction: 'none' }}
      className={cn(
        'group relative flex h-14 w-full cursor-pointer items-center overflow-hidden border bg-[#081612] select-none transition-colors sm:w-auto sm:min-w-[330px]',
        hasValidationError ? 'border-amber-500/85' : 'border-[#0E2821]',
        isSubmitting && 'cursor-wait opacity-90'
      )}
    >
      {/* Dynamic Progressive Gradient Fill */}
      <div
        aria-hidden="true"
        style={{
          width: `${Math.min(100, Math.round(progress * 100) + 14)}%`,
          transition: isDragging ? 'none' : 'width 240ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="pointer-events-none absolute inset-y-0 left-0 bg-gradient-to-r from-[#173F35] via-[#265E50] to-[#A77B4F]/85 opacity-90"
      />

      {/* Centered Slide Instruction Label */}
      <div className="pointer-events-none relative z-10 flex w-full items-center justify-center gap-2 pr-4 pl-14 font-mono-tech text-[10px] font-semibold tracking-[0.18em] text-[#FFFFFF] uppercase sm:text-[11px]">
        {isSubmitting ? (
          <span>Sending Brief...</span>
        ) : locked ? (
          <span>Dispatching Brief...</span>
        ) : (
          <>
            <span>Slide to {label}</span>
            <ChevronsRight className="h-3.5 w-3.5 text-[#E8CFA9] transition-transform duration-300 group-hover:translate-x-1" />
          </>
        )}
      </div>

      {/* Sliding Architectural Handle */}
      <div
        aria-hidden="true"
        style={{
          transform: `translate3d(${translateX}px, 0, 0)`,
          transition: isDragging ? 'none' : 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className={cn(
          'absolute top-1 left-1 z-20 flex h-[46px] w-12 items-center justify-center border shadow-[0_6px_18px_rgba(0,0,0,0.35)] transition-colors',
          locked || isSubmitting
            ? 'border-[#E8CFA9] bg-[#D9B68C] text-[#081612]'
            : 'border-[#D9B68C]/80 bg-[#FFFFFF] text-[#0E2821] group-hover:bg-[#E8CFA9]'
        )}
      >
        {isSubmitting ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : locked ? (
          <Check className="h-4 w-4 stroke-[2.5]" />
        ) : (
          <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        )}
      </div>
    </div>
  );
};
