import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';

export type ThemeMode = 'dark' | 'light';

interface ThemeContextValue {
  theme: ThemeMode;
  toggleTheme: (origin?: { x: number; y: number }) => void;
  setTheme: (mode: ThemeMode) => void;
  ambient3DEnabled: boolean;
  setAmbient3DEnabled: (val: boolean) => void;
  reducedMotion: boolean;
  waveState: { key: number; mode: ThemeMode; x: number; y: number } | null;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const THEME_STORAGE_KEY = 'ajr-theme';
const AMBIENT_STORAGE_KEY = 'ajr-ambient-3d';

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    try {
      const stored = localStorage.getItem(THEME_STORAGE_KEY);
      if (stored === 'light' || stored === 'dark') return stored;
      if (window.matchMedia('(prefers-color-scheme: light)').matches) return 'light';
    } catch {
      // ignore storage failures
    }
    return 'dark';
  });

  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [ambient3DEnabled, setAmbient3DEnabledState] = useState<boolean>(() => {
    try {
      const stored = localStorage.getItem(AMBIENT_STORAGE_KEY);
      if (stored === 'false') return false;
    } catch {
      // ignore
    }
    return !reducedMotion;
  });

  const [waveState, setWaveState] = useState<{ key: number; mode: ThemeMode; x: number; y: number } | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
      if (e.matches) setAmbient3DEnabledState(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.colorScheme = theme;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const setAmbient3DEnabled = useCallback((val: boolean) => {
    setAmbient3DEnabledState(val);
    try {
      localStorage.setItem(AMBIENT_STORAGE_KEY, String(val));
    } catch {
      // ignore
    }
  }, []);

  const setTheme = useCallback((mode: ThemeMode) => {
    setThemeState(mode);
  }, []);

  const toggleTheme = useCallback(
    (origin?: { x: number; y: number }) => {
      const next: ThemeMode = theme === 'dark' ? 'light' : 'dark';
      if (!reducedMotion) {
        setWaveState({
          key: Date.now(),
          mode: next,
          x: origin?.x ?? window.innerWidth * 0.85,
          y: origin?.y ?? 64,
        });
        setTimeout(() => setWaveState(null), 780);
      }
      setThemeState(next);
    },
    [theme, reducedMotion]
  );

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
        setTheme,
        ambient3DEnabled,
        setAmbient3DEnabled,
        reducedMotion,
        waveState,
      }}
    >
      {children}
      {waveState && (
        <div
          key={waveState.key}
          aria-hidden="true"
          className={`fixed pointer-events-none z-[75] rounded-full ${
            waveState.mode === 'light' ? 'theme-wave-light' : 'theme-wave-dark'
          }`}
          style={{
            width: '120vmax',
            height: '120vmax',
            left: waveState.x,
            top: waveState.y,
            marginLeft: '-60vmax',
            marginTop: '-60vmax',
          }}
        />
      )}
    </ThemeContext.Provider>
  );
};

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
