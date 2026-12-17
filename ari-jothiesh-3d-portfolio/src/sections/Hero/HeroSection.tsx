import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, ArrowUpRight, FileText, Github, Linkedin, Sparkles } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { OrbitalPortrait3D } from '../../components/3d/OrbitalPortrait3D';
import { SpiralFlipCalendar } from './SpiralFlipCalendar';
import { IdentityBadgeCard } from './IdentityBadgeCard';
import { MagneticButton } from '../../components/ui/MagneticButton';
import { useTheme } from '../../hooks/useTheme';

interface HeroSectionProps {
  onOpenQuickView: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenQuickView }) => {
  const { reducedMotion } = useTheme();
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    const id = setInterval(() => {
      if (!document.hidden) {
        setRoleIdx((prev) => (prev + 1) % PROFILE.roles.length);
      }
    }, 2800);
    return () => clearInterval(id);
  }, [reducedMotion]);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative z-10 min-h-[calc(100svh-68px)] flex items-center py-14 sm:py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-6">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)]/90 px-4 py-1.5 shadow-sm backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-primary)] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[var(--accent-primary)]" />
            </span>
            <span className="font-mono text-xs font-medium text-[var(--text-primary)]">
              {PROFILE.status}
            </span>
            <Sparkles className="h-3.5 w-3.5 text-[var(--accent-metallic)]" />
          </div>

          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-metallic)]">
              {PROFILE.monogram} · {PROFILE.primaryTagline}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight leading-[1.06] text-[var(--text-primary)]">
              Hi, I&apos;m{' '}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    'linear-gradient(125deg, var(--accent-primary), var(--accent-secondary) 65%, var(--accent-metallic))',
                }}
              >
                {PROFILE.fullName}.
              </span>
            </h1>
          </div>

          <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
            {PROFILE.heroSummary}
          </p>

          {/* Animated Professional Target Role System */}
          <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/85 px-4 py-2.5 backdrop-blur-md">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
              Career Target:
            </span>
            <div className="relative h-7 min-w-[260px] overflow-hidden flex items-center">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={PROFILE.roles[roleIdx]}
                  initial={reducedMotion ? undefined : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -14 }}
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                  className="font-display text-base sm:text-lg font-bold text-[var(--accent-primary)]"
                >
                  Aspiring {PROFILE.roles[roleIdx]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <MagneticButton
              type="button"
              onClick={scrollToProjects}
              className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:brightness-110"
              style={{
                background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                boxShadow: 'var(--shadow-glow)',
              }}
            >
              <span>Explore My Projects</span>
              <ArrowDown className="h-4 w-4" />
            </MagneticButton>

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-secondary)]"
            >
              <FileText className="h-4 w-4 text-[var(--accent-metallic)]" />
              <span>View Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-65" />
            </a>

            <MagneticButton
              type="button"
              onClick={onOpenQuickView}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/85 px-4 py-3 text-sm font-semibold text-[var(--text-secondary)] transition hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
            >
              <span>Quick View</span>
            </MagneticButton>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/80 px-4 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-primary)]"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/80 px-4 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-secondary)]"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
            </a>
          </div>

          {/* 3D Spiral Flip Calendar */}
          <div className="pt-2 w-full">
            <SpiralFlipCalendar />
          </div>
        </div>

        {/* Right Column: 3D Orbital Portrait & Clickable Flippable Identity Badge */}
        <div className="lg:col-span-5 flex flex-col items-center gap-5">
          <OrbitalPortrait3D />
          <IdentityBadgeCard />
        </div>
      </div>
    </section>
  );
};
