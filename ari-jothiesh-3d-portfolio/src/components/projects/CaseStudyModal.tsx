import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  GitBranch,
  Github,
  Info,
  Layers,
  X,
} from 'lucide-react';
import { ProjectItem } from '../../data/projects';
import { useTheme } from '../../hooks/useTheme';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, onClose }) => {
  const { reducedMotion } = useTheme();
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (!project) return;
    setActiveStep(0);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    const interval = reducedMotion
      ? undefined
      : setInterval(() => {
          setActiveStep((prev) => (prev + 1) % project.conceptualWorkflow.length);
        }, 1800);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (interval) clearInterval(interval);
    };
  }, [project, reducedMotion, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[85] flex items-center justify-center bg-black/75 p-3 sm:p-6 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
      onClick={onClose}
    >
      <motion.div
        initial={reducedMotion ? undefined : { opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
        className="glass-panel relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-3xl p-5 sm:p-8 space-y-7"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="rounded-full px-3 py-0.5 font-mono text-[11px] font-semibold text-white"
                style={{ backgroundColor: project.accentColor }}
              >
                {project.primaryCategory}
              </span>
              <span className="font-mono text-xs text-[var(--accent-metallic)]">
                {project.date}
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] transition hover:border-[var(--accent-primary)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Hero Visual */}
        <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-slate-950">
          <picture>
            <source srcSet={project.thumbnailWebp} type="image/webp" />
            <img
              src={project.thumbnailFallback}
              alt={project.title}
              className="max-h-[420px] w-full object-cover"
            />
          </picture>
          {project.coverArtNote && (
            <div className="flex items-start gap-2 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2.5 text-xs text-[var(--text-secondary)]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-metallic)]" />
              <span>{project.coverArtNote}</span>
            </div>
          )}
        </div>

        {/* Overview / Problem / Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="glass-card rounded-2xl p-5 space-y-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-primary)]">
              Problem Statement
            </span>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.problemStatement}
            </p>
          </div>
          <div className="glass-card rounded-2xl p-5 space-y-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-secondary)]">
              Proposed Solution
            </span>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.proposedSolution}
            </p>
          </div>
        </div>

        {/* Animated Implementation Workflow Diagram */}
        <div className="glass-card rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <GitBranch className="h-4 w-4 text-[var(--accent-primary)]" />
              <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Implementation Workflow
              </h3>
            </div>
            <span className="font-mono text-[11px] text-[var(--text-muted)]">
              Click any stage to inspect
            </span>
          </div>

          <div className="flex flex-col lg:flex-row items-stretch gap-2.5">
            {project.conceptualWorkflow.map((node, idx) => {
              const active = idx === activeStep;
              return (
                <React.Fragment key={node.id}>
                  <button
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`flex-1 rounded-xl border p-3.5 text-left transition ${
                      active
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)]/12 shadow-md'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)]/65 hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-mono text-[10px] font-bold text-[var(--accent-metallic)]">
                        STEP 0{idx + 1}
                      </span>
                      {active && (
                        <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)] animate-pulse" />
                      )}
                    </div>
                    <p className="mt-1 font-display text-sm font-bold text-[var(--text-primary)]">
                      {node.label}
                    </p>
                    <p className="mt-1 text-xs leading-snug text-[var(--text-secondary)]">
                      {node.detail}
                    </p>
                    {node.verifiedModule && (
                      <p className="mt-2 font-mono text-[10px] text-[var(--accent-primary)]">
                        {node.verifiedModule}
                      </p>
                    )}
                  </button>
                  {idx < project.conceptualWorkflow.length - 1 && (
                    <div className="hidden lg:flex items-center justify-center text-[var(--text-muted)]">
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          <p className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 px-4 py-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
            <strong className="text-[var(--text-primary)]">Verified Architecture Note:</strong>{' '}
            {project.architectureNote}
          </p>
        </div>

        {/* Confirmed Features & Tech Stack */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          <div className="md:col-span-7 glass-card rounded-2xl p-5 space-y-3">
            <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
              Confirmed Key Features
            </h3>
            <ul className="space-y-2">
              {project.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-secondary)]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-5 glass-card rounded-2xl p-5 flex flex-col justify-between gap-4">
            <div>
              <h3 className="flex items-center gap-2 font-display text-base font-bold text-[var(--text-primary)] mb-3">
                <Layers className="h-4 w-4 text-[var(--accent-metallic)]" />
                <span>Technologies</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-xs text-[var(--text-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-3 border-t border-[var(--border-subtle)]">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-white shadow-md transition hover:brightness-110"
                style={{
                  background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                }}
              >
                <Github className="h-4 w-4" />
                <span>Open Verified Repository</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)]"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
