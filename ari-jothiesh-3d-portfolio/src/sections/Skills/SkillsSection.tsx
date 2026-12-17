import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Layers, Sparkles } from 'lucide-react';
import { CONSTELLATION_NODES, SKILL_GROUPS, SkillGroup, SkillOrigin } from '../../data/skills';
import { useTheme } from '../../hooks/useTheme';

const ORIGIN_FILTERS: ('All' | SkillOrigin)[] = [
  'All',
  'Core Skill',
  'Project Technology',
  'Completed Course',
];

const SkillTiltCard: React.FC<{ group: SkillGroup; reducedMotion: boolean }> = ({
  group,
  reducedMotion,
}) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 8, y: px * 10 });
  };

  return (
    <div
      onPointerMove={onMove}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
      className="glass-card rounded-2xl p-6 flex flex-col justify-between gap-4 transition-transform duration-200 ease-out"
      style={{
        transform: reducedMotion
          ? undefined
          : `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
      }}
    >
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span
            className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider border"
            style={{
              color: group.accentColor,
              borderColor: `${group.accentColor}55`,
              backgroundColor: `${group.accentColor}18`,
            }}
          >
            {group.origin}
          </span>
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: group.accentColor }}
          />
        </div>

        <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
          {group.title}
        </h3>
        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{group.summary}</p>
      </div>

      <div className="flex flex-wrap gap-2 pt-2 border-t border-[var(--border-subtle)]">
        {group.items.map((item) => (
          <span
            key={item}
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/85 px-2.5 py-1 font-mono text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-primary)]"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};

export const SkillsSection: React.FC = () => {
  const { reducedMotion } = useTheme();
  const [originFilter, setOriginFilter] = useState<'All' | SkillOrigin>('All');
  const [activeNode, setActiveNode] = useState<string>('Python');

  const filteredGroups = useMemo(
    () =>
      originFilter === 'All'
        ? SKILL_GROUPS
        : SKILL_GROUPS.filter((g) => g.origin === originFilter),
    [originFilter]
  );

  // Compute constellation node positions on an elliptical orbit
  const constellationCoords = useMemo(() => {
    return CONSTELLATION_NODES.map((label, i) => {
      const angle = (i / CONSTELLATION_NODES.length) * Math.PI * 2 - Math.PI / 2;
      const rx = i % 2 === 0 ? 40 : 28;
      const ry = i % 2 === 0 ? 37 : 25;
      return {
        label,
        x: 50 + Math.cos(angle) * rx,
        y: 50 + Math.sin(angle) * ry,
      };
    });
  }, []);

  return (
    <section id="skills" className="relative z-10 py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-primary)]">
              02 · Technical Capabilities
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
              Technical Skills
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-[var(--text-secondary)]">
              Structured directly from verified resume competencies — clearly separating core skills,
              project-applied frameworks, and completed course credentials.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter skills by origin">
            {ORIGIN_FILTERS.map((filter) => {
              const active = originFilter === filter;
              return (
                <button
                  key={filter}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setOriginFilter(filter)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'text-white shadow-md'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                  style={
                    active
                      ? { background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))' }
                      : undefined
                  }
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Skill Constellation */}
          <div className="lg:col-span-5 glass-panel rounded-3xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[var(--accent-primary)]" />
                <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                  Core Technology Constellation
                </h3>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                Select node
              </span>
            </div>

            <div className="relative aspect-square w-full max-w-[380px] mx-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 overflow-hidden">
              <svg viewBox="0 0 100 100" className="h-full w-full">
                {/* Orbital guide rings */}
                <circle
                  cx="50"
                  cy="50"
                  r="26"
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.12"
                  strokeDasharray="1.5 1.5"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.12"
                />

                {/* Animated connection lines to selected node */}
                {constellationCoords.map((node, idx) => {
                  const next = constellationCoords[(idx + 1) % constellationCoords.length];
                  const isHighlighted =
                    node.label === activeNode || next.label === activeNode;
                  return (
                    <line
                      key={`${node.label}-${next.label}`}
                      x1={node.x}
                      y1={node.y}
                      x2={next.x}
                      y2={next.y}
                      stroke={isHighlighted ? 'var(--accent-primary)' : 'var(--text-muted)'}
                      strokeWidth={isHighlighted ? 0.55 : 0.25}
                      strokeOpacity={isHighlighted ? 0.75 : 0.22}
                    />
                  );
                })}
                {constellationCoords.map((node) => (
                  <line
                    key={`hub-${node.label}`}
                    x1="50"
                    y1="50"
                    x2={node.x}
                    y2={node.y}
                    stroke={node.label === activeNode ? 'var(--accent-metallic)' : 'var(--accent-secondary)'}
                    strokeWidth={node.label === activeNode ? 0.65 : 0.2}
                    strokeOpacity={node.label === activeNode ? 0.85 : 0.22}
                  />
                ))}
              </svg>

              {/* Central Core Badge */}
              <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-14 w-14 flex-col items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] shadow-lg">
                <Cpu className="h-4 w-4 text-[var(--accent-primary)]" />
                <span className="font-mono text-[9px] font-bold text-[var(--text-primary)]">AJ.R</span>
              </div>

              {/* Interactive Skill Pills */}
              {constellationCoords.map((node) => {
                const selected = node.label === activeNode;
                return (
                  <button
                    key={node.label}
                    type="button"
                    onClick={() => setActiveNode(node.label)}
                    onMouseEnter={() => setActiveNode(node.label)}
                    style={{ left: `${node.x}%`, top: `${node.y}%` }}
                    className={`-translate-x-1/2 -translate-y-1/2 absolute rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold transition-all ${
                      selected
                        ? 'z-20 scale-110 bg-[var(--accent-primary)] text-[#080C14] shadow-lg'
                        : 'z-10 border border-[var(--border-subtle)] bg-[var(--bg-glass-strong)] text-[var(--text-primary)] hover:border-[var(--accent-primary)]'
                    }`}
                  >
                    {node.label}
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/75 p-3.5 text-xs text-[var(--text-secondary)] flex items-center gap-2.5">
              <Layers className="h-4 w-4 shrink-0 text-[var(--accent-metallic)]" />
              <span>
                Active focus: <strong className="text-[var(--text-primary)]">{activeNode}</strong> —
                connected across Ari&apos;s AI, Data Science, and Software projects.
              </span>
            </div>
          </div>

          {/* 3D Tilt Skill Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {filteredGroups.map((group) => (
              <SkillTiltCard key={group.id} group={group} reducedMotion={reducedMotion} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
