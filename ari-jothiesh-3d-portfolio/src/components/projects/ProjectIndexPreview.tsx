import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../../data/projects';
import { useTheme } from '../../hooks/useTheme';

interface ProjectIndexPreviewProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

export const ProjectIndexPreview: React.FC<ProjectIndexPreviewProps> = ({
  projects,
  onSelectProject,
}) => {
  const { reducedMotion } = useTheme();
  const [hovered, setHovered] = useState<ProjectItem | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [isTouch, setIsTouch] = useState(false);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);

  // Preload compact preview thumbnails to avoid flashing on hover
  useEffect(() => {
    projects.forEach((p) => {
      const img = new Image();
      img.src = p.previewWebp;
    });
    setIsTouch(window.matchMedia('(pointer: coarse)').matches);
  }, [projects]);

  useEffect(() => {
    if (!hovered || isTouch || reducedMotion) return;

    const tick = () => {
      currentRef.current.x += (targetRef.current.x - currentRef.current.x) * 0.16;
      currentRef.current.y += (targetRef.current.y - currentRef.current.y) * 0.16;
      setPos({ x: currentRef.current.x, y: currentRef.current.y });
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [hovered, isTouch, reducedMotion]);

  const updatePointerTarget = (clientX: number, clientY: number) => {
    const previewW = 290;
    const previewH = 190;
    const safeX = Math.min(window.innerWidth - previewW - 24, clientX + 34);
    const safeY = Math.max(88, Math.min(window.innerHeight - previewH - 24, clientY - 95));
    targetRef.current = { x: safeX, y: safeY };
  };

  return (
    <div className="glass-panel rounded-3xl p-5 sm:p-7 relative">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-[var(--border-subtle)]">
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-primary)]">
          Quick Project Index
        </span>
        <span className="text-xs text-[var(--text-muted)]">
          {isTouch ? 'Tap any project to open case study' : 'Hover a row for floating preview · Click for case study'}
        </span>
      </div>

      <div className="divide-y divide-[var(--border-subtle)]">
        {projects.map((proj, idx) => (
          <button
            key={proj.id}
            type="button"
            onClick={() => onSelectProject(proj)}
            onMouseEnter={(e) => {
              if (isTouch) return;
              updatePointerTarget(e.clientX, e.clientY);
              currentRef.current = { ...targetRef.current };
              setPos(currentRef.current);
              setHovered(proj);
            }}
            onMouseMove={(e) => {
              if (isTouch) return;
              updatePointerTarget(e.clientX, e.clientY);
            }}
            onMouseLeave={() => setHovered(null)}
            className="group flex w-full items-center justify-between gap-4 py-3.5 px-2 text-left transition hover:bg-[var(--bg-secondary)]/50 rounded-xl"
          >
            <div className="flex items-center gap-4 min-w-0">
              <span className="font-mono text-xs text-[var(--text-muted)]">
                0{idx + 1}
              </span>
              <div className="min-w-0">
                <h4 className="truncate font-display text-base sm:text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                  {proj.title}
                </h4>
                <p className="truncate font-mono text-xs text-[var(--text-secondary)]">
                  {proj.primaryCategory} · {proj.technologies.slice(0, 4).join(' · ')}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <span className="hidden sm:inline font-mono text-xs text-[var(--accent-metallic)]">
                {proj.date}
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)] transition group-hover:border-[var(--accent-primary)] group-hover:text-[var(--accent-primary)]">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Floating Cursor-Following Preview Window (Desktop Non-Touch Only) */}
      {!isTouch && hovered && !reducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed z-[70] w-[280px] overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] shadow-2xl transition-[opacity,transform] duration-200"
          style={{
            left: `${pos.x}px`,
            top: `${pos.y}px`,
            transform: 'perspective(800px) rotateY(-6deg) rotateX(3deg) scale(1)',
          }}
        >
          <img
            src={hovered.previewWebp}
            alt=""
            className="h-40 w-full object-cover"
          />
          <div className="px-3.5 py-2.5 flex items-center justify-between gap-2 bg-[var(--bg-glass-strong)]">
            <span className="truncate font-display text-xs font-bold text-[var(--text-primary)]">
              {hovered.shortTitle}
            </span>
            <span className="font-mono text-[10px] text-[var(--accent-primary)]">
              {hovered.primaryCategory}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
