import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ExternalLink, Eye, Github } from 'lucide-react';
import { ProjectItem } from '../../data/projects';
import { useTheme } from '../../hooks/useTheme';

interface ProjectCard3DProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export const ProjectCard3D: React.FC<ProjectCard3DProps> = ({ project, onSelect }) => {
  const { reducedMotion } = useTheme();
  const cardRef = useRef<HTMLElement>(null);
  const targetRef = useRef({ rx: 0, ry: 0, scale: 1, gx: 50, gy: 50 });
  const currentRef = useRef({ rx: 0, ry: 0, scale: 1, gx: 50, gy: 50 });
  const rafRef = useRef<number | null>(null);
  const [hovered, setHovered] = useState(false);
  const [transformState, setTransformState] = useState({
    rx: 0,
    ry: 0,
    scale: 1,
    gx: 50,
    gy: 50,
  });

  useEffect(() => {
    if (!hovered || reducedMotion) return;

    const loop = () => {
      const c = currentRef.current;
      const t = targetRef.current;
      c.rx += (t.rx - c.rx) * 0.14;
      c.ry += (t.ry - c.ry) * 0.14;
      c.scale += (t.scale - c.scale) * 0.14;
      c.gx += (t.gx - c.gx) * 0.18;
      c.gy += (t.gy - c.gy) * 0.18;

      setTransformState({ ...c });
      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [hovered, reducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || e.pointerType === 'touch') return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    targetRef.current = {
      rx: (0.5 - py) * 14, // max ~7 deg X-tilt
      ry: (px - 0.5) * 18, // max ~9 deg Y-tilt
      scale: 1.035,
      gx: px * 100,
      gy: py * 100,
    };
  };

  const handlePointerLeave = () => {
    setHovered(false);
    targetRef.current = { rx: 0, ry: 0, scale: 1, gx: 50, gy: 50 };
    currentRef.current = { rx: 0, ry: 0, scale: 1, gx: 50, gy: 50 };
    setTransformState({ rx: 0, ry: 0, scale: 1, gx: 50, gy: 50 });
  };

  return (
    <article
      ref={cardRef}
      onPointerEnter={() => !reducedMotion && setHovered(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="group relative rounded-3xl transition-shadow duration-300"
      style={{
        perspective: '1100px',
      }}
    >
      {/* Ambient Backlight Glow on Hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2 rounded-[28px] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-65"
        style={{
          background: `radial-gradient(circle at ${transformState.gx}% ${transformState.gy}%, ${project.accentColor}44, transparent 70%)`,
        }}
      />

      <div
        className="glass-card relative flex h-full flex-col justify-between rounded-3xl p-5 sm:p-6 transition-transform duration-300 ease-out overflow-hidden"
        style={{
          transformStyle: reducedMotion ? 'flat' : 'preserve-3d',
          transform: reducedMotion
            ? undefined
            : `rotateX(${transformState.rx}deg) rotateY(${transformState.ry}deg) scale(${transformState.scale})`,
          borderColor: hovered ? `${project.accentColor}66` : undefined,
        }}
      >
        {/* Foreground Animated Specular Glare */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(circle at ${transformState.gx}% ${transformState.gy}%, rgba(255,255,255,0.14), transparent 55%)`,
          }}
        />

        <div>
          {/* Floating Glass-Framed Device Screen */}
          <div
            onClick={() => onSelect(project)}
            className="relative mb-5 cursor-pointer rounded-2xl border border-white/15 bg-[#090F1A] p-1.5 shadow-2xl transition-transform duration-300"
            style={{
              transform: reducedMotion
                ? undefined
                : hovered
                  ? 'translateZ(34px)'
                  : 'translateZ(10px)',
              boxShadow: hovered
                ? `0 24px 44px -14px rgba(0,0,0,0.65), 0 0 0 1px ${project.accentColor}55`
                : '0 14px 28px -12px rgba(0,0,0,0.5)',
            }}
          >
            {/* Device Bezel Top Dots */}
            <div className="flex items-center justify-between px-2.5 pb-1.5 pt-0.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
              </div>
              <span className="font-mono text-[10px] text-slate-400">{project.date}</span>
            </div>

            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-slate-950">
              <picture>
                <source srcSet={project.thumbnailWebp} type="image/webp" />
                <img
                  src={project.thumbnailFallback}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  loading="lazy"
                  decoding="async"
                />
              </picture>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

              <span
                className="absolute bottom-2.5 left-2.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white backdrop-blur-md border border-white/15"
                style={{ backgroundColor: `${project.accentColor}cc` }}
              >
                {project.primaryCategory}
              </span>

              <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-0.5 text-[10px] font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100 backdrop-blur-md">
                <Eye className="h-3 w-3" />
                <span>Case Study</span>
              </span>
            </div>
          </div>

          {/* Title & Description Layer */}
          <div
            style={{
              transform: reducedMotion ? undefined : hovered ? 'translateZ(22px)' : 'translateZ(4px)',
              transition: 'transform 0.25s ease-out',
            }}
          >
            <h3
              onClick={() => onSelect(project)}
              className="cursor-pointer font-display text-xl font-bold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-primary)]"
            >
              {project.title}
            </h3>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.description}
            </p>
          </div>
        </div>

        {/* Tech Pills & Always-Accessible CTA Buttons */}
        <div
          className="mt-5 space-y-4"
          style={{
            transform: reducedMotion ? undefined : hovered ? 'translateZ(26px)' : 'translateZ(6px)',
            transition: 'transform 0.25s ease-out',
          }}
        >
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 6).map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/85 px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)]"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 6 && (
              <span className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 px-2 py-1 font-mono text-[11px] text-[var(--text-muted)]">
                +{project.technologies.length - 6}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[var(--border-subtle)] pt-4">
            <div className="flex items-center gap-2">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-primary)]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>

              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--accent-primary)]/15 px-3.5 py-2 text-xs font-semibold text-[var(--accent-primary)] transition hover:bg-[var(--accent-primary)]/25"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white shadow-md transition hover:brightness-110"
              style={{
                background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
              }}
            >
              <span>View Case Study</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
