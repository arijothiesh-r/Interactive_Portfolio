import React, { useRef, useState } from 'react';
import { useTheme } from '../../hooks/useTheme';

export const HangingPullCord: React.FC = () => {
  const { theme, toggleTheme, reducedMotion } = useTheme();
  const [stretch, setStretch] = useState(0);
  const [sway, setSway] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startYRef = useRef(0);
  const triggeredRef = useRef(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    setIsDragging(true);
    startYRef.current = e.clientY;
    triggeredRef.current = false;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const dx = Math.max(-18, Math.min(18, (e.clientX - centerX) * 0.28));
    if (!reducedMotion) setSway(dx);

    if (!isDragging) return;
    const dy = Math.max(0, Math.min(42, e.clientY - startYRef.current));
    setStretch(dy);
    if (dy > 26 && !triggeredRef.current) {
      triggeredRef.current = true;
      toggleTheme({ x: rect.left + rect.width / 2, y: rect.bottom });
    }
  };

  const handlePointerEnd = () => {
    if (isDragging && !triggeredRef.current) {
      const rect = buttonRef.current?.getBoundingClientRect();
      setStretch(26);
      toggleTheme(rect ? { x: rect.left + rect.width / 2, y: rect.bottom } : undefined);
      setTimeout(() => setStretch(0), 220);
    } else {
      setStretch(0);
    }
    setIsDragging(false);
    setTimeout(() => setSway(0), 320);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const rect = e.currentTarget.getBoundingClientRect();
      setStretch(24);
      toggleTheme({ x: rect.left + rect.width / 2, y: rect.bottom });
      setTimeout(() => setStretch(0), 250);
    }
  };

  return (
    <div
      className="fixed top-[68px] right-4 sm:right-8 z-30 flex flex-col items-center select-none no-print"
      style={{ pointerEvents: 'none' }}
    >
      <button
        ref={buttonRef}
        type="button"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onPointerLeave={() => {
          if (!isDragging) setSway(0);
        }}
        onKeyDown={handleKeyDown}
        aria-label={`Pull cord to switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
        title={`Pull or click to switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        className="group pointer-events-auto flex flex-col items-center bg-transparent border-0 p-1 focus:outline-none"
        style={{
          transformOrigin: 'top center',
          transform: `rotate(${sway * 0.45}deg)`,
          transition: isDragging
            ? 'none'
            : 'transform 0.65s cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}
      >
        {/* Brass ceiling anchor grommet */}
        <span
          className="h-2.5 w-5 rounded-b-md border border-[var(--border-subtle)] shadow-sm"
          style={{
            background: 'linear-gradient(90deg, #7c5c2e, var(--accent-metallic), #7c5c2e)',
          }}
        />

        {/* Braided realistic rope texture */}
        <span
          className="w-[3px] rounded-full shadow-sm"
          style={{
            height: `${88 + stretch}px`,
            backgroundImage:
              theme === 'dark'
                ? 'repeating-linear-gradient(45deg, #8b6c3e 0px, #d7b77d 3px, #5c4524 6px)'
                : 'repeating-linear-gradient(45deg, #78592d 0px, #b89157 3px, #563e1e 6px)',
            transition: isDragging
              ? 'none'
              : 'height 0.55s cubic-bezier(0.34, 1.56, 0.64, 1)',
          }}
        />

        {/* Turned metallic / wooden handle with dynamic illumination bulb */}
        <span className="relative flex flex-col items-center">
          <span
            className="h-2 w-2 rounded-full"
            style={{ background: 'var(--accent-metallic)' }}
          />
          <span
            className="relative flex h-9 w-4 items-center justify-center rounded-full border border-white/25 shadow-lg transition-transform group-hover:scale-105"
            style={{
              background:
                theme === 'dark'
                  ? 'linear-gradient(125deg, #735428, #e6c68a 45%, #8a6430)'
                  : 'linear-gradient(125deg, #5d421e, #b89056 45%, #6f4e25)',
              boxShadow:
                theme === 'dark'
                  ? '0 8px 20px rgba(0,0,0,0.5), 0 0 18px rgba(215, 183, 125, 0.35)'
                  : '0 8px 18px rgba(17,24,39,0.22), 0 0 16px rgba(8, 127, 112, 0.25)',
            }}
          >
            <span
              className="h-2 w-2 rounded-full transition-colors duration-500"
              style={{
                background: theme === 'dark' ? '#19CFA1' : '#FDE68A',
                boxShadow:
                  theme === 'dark'
                    ? '0 0 8px #19CFA1'
                    : '0 0 10px #F59E0B',
              }}
            />
          </span>
          <span className="mt-1.5 hidden sm:block rounded-full bg-[var(--bg-glass-strong)] px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-[var(--text-secondary)] border border-[var(--border-subtle)] opacity-80 group-hover:opacity-100 transition-opacity">
            Pull
          </span>
        </span>
      </button>
    </div>
  );
};
