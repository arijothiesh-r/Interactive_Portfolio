import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpenCheck, ChevronDown, ChevronUp, ExternalLink, FileBadge2, Lightbulb } from 'lucide-react';
import { ACHIEVEMENTS } from '../../data/achievements';
import { useTheme } from '../../hooks/useTheme';

export const AchievementsSection: React.FC = () => {
  const { reducedMotion } = useTheme();
  const [expandedId, setExpandedId] = useState<string | null>(ACHIEVEMENTS[0]?.id ?? null);

  return (
    <section id="achievements" className="relative z-10 py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-10"
        >
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-primary)]">
            07 · Research &amp; Innovation
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
            Achievements &amp; Research
          </h2>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-[var(--text-secondary)]">
            Academic research publication and IoT innovation record documented in the resume,
            presented with transparent status context.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {ACHIEVEMENTS.map((item, idx) => {
            const isResearch = item.kind === 'Research Publication';
            const isExpanded = expandedId === item.id;

            return (
              <motion.article
                key={item.id}
                initial={reducedMotion ? undefined : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className="glass-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-5 relative overflow-hidden"
              >
                {/* Dimensional Document Accent Corner */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full blur-3xl opacity-30"
                  style={{
                    background: isResearch ? 'var(--accent-secondary)' : 'var(--accent-metallic)',
                  }}
                />

                <div className="relative z-10 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-semibold border"
                      style={{
                        color: isResearch ? 'var(--accent-secondary)' : 'var(--accent-metallic)',
                        borderColor: isResearch
                          ? 'color-mix(in srgb, var(--accent-secondary) 45%, transparent)'
                          : 'color-mix(in srgb, var(--accent-metallic) 45%, transparent)',
                        backgroundColor: isResearch
                          ? 'color-mix(in srgb, var(--accent-secondary) 12%, transparent)'
                          : 'color-mix(in srgb, var(--accent-metallic) 12%, transparent)',
                      }}
                    >
                      {isResearch ? (
                        <BookOpenCheck className="h-3.5 w-3.5" />
                      ) : (
                        <Lightbulb className="h-3.5 w-3.5" />
                      )}
                      <span>{item.kind}</span>
                    </span>
                    <span className="font-mono text-xs text-[var(--accent-metallic)]">
                      {item.date}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-bold leading-snug text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[var(--accent-primary)]">
                      {item.venueOrContext}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.summary}
                  </p>
                </div>

                {/* Interactive Document Preview Toggle */}
                <div className="relative z-10 space-y-3 border-t border-[var(--border-subtle)] pt-4">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : item.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors"
                  >
                    <FileBadge2 className="h-4 w-4 text-[var(--accent-metallic)]" />
                    <span>{isExpanded ? 'Hide Document Context' : 'Inspect Document Context'}</span>
                    {isExpanded ? (
                      <ChevronUp className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/75 p-4 text-xs leading-relaxed text-[var(--text-secondary)] space-y-2">
                      <p>{item.statusNote}</p>
                      {item.link && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-primary)] hover:underline"
                        >
                          <span>View Publication</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
