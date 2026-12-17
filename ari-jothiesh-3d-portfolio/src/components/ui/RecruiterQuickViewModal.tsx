import React, { useEffect } from 'react';
import { Download, ExternalLink, Github, Linkedin, Printer, X } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { SKILL_GROUPS } from '../../data/skills';
import { EXPERIENCES } from '../../data/experience';
import { EDUCATION } from '../../data/education';
import { PROJECTS } from '../../data/projects';
import { CERTIFICATES, TEXT_CREDENTIALS } from '../../data/certificates';
import { ACHIEVEMENTS } from '../../data/achievements';

interface RecruiterQuickViewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RecruiterQuickViewModal: React.FC<RecruiterQuickViewModalProps> = ({
  isOpen,
  onClose,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-3 sm:p-6 backdrop-blur-sm print:static print:bg-white print:p-0"
      role="dialog"
      aria-modal="true"
      aria-label="Recruiter Quick View and Resume"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="glass-panel print-only-resume relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl p-6 sm:p-9 space-y-6"
      >
        {/* Top Bar */}
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              Recruiter Quick View · Fast-Loading Summary
            </span>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              {PROFILE.fullName}
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              {PROFILE.status} · {PROFILE.institution}
            </p>
            <p className="mt-1 font-mono text-xs text-[var(--accent-metallic)]">
              Target Tracks: {PROFILE.roles.join(' · ')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 no-print">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold text-white shadow-sm"
              style={{
                background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
              }}
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Resume (Google Drive)</span>
            </a>
            <a
              href="/assets/resume/Ari_Jothiesh_R_Resume.pdf"
              download="Ari_Jothiesh_R_Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>PDF</span>
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)]"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Recruiter Quick View"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Summary */}
        <section className="space-y-2">
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[var(--accent-primary)]">
            Professional Summary
          </h3>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {PROFILE.aboutParagraphs[0]}
          </p>
        </section>

        {/* Experience & Education */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="space-y-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[var(--accent-primary)]">
              Experience
            </h3>
            {EXPERIENCES.map((exp) => (
              <div key={exp.id} className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 p-3.5">
                <p className="font-bold text-sm text-[var(--text-primary)]">{exp.role}</p>
                <p className="text-xs text-[var(--accent-secondary)]">
                  {exp.organisation} · {exp.duration}
                </p>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  {exp.responsibilities.join(' · ')}
                </p>
              </div>
            ))}
          </section>

          <section className="space-y-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[var(--accent-primary)]">
              Education
            </h3>
            {EDUCATION.map((edu) => (
              <div key={edu.id} className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 p-3.5">
                <p className="font-bold text-sm text-[var(--text-primary)]">
                  {edu.degree} — {edu.specialisation}
                </p>
                <p className="text-xs text-[var(--accent-secondary)]">
                  {edu.institution} · {edu.duration}
                </p>
                <p className="mt-1 font-mono text-xs text-[var(--accent-metallic)]">
                  {edu.scoreLabel}: {edu.scoreValue}
                </p>
              </div>
            ))}
          </section>
        </div>

        {/* Core Skills */}
        <section className="space-y-2.5">
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[var(--accent-primary)]">
            Technical Skills
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            {SKILL_GROUPS.map((g) => (
              <div key={g.id} className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/45 p-3">
                <span className="font-bold text-[var(--text-primary)]">{g.title}: </span>
                <span className="text-[var(--text-secondary)]">{g.items.join(', ')}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Projects */}
        <section className="space-y-2.5">
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[var(--accent-primary)]">
            Featured Projects
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {PROJECTS.map((proj) => (
              <div key={proj.id} className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/45 p-3.5 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-sm text-[var(--text-primary)]">{proj.title}</span>
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="no-print text-[var(--accent-primary)] inline-flex items-center gap-1 text-xs"
                  >
                    <span>Repo</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">{proj.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Credentials & Research */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="space-y-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[var(--accent-primary)]">
              Verified Certifications &amp; Credentials
            </h3>
            <ul className="space-y-1 text-xs text-[var(--text-secondary)]">
              {CERTIFICATES.map((c) => (
                <li key={c.id}>
                  <strong className="text-[var(--text-primary)]">{c.title}</strong> — {c.issuer} ({c.date})
                </li>
              ))}
              {TEXT_CREDENTIALS.map((c) => (
                <li key={c.id}>
                  <strong className="text-[var(--text-primary)]">{c.title}</strong> — {c.issuer} ({c.date})
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[var(--accent-primary)]">
              Research &amp; Innovation
            </h3>
            <ul className="space-y-2 text-xs text-[var(--text-secondary)]">
              {ACHIEVEMENTS.map((a) => (
                <li key={a.id}>
                  <strong className="text-[var(--text-primary)]">{a.kind}:</strong> {a.title} ({a.venueOrContext} · {a.date})
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Public Profile Links */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4 text-xs">
          <span className="text-[var(--text-muted)]">
            Privacy-safe public resume summary (personal phone number and private IDs omitted).
          </span>
          <div className="flex items-center gap-3 no-print">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-primary)] hover:text-[var(--accent-primary)]"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-primary)] hover:text-[var(--accent-secondary)]"
            >
              <Linkedin className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
