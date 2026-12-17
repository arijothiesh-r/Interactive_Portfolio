import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  Menu,
  Moon,
  RotateCcw,
  Sparkles,
  Sun,
  X,
  Eye,
  EyeOff,
} from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';

interface NavbarProps {
  onOpenQuickView: () => void;
  onReplayIntro: () => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'journey', label: 'Journey' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'github', label: 'GitHub' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuickView, onReplayIntro }) => {
  const { theme, toggleTheme, ambient3DEnabled, setAmbient3DEnabled } = useTheme();
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, window.scrollY / docHeight) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    );
    sections.forEach((sec) => observer.observe(sec));

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const navigateTo = (id: string) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-glass-strong)] backdrop-blur-xl no-print">
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-2 px-3 sm:px-5 lg:px-6">
        {/* Monogram Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            navigateTo('home');
          }}
          className="group flex items-center gap-2 shrink-0"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] font-display text-sm font-bold tracking-tight text-[var(--text-primary)] shadow-sm transition group-hover:scale-105">
            AJ<span className="text-[var(--accent-metallic)]">.R</span>
          </span>
          <span className="hidden 2xl:flex flex-col">
            <span className="font-display text-sm font-bold tracking-tight text-[var(--text-primary)]">
              Ari Jothiesh R
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-primary)]">
              AI · Data · Software
            </span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-0.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)]/70 px-1.5 py-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(item.id);
                }}
                className={`relative whitespace-nowrap rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                  isActive
                    ? 'text-[var(--bg-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-full"
                    style={{ background: 'var(--accent-primary)' }}
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setAmbient3DEnabled(!ambient3DEnabled)}
            aria-label={ambient3DEnabled ? 'Disable ambient 3D animation' : 'Enable ambient 3D animation'}
            title={ambient3DEnabled ? 'Disable ambient 3D motion' : 'Enable ambient 3D motion'}
            className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 text-[11px] font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            {ambient3DEnabled ? <Eye className="h-3.5 w-3.5 text-[var(--accent-primary)]" /> : <EyeOff className="h-3.5 w-3.5" />}
            <span className="hidden 2xl:inline">3D {ambient3DEnabled ? 'On' : 'Off'}</span>
          </button>

          <button
            type="button"
            onClick={onReplayIntro}
            aria-label="Replay 3D Intro"
            title="Replay 3D Introduction"
            className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--accent-primary)]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              toggleTheme({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
            }}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-[var(--accent-metallic)]" />
            ) : (
              <Moon className="h-4 w-4 text-[var(--accent-secondary)]" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenQuickView}
            className="inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-bold text-[#080C14] shadow-sm transition hover:brightness-110"
            style={{
              background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
              color: '#ffffff',
            }}
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex xl:hidden h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Scroll Progress Indicator */}
      <div className="h-[2px] w-full bg-transparent">
        <div
          className="h-full transition-[width] duration-150 ease-out"
          style={{
            width: `${scrollProgress * 100}%`,
            background: 'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary), var(--accent-metallic))',
          }}
        />
      </div>

      {/* Animated Mobile / Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-card)]/95 backdrop-blur-xl overflow-hidden"
          >
            <div className="grid grid-cols-2 gap-2 p-4">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(item.id);
                  }}
                  className={`rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                    activeId === item.id
                      ? 'bg-[var(--accent-primary)]/15 text-[var(--accent-primary)] border border-[var(--border-strong)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] px-4 py-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onReplayIntro();
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                Replay Intro
              </button>
              <button
                type="button"
                onClick={() => setAmbient3DEnabled(!ambient3DEnabled)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)]"
              >
                {ambient3DEnabled ? 'Disable 3D Motion' : 'Enable 3D Motion'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
