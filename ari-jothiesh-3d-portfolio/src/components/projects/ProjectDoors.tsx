import React, { useState } from 'react';
import { DoorCategoryKey, PROJECT_DOORS, PROJECTS } from '../../data/projects';

interface ProjectDoorsProps {
  selectedCategory: 'All' | DoorCategoryKey;
  onSelectCategory: (cat: 'All' | DoorCategoryKey) => void;
}

export const ProjectDoors: React.FC<ProjectDoorsProps> = ({
  selectedCategory,
  onSelectCategory,
}) => {
  const [hoveredDoor, setHoveredDoor] = useState<DoorCategoryKey | null>(null);

  const previewCategory = hoveredDoor ?? (selectedCategory === 'All' ? null : selectedCategory);
  const previewProjects = previewCategory
    ? PROJECTS.filter((p) => p.categories.includes(previewCategory))
    : [];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {PROJECT_DOORS.map((door) => {
          const isActive = selectedCategory === door.key;
          const isHovered = hoveredDoor === door.key;
          const dimmed = hoveredDoor !== null && !isHovered;
          const count = PROJECTS.filter((p) => p.categories.includes(door.key)).length;

          return (
            <button
              key={door.key}
              type="button"
              data-active={isActive}
              aria-pressed={isActive}
              onMouseEnter={() => setHoveredDoor(door.key)}
              onMouseLeave={() => setHoveredDoor(null)}
              onFocus={() => setHoveredDoor(door.key)}
              onBlur={() => setHoveredDoor(null)}
              onClick={() => {
                onSelectCategory(isActive ? 'All' : door.key);
                setTimeout(() => {
                  document
                    .getElementById('featured-project-grid')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 220);
              }}
              className={`door-trigger group text-left transition-opacity duration-300 focus:outline-none ${
                dimmed ? 'opacity-55' : 'opacity-100'
              }`}
            >
              {/* Physical Arched Frame Geometry */}
              <div className="door-perspective relative h-52 sm:h-60 w-full rounded-t-[110px] rounded-b-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-2.5 shadow-lg overflow-hidden">
                {/* Emerging Ambient Light Behind Door */}
                <div
                  aria-hidden="true"
                  className="absolute inset-2.5 rounded-t-[98px] rounded-b-lg transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(circle at 60% 45%, ${door.glowColor}, ${door.accentColor}22 55%, #080c14 95%)`,
                    opacity: isHovered || isActive ? 1 : 0.45,
                  }}
                >
                  <div className="flex h-full flex-col items-end justify-center pr-4 text-right">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-white/80">
                      {count} {count === 1 ? 'Project' : 'Projects'}
                    </span>
                    <span className="mt-1 text-xs font-semibold text-white">Open →</span>
                  </div>
                </div>

                {/* Hinged Physical Door Slab */}
                <div
                  className="door-slab relative z-10 flex h-full w-full flex-col items-center justify-center rounded-t-[98px] rounded-b-lg border border-white/20 shadow-2xl"
                  style={{
                    background: `linear-gradient(135deg, rgba(255,255,255,0.12) 0%, ${door.materialTone} 45%, #070b12 100%)`,
                    boxShadow: isHovered || isActive
                      ? `inset 0 0 0 4px rgba(255,255,255,0.06), 0 0 28px ${door.glowColor}`
                      : 'inset 0 0 0 4px rgba(255,255,255,0.04)',
                  }}
                >
                  {/* Inner recessed moulding */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-3 rounded-t-[86px] rounded-b-md border border-white/15"
                  />

                  {/* Realistic Brass/Metallic Hinge Pins on Left Edge */}
                  <span
                    aria-hidden="true"
                    className="absolute left-1 top-14 h-4 w-1.5 rounded-r bg-[var(--accent-metallic)] opacity-80"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute left-1 bottom-10 h-4 w-1.5 rounded-r bg-[var(--accent-metallic)] opacity-80"
                  />

                  {/* Category Emblem */}
                  <span
                    className="font-display text-3xl sm:text-4xl font-bold tracking-tight transition-transform duration-300 group-hover:scale-110"
                    style={{ color: door.accentColor }}
                  >
                    {door.glyph}
                  </span>

                  {/* Metallic Handle */}
                  <span
                    aria-hidden="true"
                    className="absolute right-3.5 top-[58%] h-2 w-6 rounded-full transition-transform duration-300 group-hover:rotate-[-14deg]"
                    style={{
                      background: 'linear-gradient(90deg, #8b6a37, #e7c98f)',
                      boxShadow: '0 2px 6px rgba(0,0,0,0.6)',
                    }}
                  />
                </div>
              </div>

              <div className="mt-3 px-1">
                <div className="flex items-center justify-between gap-2">
                  <h4
                    className="font-display text-sm sm:text-base font-bold transition-colors"
                    style={{
                      color: isActive || isHovered ? door.accentColor : 'var(--text-primary)',
                    }}
                  >
                    {door.title}
                  </h4>
                  <span className="font-mono text-[10px] text-[var(--text-muted)]">
                    {count}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)] line-clamp-2">
                  {door.subtitle}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Live Door Preview Strip */}
      {previewCategory && previewProjects.length > 0 && (
        <div className="glass-panel rounded-2xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-mono uppercase tracking-wider text-[var(--accent-primary)]">
              {previewCategory}:
            </span>
            <span className="text-[var(--text-secondary)]">
              {previewProjects.map((p) => p.shortTitle).join(' · ')}
            </span>
          </div>
          {selectedCategory !== 'All' && (
            <button
              type="button"
              onClick={() => onSelectCategory('All')}
              className="font-mono text-xs font-semibold text-[var(--accent-metallic)] underline underline-offset-4"
            >
              Show all projects
            </button>
          )}
        </div>
      )}
    </div>
  );
};
