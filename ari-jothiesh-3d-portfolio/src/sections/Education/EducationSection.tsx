import React from 'react';
import { motion } from 'framer-motion';
import { Award, Calendar, CheckCircle2, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../../data/education';
import { useTheme } from '../../hooks/useTheme';

export const EducationSection: React.FC = () => {
  const { reducedMotion } = useTheme();

  return (
    <section id="education" className="relative z-10 py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-10"
        >
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-primary)]">
            05 · Academic Foundation
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
            Education &amp; Honors
          </h2>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-[var(--text-secondary)]">
            Verified undergraduate Computer Science &amp; Engineering degree progress and higher
            secondary academic background.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {EDUCATION.map((edu, idx) => (
            <motion.article
              key={edu.id}
              initial={reducedMotion ? undefined : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="glass-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6 transition hover:-translate-y-1"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-primary)]/15 px-3 py-1 font-mono text-[11px] font-semibold text-[var(--accent-primary)]">
                    <GraduationCap className="h-3.5 w-3.5" />
                    <span>{edu.level}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent-metallic)]">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{edu.duration}</span>
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[var(--accent-secondary)]">
                    {edu.institution}
                  </p>
                  <p className="mt-0.5 text-xs font-mono text-[var(--text-secondary)]">
                    Specialisation: {edu.specialisation}
                  </p>
                </div>

                <div className="inline-flex items-center gap-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-secondary)]/75 px-4 py-2.5">
                  <Award className="h-5 w-5 text-[var(--accent-metallic)]" />
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      {edu.scoreLabel}
                    </span>
                    <span className="font-display text-lg font-bold text-[var(--text-primary)]">
                      {edu.scoreValue}
                    </span>
                  </div>
                </div>
              </div>

              <ul className="space-y-2 border-t border-[var(--border-subtle)] pt-4">
                {edu.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-secondary)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
