import React, { useEffect, useState, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { useTheme } from '../../hooks/useTheme';

export const SpiralFlipCalendar: React.FC = () => {
  const { reducedMotion } = useTheme();
  const roles = PROFILE.roles;
  const [index, setIndex] = useState(0);
  const [flippingFrom, setFlippingFrom] = useState<string | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const stepTo = useCallback(
    (nextIdx: number) => {
      if (flippingFrom !== null) return;
      const target = (nextIdx + roles.length) % roles.length;
      if (reducedMotion) {
        setIndex(target);
        return;
      }
      setFlippingFrom(roles[index]);
      setIndex(target);
      setTimeout(() => {
        setFlippingFrom(null);
      }, 640);
    },
    [flippingFrom, index, reducedMotion, roles]
  );

  useEffect(() => {
    if (isPaused || reducedMotion) return;
    const timer = setInterval(() => {
      if (!document.hidden) {
        stepTo(index + 1);
      }
    }, 4000);
    return () => clearInterval(timer);
  }, [index, isPaused, reducedMotion, stepTo]);

  return (
    <div
      className="relative w-full max-w-[340px] select-none pt-3"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      {/* Metallic Spiral Rings along top spine */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-5 right-5 z-30 flex justify-between"
      >
        {Array.from({ length: 8 }).map((_, idx) => (
          <div key={idx} className="flex flex-col items-center">
            <span
              className="h-7 w-3 rounded-full border-[2.5px] shadow-md"
              style={{
                borderColor: 'var(--spiral-ring)',
                background: 'linear-gradient(180deg, rgba(255,255,255,0.45), transparent)',
                boxShadow: 'inset 1px 1px 2px rgba(255,255,255,0.5), 0 3px 5px rgba(0,0,0,0.35)',
              }}
            />
          </div>
        ))}
      </div>

      {/* Physical Calendar Deck with Layered Paper Thickness & Contact Shadow */}
      <div className="calendar-perspective relative">
        {/* Stacked Paper Thickness Layers Underneath */}
        <div
          aria-hidden="true"
          className="absolute inset-x-2 -bottom-2.5 h-full rounded-xl border border-black/10 opacity-80"
          style={{ background: 'color-mix(in srgb, var(--paper-surface) 78%, #8b7d65)' }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-1 -bottom-1.5 h-full rounded-xl border border-black/10 opacity-90"
          style={{ background: 'color-mix(in srgb, var(--paper-surface) 90%, #b5a790)' }}
        />

        {/* Current Revealed Sheet */}
        <div
          className="relative z-10 rounded-xl px-5 pt-7 pb-4 shadow-xl"
          style={{
            background: 'var(--paper-surface)',
            color: 'var(--paper-ink)',
            boxShadow: '0 18px 34px -10px rgba(0,0,0,0.42), inset 0 1px 0 rgba(255,255,255,0.8)',
          }}
        >
          {/* Perforation holes under spiral rings */}
          <div aria-hidden="true" className="absolute top-2.5 left-5 right-5 flex justify-between">
            {Array.from({ length: 8 }).map((_, idx) => (
              <span
                key={idx}
                className="h-2 w-2 rounded-full bg-black/20 shadow-inner"
              />
            ))}
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase tracking-[0.18em]" style={{ color: 'var(--paper-muted)' }}>
            <span>Target Role Track</span>
            <span>{String(index + 1).padStart(2, '0')} / {String(roles.length).padStart(2, '0')}</span>
          </div>

          <div className="my-2.5 min-h-[54px] flex items-center">
            <span className="font-display text-2xl font-bold tracking-tight leading-tight">
              {roles[index]}
            </span>
          </div>

          <div className="flex items-center justify-between border-t border-black/10 pt-2.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium" style={{ color: 'var(--paper-muted)' }}>
              {isPaused ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              {isPaused ? 'Paused on hover/focus' : 'Auto-flipping · 4s'}
            </span>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => stepTo(index - 1)}
                aria-label="Previous target role"
                className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-black/15 bg-black/5 transition hover:bg-black/10"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => stepTo(index + 1)}
                aria-label="Next target role"
                className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-black/15 bg-black/5 transition hover:bg-black/10"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Hinged Flipping Page Overlay */}
        {flippingFrom !== null && (
          <div
            aria-hidden="true"
            className="calendar-leaf animate-calendar-flip pointer-events-none absolute inset-0 z-20 rounded-xl px-5 pt-7 pb-4 shadow-2xl"
            style={{
              background: 'var(--paper-surface)',
              color: 'var(--paper-ink)',
            }}
          >
            <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase tracking-[0.18em]" style={{ color: 'var(--paper-muted)' }}>
              <span>Target Role Track</span>
              <span>FLIP</span>
            </div>
            <div className="my-2.5 min-h-[54px] flex items-center">
              <span className="font-display text-2xl font-bold tracking-tight leading-tight">
                {flippingFrom}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
