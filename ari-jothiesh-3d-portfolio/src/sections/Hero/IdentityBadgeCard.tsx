import React, { useState } from 'react';
import { ExternalLink, Github, Linkedin, RefreshCw } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { useTheme } from '../../hooks/useTheme';

export const IdentityBadgeCard: React.FC = () => {
  const { reducedMotion } = useTheme();
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0, glareX: 50, glareY: 50 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      x: (0.5 - py) * 12,
      y: (px - 0.5) * 14,
      glareX: px * 100,
      glareY: py * 100,
    });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0, glareX: 50, glareY: 50 });

  const toggleFlip = () => setFlipped((prev) => !prev);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleFlip();
    }
  };

  return (
    <div
      className="mx-auto w-full max-w-[360px]"
      style={{ perspective: '1100px' }}
    >
      <div
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label="Interactive Professional Identity Badge. Press Enter or click to flip for skills and links."
        onClick={toggleFlip}
        onKeyDown={handleKeyDown}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        className="relative h-[184px] w-full cursor-pointer rounded-2xl transition-transform duration-500 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
        style={{
          transformStyle: reducedMotion ? 'flat' : 'preserve-3d',
          transform: reducedMotion
            ? undefined
            : `rotateX(${tilt.x}deg) rotateY(${(flipped ? 180 : 0) + tilt.y}deg) scale(${
                tilt.x !== 0 || tilt.y !== 0 ? 1.02 : 1
              })`,
        }}
      >
        {/* Front Side */}
        <div
          className={`glass-card absolute inset-0 rounded-2xl p-4 flex flex-col justify-between overflow-hidden ${
            reducedMotion && flipped ? 'hidden' : ''
          }`}
          style={{ backfaceVisibility: 'hidden' }}
        >
          {/* Specular reflection sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-40 transition-opacity"
            style={{
              background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.22), transparent 55%)`,
            }}
          />

          <div className="relative z-10 flex items-center gap-3.5">
            <img
              src={PROFILE.profileImageWebp}
              alt="Ari Jothiesh R badge thumbnail"
              className="h-14 w-14 rounded-xl object-cover object-top border border-[var(--border-strong)]"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="truncate font-display text-base font-bold text-[var(--text-primary)]">
                  {PROFILE.fullName}
                </h3>
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-primary)]/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-primary)]">
                  <RefreshCw className="h-2.5 w-2.5" />
                  Flip
                </span>
              </div>
              <p className="truncate text-xs font-medium text-[var(--text-secondary)]">
                Computer Science and Engineering
              </p>
              <p className="truncate font-mono text-[11px] text-[var(--accent-metallic)]">
                AI &amp; Data Science Track
              </p>
            </div>
          </div>

          <div className="relative z-10 flex flex-wrap gap-1.5 pt-2 border-t border-[var(--border-subtle)]">
            {PROFILE.careerInterests.slice(0, 3).map((interest) => (
              <span
                key={interest}
                className="rounded-md bg-[var(--bg-secondary)]/90 px-2 py-1 text-[10px] font-medium text-[var(--text-secondary)] border border-[var(--border-subtle)]"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>

        {/* Back Side */}
        <div
          className={`glass-card absolute inset-0 rounded-2xl p-4 flex flex-col justify-between overflow-hidden ${
            reducedMotion && !flipped ? 'hidden' : ''
          }`}
          style={{
            backfaceVisibility: 'hidden',
            transform: reducedMotion ? undefined : 'rotateY(180deg)',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-primary)]">
              Core Technical Stack
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] font-mono text-[var(--text-secondary)]">
              <RefreshCw className="h-2.5 w-2.5" />
              Front
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5 my-1">
            {['Python', 'SQL', 'Scikit-learn', 'NLP', 'RAG', 'LangGraph', 'FastAPI', 'Power BI'].map(
              (skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-primary)]"
                >
                  {skill}
                </span>
              )
            )}
          </div>

          <div
            className="flex items-center gap-2 pt-2 border-t border-[var(--border-subtle)]"
            onClick={(e) => e.stopPropagation()}
          >
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-1.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-primary)]"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
              <ExternalLink className="h-3 w-3 opacity-60" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-1.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-secondary)]"
            >
              <Linkedin className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
              <ExternalLink className="h-3 w-3 opacity-60" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
