import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, ChevronsRight, GripVertical, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SlideDispatchButtonProps {
  label: string;
  isSubmitting: boolean;
  onDispatch: () => void;
  hasValidationError?: boolean;
}

const HANDLE_SIZE_PX = 52;
const TRACK_PADDING_PX = 4;

export const SlideDispatchButton: React.FC<SlideDispatchButtonProps> = ({
  label,
  isSubmitting,
  onDispatch,
  hasValidationError = false,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const activePointerIdRef = useRef<number | null>(null);
  const startXRef = useRef(0);
  const startProgressRef = useRef(0);
  const movedDistRef = useRef(0);
  const progressRef = useRef(0);
  const lockedRef = useRef(false);
  const isSubmittingRef = useRef(isSubmitting);
  isSubmittingRef.current = isSubmitting;

  const onDispatchRef = useRef(onDispatch);
  onDispatchRef.current = onDispatch;

  const dispatchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const failSafeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [maxTravel, setMaxTravel] = useState(240);
  const [isDragging, setIsDragging] = useState(false);
  const [progress, setProgress] = useState(0);
  const [locked, setLocked] = useState(false);

  const setProgressSync = useCallback((value: number) => {
    const clamped = Math.min(1, Math.max(0, value));
    progressRef.current = clamped;
    setProgress(clamped);
  }, []);

  const setLockedSync = useCallback((value: boolean) => {
    lockedRef.current = value;
    setLocked(value);
  }, []);

  const clearTimers = useCallback(() => {
    if (dispatchTimerRef.current) {
      clearTimeout(dispatchTimerRef.current);
      dispatchTimerRef.current = null;
    }
    if (failSafeTimerRef.current) {
      clearTimeout(failSafeTimerRef.current);
      failSafeTimerRef.current = null;
    }
  }, []);

  const measureTrack = useCallback(() => {
    const el = trackRef.current;
    if (!el) return 240;
    const travel = Math.max(80, el.clientWidth - HANDLE_SIZE_PX - TRACK_PADDING_PX * 2);
    setMaxTravel(travel);
    return travel;
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    measureTrack();
    window.addEventListener('resize', measureTrack);
    let ro: ResizeObserver | null = null;
    if (el && typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => measureTrack());
      ro.observe(el);
    }
    return () => {
      window.removeEventListener('resize', measureTrack);
      ro?.disconnect();
    };
  }, [measureTrack]);

  useEffect(() => {
    if (!isSubmitting) {
      const resetTimer = setTimeout(() => {
        setLockedSync(false);
        setProgressSync(0);
      }, 220);
      return () => clearTimeout(resetTimer);
    }
    clearTimers();
    setLockedSync(true);
    setProgressSync(1);
  }, [isSubmitting, clearTimers, setLockedSync, setProgressSync]);

  // Immediately unlock if parent reports validation failure
  useEffect(() => {
    if (hasValidationError && !isSubmitting) {
      clearTimers();
      setLockedSync(false);
      setProgressSync(0);
    }
  }, [hasValidationError, isSubmitting, clearTimers, setLockedSync, setProgressSync]);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const completeDispatch = useCallback(() => {
    if (isSubmittingRef.current || lockedRef.current) return;
    clearTimers();
    setLockedSync(true);
    setProgressSync(1);

    dispatchTimerRef.current = setTimeout(() => {
      onDispatchRef.current();
    }, 120);

    // Crucial fail-safe: if form validation prevented submission (isSubmitting stayed false),
    // never leave the slider stuck in a permanent locked state.
    failSafeTimerRef.current = setTimeout(() => {
      if (!isSubmittingRef.current) {
        setLockedSync(false);
        setProgressSync(0);
      }
    }, 450);
  }, [clearTimers, setLockedSync, setProgressSync]);

  const finishInteraction = useCallback(
    (clientX: number) => {
      if (!draggingRef.current) return;
      draggingRef.current = false;
      activePointerIdRef.current = null;
      setIsDragging(false);

      const travel = measureTrack();
      const finalDx = clientX - startXRef.current;
      const finalProgress = Math.min(
        1,
        Math.max(0, startProgressRef.current + finalDx / travel)
      );

      if (movedDistRef.current < 10 || finalProgress >= 0.45) {
        completeDispatch();
      } else {
        setProgressSync(0);
      }
    },
    [measureTrack, completeDispatch, setProgressSync]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isSubmittingRef.current || lockedRef.current) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    measureTrack();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic events where pointer capture is unavailable
    }

    draggingRef.current = true;
    activePointerIdRef.current = e.pointerId;
    setIsDragging(true);
    startXRef.current = e.clientX;
    startProgressRef.current = progressRef.current;
    movedDistRef.current = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    if (activePointerIdRef.current !== null && e.pointerId !== activePointerIdRef.current) return;

    const travel = measureTrack();
    const dx = e.clientX - startXRef.current;
    movedDistRef.current = Math.max(movedDistRef.current, Math.abs(dx));
    setProgressSync(startProgressRef.current + dx / travel);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activePointerIdRef.current !== null && e.pointerId !== activePointerIdRef.current) return;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Safe fallback
    }
    finishInteraction(e.clientX);
  };

  const handlePointerCancel = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    activePointerIdRef.current = null;
    setIsDragging(false);
    setProgressSync(0);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      completeDispatch();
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
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      onKeyDown={handleKeyDown}
      style={{ touchAction: 'none' }}
      className={cn(
        'group relative flex h-[60px] w-full cursor-pointer items-center overflow-hidden border bg-[#0B1E18] p-1 shadow-[0_12px_28px_rgba(11,30,24,0.22)] select-none transition-colors sm:w-auto sm:min-w-[350px]',
        hasValidationError ? 'border-red-600' : 'border-[#173F35]',
        isSubmitting && 'cursor-wait opacity-90'
      )}
    >
      {/* Emerald Active Sweep Fill */}
      <div
        aria-hidden="true"
        style={{
          width: `${Math.min(100, Math.round(progress * 100) + 14)}%`,
          transition: isDragging ? 'none' : 'width 240ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="pointer-events-none absolute inset-y-0 left-0 bg-gradient-to-r from-[#173F35] to-[#265E50]"
      />

      {/* Centered Rail Prompt & Chevron Indicator */}
      <div className="pointer-events-none relative z-10 flex w-full items-center justify-between pr-4 pl-16 font-mono-tech text-[10px] font-semibold tracking-[0.16em] text-[#FFFFFF] uppercase sm:text-[11px]">
        <span className="truncate">
          {isSubmitting
            ? 'Sending to SD Consulting...'
            : locked
              ? 'Dispatching Brief...'
              : `Slide or Tap · ${label}`}
        </span>
        <span className="ml-2 flex shrink-0 items-center gap-1 text-[#C2D6CD]">
          {!isSubmitting && !locked && (
            <>
              <span className="hidden font-mono-tech text-[9px] sm:inline">
                {progress > 0.05 ? `${Math.round(progress * 100)}%` : ''}
              </span>
              <ChevronsRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </>
          )}
        </span>
      </div>

      {/* Tactile Architectural Grip Handle */}
      <div
        aria-hidden="true"
        style={{
          transform: `translate3d(${translateX}px, 0, 0)`,
          transition: isDragging ? 'none' : 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className={cn(
          'pointer-events-none absolute top-1 left-1 z-20 flex h-[50px] w-[52px] items-center justify-center gap-0.5 border border-[#FFFFFF] bg-[#FFFFFF] text-[#0E2821] shadow-[0_6px_16px_rgba(0,0,0,0.28)] transition-colors group-hover:bg-[#EBF2EE]',
          (locked || isSubmitting) && 'bg-[#FFFFFF] text-[#173F35]'
        )}
      >
        {isSubmitting ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : locked ? (
          <Check className="h-4 w-4 stroke-[2.5]" />
        ) : (
          <>
            <GripVertical className="h-3.5 w-3.5 text-[#265E50]/70" />
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </div>
    </div>
  );
};
