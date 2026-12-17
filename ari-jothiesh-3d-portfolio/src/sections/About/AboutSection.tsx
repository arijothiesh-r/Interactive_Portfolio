import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Compass, Cpu, GraduationCap, Sparkles } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { IdentityBadgeCard } from '../Hero/IdentityBadgeCard';
import { useTheme } from '../../hooks/useTheme';

export const AboutSection: React.FC = () => {
  const { reducedMotion } = useTheme();

  return (
    <section id="about" className="relative z-10 py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-primary)]">
            01 · Profile Overview
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
            {PROFILE.aboutHeading}
          </h2>
          <p className="mt-2 font-display text-lg sm:text-xl font-medium text-[var(--accent-metallic)]">
            {PROFILE.aboutTitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Resume-based Bio & Specialisations */}
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-9 space-y-6"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent-primary)]/15 text-[var(--accent-primary)] border border-[var(--border-strong)]">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  {PROFILE.fullName}
                </h3>
                <p className="text-xs font-mono text-[var(--text-secondary)]">
                  {PROFILE.status}
                </p>
              </div>
            </div>

            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
              {PROFILE.aboutParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="pt-4 border-t border-[var(--border-subtle)]">
              <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-primary)] mb-3">
                <Cpu className="h-3.5 w-3.5" />
                <span>Technical Specialisations</span>
              </h4>
              <div className="flex flex-wrap gap-2">
                {[
                  'Python',
                  'Machine Learning',
                  'Natural Language Processing',
                  'Generative AI',
                  'Data Analytics',
                  'SQL & Databases',
                ].map((spec) => (
                  <span
                    key={spec}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)]"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Academic Overview, Interests & Interactive Identity Card */}
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="glass-panel rounded-3xl p-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-secondary)]/15 text-[var(--accent-secondary)]">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    Academic Information
                  </span>
                  <h4 className="font-display text-base font-bold text-[var(--text-primary)]">
                    {PROFILE.degree}
                  </h4>
                  <p className="text-sm text-[var(--text-secondary)]">
                    {PROFILE.institution} · Sep 2023 – Present
                  </p>
                  <p className="mt-1 font-mono text-xs text-[var(--accent-primary)]">
                    CGPA: 7.5/10 (through 6th semester)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4 border-t border-[var(--border-subtle)]">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-metallic)]/15 text-[var(--accent-metallic)]">
                  <Compass className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    Career Interests
                  </span>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {PROFILE.careerInterests.map((interest) => (
                      <span
                        key={interest}
                        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)]"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4 border-t border-[var(--border-subtle)]">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-primary)]/15 text-[var(--accent-primary)]">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    Quick Overview
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    2 completed internships (Future Interns &amp; Creator), IJCRT research publication,
                    IoT patent achievement listed in resume, and 9 verified certificate artifacts.
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-panel rounded-3xl p-5">
              <p className="mb-3 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                Interactive Identity Card (Click to Flip)
              </p>
              <IdentityBadgeCard />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
