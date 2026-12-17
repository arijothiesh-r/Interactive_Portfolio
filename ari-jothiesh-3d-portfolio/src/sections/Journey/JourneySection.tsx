import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Compass,
  GraduationCap,
  Pause,
  Play,
  Sparkles,
} from 'lucide-react';
import {
  EXPERIENCES,
  JOURNEY_MILESTONES,
  JourneyCategory,
  JourneyMilestone,
} from '../../data/experience';
import { useTheme } from '../../hooks/useTheme';
import { getAdaptiveDpr, getDeviceTier, isWebGLAvailable } from '../../lib/webgl';

gsap.registerPlugin(ScrollTrigger);

const YEARS: ('2026' | '2025' | '2024' | '2023')[] = ['2026', '2025', '2024', '2023'];

const TimeDialScene: React.FC<{
  activeYearIndex: number;
  theme: 'dark' | 'light';
  animate: boolean;
}> = ({ activeYearIndex, theme, animate }) => {
  const outerRef = useRef<THREE.Mesh>(null);
  const midRef = useRef<THREE.Mesh>(null);
  const pointerRef = useRef<THREE.Group>(null);

  const primary = theme === 'dark' ? '#19CFA1' : '#087F70';
  const secondary = theme === 'dark' ? '#5D8BFF' : '#345BD1';
  const gold = theme === 'dark' ? '#D7B77D' : '#977445';

  useFrame((state, delta) => {
    if (!animate) return;
    const t = state.clock.elapsedTime;
    if (outerRef.current) outerRef.current.rotation.z = t * 0.16;
    if (midRef.current) midRef.current.rotation.z = -t * 0.24;
    if (pointerRef.current) {
      const targetAngle = -(activeYearIndex / YEARS.length) * Math.PI * 2;
      pointerRef.current.rotation.z = THREE.MathUtils.lerp(
        pointerRef.current.rotation.z,
        targetAngle,
        Math.min(1, delta * 5)
      );
    }
  });

  return (
    <>
      <ambientLight intensity={theme === 'dark' ? 0.85 : 1.2} />
      <directionalLight position={[3, 4, 5]} intensity={1.4} />
      <pointLight position={[-2, 2, 3]} intensity={1.5} color={primary} />

      <mesh ref={outerRef}>
        <torusGeometry args={[1.65, 0.032, 14, 96]} />
        <meshStandardMaterial color={gold} metalness={0.85} roughness={0.22} />
      </mesh>

      <mesh ref={midRef}>
        <torusGeometry args={[1.28, 0.025, 12, 80]} />
        <meshStandardMaterial
          color={primary}
          metalness={0.65}
          roughness={0.25}
          emissive={primary}
          emissiveIntensity={0.22}
        />
      </mesh>

      <mesh>
        <torusGeometry args={[0.92, 0.016, 12, 64]} />
        <meshStandardMaterial color={secondary} metalness={0.6} roughness={0.3} />
      </mesh>

      <group ref={pointerRef}>
        <mesh position={[0, 1.45, 0.08]}>
          <octahedronGeometry args={[0.14, 0]} />
          <meshStandardMaterial color={primary} metalness={0.8} roughness={0.2} />
        </mesh>
      </group>
    </>
  );
};

function getCategoryIcon(category: JourneyCategory) {
  switch (category) {
    case 'Project':
      return <Code2 className="h-5 w-5" />;
    case 'Achievement':
      return <Award className="h-5 w-5" />;
    case 'Internship':
      return <Briefcase className="h-5 w-5" />;
    case 'Education':
      return <GraduationCap className="h-5 w-5" />;
  }
}

function getCategoryAccent(category: JourneyCategory): string {
  switch (category) {
    case 'Project':
      return 'var(--accent-primary)';
    case 'Achievement':
      return 'var(--accent-metallic)';
    case 'Internship':
      return 'var(--accent-secondary)';
    case 'Education':
      return 'var(--accent-rose)';
  }
}

export const JourneySection: React.FC = () => {
  const { theme, ambient3DEnabled, reducedMotion } = useTheme();
  const [webglOk] = useState(() => isWebGLAvailable());
  const [slideIndex, setSlideIndex] = useState(0);
  const [slideDir, setSlideDir] = useState<1 | -1>(1);
  const [autoSlide, setAutoSlide] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState<'All' | JourneyCategory>('All');
  const [inView, setInView] = useState(true);

  const sectionRef = useRef<HTMLElement>(null);
  const trunkRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);

  const tier = useMemo(() => getDeviceTier(), []);
  const dpr = useMemo(() => getAdaptiveDpr(tier), [tier]);

  const visibleMilestones = useMemo(
    () =>
      categoryFilter === 'All'
        ? JOURNEY_MILESTONES
        : JOURNEY_MILESTONES.filter((m) => m.category === categoryFilter),
    [categoryFilter]
  );

  const safeSlideIndex = slideIndex % Math.max(1, visibleMilestones.length);
  const activeMilestone: JourneyMilestone =
    visibleMilestones[safeSlideIndex] ?? visibleMilestones[0];
  const activeYear = activeMilestone.year;
  const activeYearIdx = YEARS.indexOf(activeYear);

  // Auto-advance journey slides
  useEffect(() => {
    if (!autoSlide || reducedMotion || !inView) return;
    const id = setInterval(() => {
      if (!document.hidden) {
        setSlideDir(1);
        setSlideIndex((prev) => (prev + 1) % visibleMilestones.length);
      }
    }, 4500);
    return () => clearInterval(id);
  }, [autoSlide, reducedMotion, inView, visibleMilestones.length]);

  // Intersection visibility + GSAP scroll-driven center beam
  useEffect(() => {
    const sec = sectionRef.current;
    if (!sec) return;
    const visObs = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { threshold: 0.02 }
    );
    visObs.observe(sec);

    if (reducedMotion || !trunkRef.current || !beamRef.current) {
      return () => visObs.disconnect();
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        beamRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: trunkRef.current,
            start: 'top 72%',
            end: 'bottom 78%',
            scrub: 0.35,
          },
        }
      );
    }, sectionRef);

    return () => {
      visObs.disconnect();
      ctx.revert();
    };
  }, [reducedMotion, visibleMilestones.length]);

  const goToSlide = (nextIdx: number, dir: 1 | -1) => {
    setAutoSlide(false);
    setSlideDir(dir);
    setSlideIndex((nextIdx + visibleMilestones.length) % visibleMilestones.length);
  };

  const jumpToYear = (year: '2026' | '2025' | '2024' | '2023') => {
    const idx = visibleMilestones.findIndex((m) => m.year === year);
    if (idx !== -1) {
      goToSlide(idx, idx >= safeSlideIndex ? 1 : -1);
    }
    const el = sectionRef.current?.querySelector<HTMLElement>(`[data-milestone-year="${year}"]`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="relative z-10 py-20 sm:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="text-center mb-12"
        >
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-primary)]">
            03 · Career Time Machine
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
            My Journey &amp; Experience
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm sm:text-base text-[var(--text-secondary)]">
            Interactive stage slides and alternating timeline connecting verified projects,
            research &amp; patent achievements, internships, and academic milestones.
          </p>
        </motion.div>

        {/* Dimensional Professional Experience Cards */}
        <div className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {EXPERIENCES.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={reducedMotion ? undefined : { opacity: 0, x: idx === 0 ? -24 : 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="glass-panel rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-4 border-l-4"
              style={{
                borderLeftColor: idx === 0 ? 'var(--accent-primary)' : 'var(--accent-secondary)',
              }}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-primary)]/15 px-3 py-1 font-mono text-[11px] font-semibold text-[var(--accent-primary)]">
                    <Briefcase className="h-3.5 w-3.5" />
                    <span>{exp.type}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent-metallic)]">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{exp.duration}</span>
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-[var(--text-primary)]">
                  {exp.role}
                </h3>
                <p className="text-sm font-semibold text-[var(--accent-secondary)]">
                  {exp.organisation}
                </p>
              </div>

              <ul className="space-y-2 pt-3 border-t border-[var(--border-subtle)]">
                {exp.responsibilities.map((item) => (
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

        {/* Interactive Stage Slider + Rotating 3D Time Dial */}
        <div className="mb-14 glass-panel rounded-3xl p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left: 3D Dial + Year Jump */}
          <div className="lg:col-span-4 flex flex-col items-center space-y-4">
            <div className="flex w-full items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                <Compass className="h-3.5 w-3.5" />
                <span>Time Dial</span>
              </span>
              <button
                type="button"
                onClick={() => setAutoSlide((p) => !p)}
                className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1 font-mono text-[10px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                {autoSlide ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                <span>{autoSlide ? 'Auto Slides On' : 'Paused'}</span>
              </button>
            </div>

            <div className="relative flex h-44 w-full items-center justify-center">
              {webglOk && ambient3DEnabled && !reducedMotion ? (
                <div className="absolute inset-0">
                  <Canvas
                    dpr={dpr}
                    camera={{ position: [0, 0, 4.3], fov: 44 }}
                    frameloop={inView ? 'always' : 'demand'}
                    gl={{ alpha: true, antialias: true }}
                  >
                    <TimeDialScene
                      activeYearIndex={activeYearIdx}
                      theme={theme}
                      animate={inView}
                    />
                  </Canvas>
                </div>
              ) : (
                <div
                  aria-hidden="true"
                  className="absolute h-36 w-36 rounded-full border-2 border-dashed border-[var(--accent-primary)]/40"
                />
              )}
              <motion.div
                key={activeYear}
                initial={reducedMotion ? undefined : { opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="relative z-10 font-display text-5xl font-bold tracking-tighter pointer-events-none"
                style={{ color: 'var(--accent-metallic)' }}
              >
                {activeYear}
              </motion.div>
            </div>

            <div className="grid w-full grid-cols-4 gap-1.5">
              {YEARS.map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => jumpToYear(yr)}
                  className={`rounded-lg py-1.5 font-mono text-xs font-semibold transition ${
                    activeYear === yr
                      ? 'bg-[var(--accent-primary)] text-[#080C14]'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {yr}
                </button>
              ))}
            </div>
          </div>

          {/* Right: Animated Milestone Slide Stage */}
          <div className="lg:col-span-8 flex flex-col justify-between gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {(['All', 'Project', 'Achievement', 'Internship', 'Education'] as const).map(
                  (cat) => {
                    const active = categoryFilter === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => {
                          setCategoryFilter(cat);
                          setSlideIndex(0);
                        }}
                        className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                          active
                            ? 'bg-[var(--accent-primary)] text-[#080C14]'
                            : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  }
                )}
              </div>

              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  Slide {safeSlideIndex + 1} / {visibleMilestones.length}
                </span>
                <button
                  type="button"
                  onClick={() => goToSlide(safeSlideIndex - 1, -1)}
                  aria-label="Previous journey slide"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => goToSlide(safeSlideIndex + 1, 1)}
                  aria-label="Next journey slide"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative min-h-[210px] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/65 p-5 sm:p-6">
              <AnimatePresence mode="wait" custom={slideDir}>
                <motion.div
                  key={activeMilestone.id}
                  custom={slideDir}
                  initial={
                    reducedMotion
                      ? undefined
                      : { opacity: 0, x: slideDir * 52, scale: 0.98 }
                  }
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={
                    reducedMotion
                      ? undefined
                      : { opacity: 0, x: slideDir * -52, scale: 0.98 }
                  }
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 font-mono text-[11px] font-semibold border"
                      style={{
                        color: getCategoryAccent(activeMilestone.category),
                        borderColor: `color-mix(in srgb, ${getCategoryAccent(
                          activeMilestone.category
                        )} 45%, transparent)`,
                        backgroundColor: `color-mix(in srgb, ${getCategoryAccent(
                          activeMilestone.category
                        )} 14%, transparent)`,
                      }}
                    >
                      {getCategoryIcon(activeMilestone.category)}
                      <span>{activeMilestone.category}</span>
                    </span>
                    <span className="font-mono text-xs text-[var(--accent-metallic)]">
                      {activeMilestone.date}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                      {activeMilestone.title}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-[var(--accent-secondary)]">
                      {activeMilestone.subtitle}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                    {activeMilestone.description}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {activeMilestone.highlights.map((h) => (
                      <span
                        key={h}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 px-2.5 py-1 text-[11px] text-[var(--text-primary)]"
                      >
                        <Sparkles className="h-3 w-3 text-[var(--accent-primary)]" />
                        <span>{h}</span>
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Slide Progress Dots */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {visibleMilestones.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  aria-label={`Go to slide ${idx + 1}: ${m.title}`}
                  onClick={() => goToSlide(idx, idx >= safeSlideIndex ? 1 : -1)}
                  className={`h-2 rounded-full transition-all ${
                    idx === safeSlideIndex
                      ? 'w-8 bg-[var(--accent-primary)]'
                      : 'w-2.5 bg-[var(--border-strong)] hover:bg-[var(--accent-secondary)]'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Center-Line Alternating Timeline (Both Sides One After Another) */}
        <div ref={trunkRef} className="relative py-2">
          {/* Base Central Vertical Line */}
          <div
            aria-hidden="true"
            className="absolute left-5 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] rounded-full bg-[var(--border-subtle)]"
          />

          {/* GSAP Scroll-Driven Luminous Progress Beam */}
          <div
            ref={beamRef}
            aria-hidden="true"
            className="absolute left-5 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[3px] origin-top rounded-full"
            style={{
              background:
                'linear-gradient(180deg, var(--accent-primary), var(--accent-secondary), var(--accent-metallic))',
              boxShadow: '0 0 18px rgba(25, 207, 161, 0.45)',
            }}
          />

          <div className="relative z-10 space-y-8 sm:space-y-10">
            {visibleMilestones.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              const isSelected = item.id === activeMilestone.id;
              const accent = getCategoryAccent(item.category);

              return (
                <motion.div
                  key={item.id}
                  data-milestone-year={item.year}
                  initial={
                    reducedMotion
                      ? undefined
                      : { opacity: 0, x: isLeft ? -42 : 42, y: 12 }
                  }
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative flex items-center pl-12 md:pl-0 ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Milestone Card Side */}
                  <div
                    className={`w-full md:w-[calc(50%-2.25rem)] ${
                      isLeft ? 'md:pr-2' : 'md:pl-2'
                    }`}
                  >
                    <div
                      onClick={() => goToSlide(idx, idx >= safeSlideIndex ? 1 : -1)}
                      className={`glass-card group cursor-pointer rounded-2xl p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 ${
                        isSelected ? 'border-[var(--border-strong)] shadow-xl' : ''
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                        <span
                          className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider border"
                          style={{
                            color: accent,
                            borderColor: `color-mix(in srgb, ${accent} 45%, transparent)`,
                            backgroundColor: `color-mix(in srgb, ${accent} 14%, transparent)`,
                          }}
                        >
                          {item.category}
                        </span>
                        <span className="font-mono text-xs text-[var(--accent-metallic)]">
                          {item.date}
                        </span>
                      </div>

                      <h3 className="font-display text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 font-mono text-xs text-[var(--accent-secondary)]">
                        {item.subtitle}
                      </p>

                      <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                        {item.description}
                      </p>

                      <ul className="mt-3.5 space-y-1.5 border-t border-[var(--border-subtle)] pt-3">
                        {item.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-2 text-xs text-[var(--text-secondary)]"
                          >
                            <span
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                              style={{ backgroundColor: accent }}
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Central Timeline Node Badge */}
                  <div className="absolute left-0 md:static md:mx-auto z-20 flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] shadow-lg transition-transform duration-300 hover:scale-110">
                    <span style={{ color: accent }}>{getCategoryIcon(item.category)}</span>
                  </div>

                  {/* Opposite Spacer Side */}
                  <div className="hidden md:block md:w-[calc(50%-2.25rem)]" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
