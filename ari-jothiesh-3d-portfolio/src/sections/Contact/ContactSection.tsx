import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Download, ExternalLink, FileText, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { useTheme } from '../../hooks/useTheme';
import { getAdaptiveDpr, getDeviceTier, isWebGLAvailable } from '../../lib/webgl';

function createMonogramTexture(theme: 'dark' | 'light'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = theme === 'dark' ? '#101827' : '#FFFFFF';
    ctx.fillRect(0, 0, 512, 512);

    ctx.strokeStyle = theme === 'dark' ? '#19CFA1' : '#087F70';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(256, 256, 210, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = theme === 'dark' ? '#D7B77D' : '#977445';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(256, 256, 185, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = theme === 'dark' ? '#F4F6FA' : '#111827';
    ctx.font = '700 132px "Space Grotesk", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('AJ.R', 256, 252);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const ClosingMonogramMesh: React.FC<{ theme: 'dark' | 'light'; animate: boolean }> = ({
  theme,
  animate,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const tex = useMemo(() => createMonogramTexture(theme), [theme]);

  useEffect(() => {
    return () => {
      tex.dispose();
    };
  }, [tex]);

  useFrame((state) => {
    if (!animate) return;
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.65) * 0.5;
      groupRef.current.rotation.x = Math.cos(t * 0.45) * 0.14;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.3;
      ringRef.current.rotation.x = 0.5;
    }
  });

  const primary = theme === 'dark' ? '#19CFA1' : '#087F70';
  const gold = theme === 'dark' ? '#D7B77D' : '#977445';

  return (
    <>
      <ambientLight intensity={theme === 'dark' ? 0.85 : 1.25} />
      <directionalLight position={[4, 4, 5]} intensity={1.5} />
      <pointLight position={[-3, 2, 3]} intensity={1.4} color={primary} />

      <group ref={groupRef}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[1.38, 1.38, 0.18, 64]} />
          <meshStandardMaterial color={gold} metalness={0.85} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0, 0.095]}>
          <circleGeometry args={[1.32, 64]} />
          <meshStandardMaterial map={tex} roughness={0.35} metalness={0.15} />
        </mesh>
        <mesh position={[0, 0, -0.095]} rotation={[0, Math.PI, 0]}>
          <circleGeometry args={[1.32, 64]} />
          <meshStandardMaterial map={tex} roughness={0.35} metalness={0.15} />
        </mesh>
        <mesh ref={ringRef}>
          <torusGeometry args={[1.76, 0.025, 16, 96]} />
          <meshStandardMaterial
            color={primary}
            metalness={0.75}
            roughness={0.2}
            emissive={primary}
            emissiveIntensity={0.2}
          />
        </mesh>
      </group>
    </>
  );
};

interface ContactSectionProps {
  onOpenQuickView: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenQuickView }) => {
  const { theme, ambient3DEnabled, reducedMotion } = useTheme();
  const [webglOk] = useState(() => isWebGLAvailable());
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const tier = useMemo(() => getDeviceTier(), []);
  const dpr = useMemo(() => getAdaptiveDpr(tier), [tier]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="contact" className="relative z-10 py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="glass-panel rounded-3xl p-7 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Copy & Verified Public Channels */}
          <div className="lg:col-span-7 space-y-6">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-primary)]">
              09 · Connect &amp; Collaborate
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
              Let&apos;s Build Something Meaningful.
            </h2>
            <p className="max-w-xl text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
              {PROFILE.secondaryTagline} Open to internships, collaborative AI/ML builds, and
              software engineering opportunities.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:brightness-110"
                style={{
                  background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                }}
              >
                <Linkedin className="h-4 w-4" />
                <span>Connect on LinkedIn</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-secondary)]"
              >
                <Github className="h-4 w-4" />
                <span>View GitHub</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-60" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-metallic)]"
              >
                <Download className="h-4 w-4 text-[var(--accent-metallic)]" />
                <span>Resume (Google Drive)</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-60" />
              </a>

              <button
                type="button"
                onClick={onOpenQuickView}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/80 px-4 py-3 text-sm font-semibold text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
              >
                <FileText className="h-4 w-4 text-[var(--accent-primary)]" />
                <span>Recruiter Quick View</span>
              </button>
            </div>
          </div>

          {/* Right Rotating 3D AJ.R Closing Visual */}
          <div
            ref={containerRef}
            className="lg:col-span-5 flex h-[240px] sm:h-[280px] items-center justify-center"
          >
            {webglOk && ambient3DEnabled && !reducedMotion ? (
              <Canvas
                dpr={dpr}
                camera={{ position: [0, 0, 4.6], fov: 42 }}
                frameloop={inView ? 'always' : 'demand'}
                gl={{ alpha: true, antialias: true }}
              >
                <ClosingMonogramMesh theme={theme} animate={inView} />
              </Canvas>
            ) : (
              <div className="flex h-44 w-44 items-center justify-center rounded-full border-2 border-[var(--accent-metallic)] bg-[var(--bg-card)] shadow-xl">
                <span className="font-display text-4xl font-bold text-[var(--text-primary)]">
                  AJ<span className="text-[var(--accent-metallic)]">.R</span>
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
