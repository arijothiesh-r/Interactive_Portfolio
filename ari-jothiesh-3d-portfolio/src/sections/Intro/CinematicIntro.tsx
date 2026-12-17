import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { FastForward, Sparkles } from 'lucide-react';
import { isWebGLAvailable } from '../../lib/webgl';
import { useTheme } from '../../hooks/useTheme';

interface CinematicIntroProps {
  visible: boolean;
  onComplete: () => void;
}

function createBadgeFaceTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 1024, 640);
    grad.addColorStop(0, '#0E1726');
    grad.addColorStop(0.5, '#152236');
    grad.addColorStop(1, '#09111E');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 640);

    // Subtle engraved micro-grid
    ctx.strokeStyle = 'rgba(25, 207, 161, 0.09)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= 1024; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 640);
      ctx.stroke();
    }
    for (let y = 0; y <= 640; y += 48) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1024, y);
      ctx.stroke();
    }

    // Metallic border inlay
    ctx.strokeStyle = 'rgba(215, 183, 125, 0.55)';
    ctx.lineWidth = 4;
    ctx.strokeRect(30, 30, 964, 580);

    // Corner registration ticks
    ctx.fillStyle = '#19CFA1';
    ctx.fillRect(46, 46, 22, 4);
    ctx.fillRect(46, 46, 4, 22);
    ctx.fillRect(956, 590, 22, 4);
    ctx.fillRect(974, 572, 4, 22);

    // AJ.R Monogram Badge Emblem
    ctx.fillStyle = 'rgba(25, 207, 161, 0.14)';
    ctx.beginPath();
    ctx.arc(512, 195, 76, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#19CFA1';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = '#F4F6FA';
    ctx.font = '700 62px "Space Grotesk", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('AJ.R', 512, 198);

    // Engraved Name
    ctx.fillStyle = '#F4F6FA';
    ctx.font = '700 54px "Space Grotesk", sans-serif';
    ctx.fillText('ARI JOTHIESH R', 512, 355);

    // Divider line
    const lineGrad = ctx.createLinearGradient(230, 0, 794, 0);
    lineGrad.addColorStop(0, 'transparent');
    lineGrad.addColorStop(0.5, '#D7B77D');
    lineGrad.addColorStop(1, 'transparent');
    ctx.strokeStyle = lineGrad;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(230, 412);
    ctx.lineTo(794, 412);
    ctx.stroke();

    // Roles line
    ctx.fillStyle = '#19CFA1';
    ctx.font = '600 22px "JetBrains Mono", monospace';
    ctx.fillText('AI  ·  DATA SCIENCE  ·  SOFTWARE ENGINEERING', 512, 466);

    ctx.fillStyle = '#9CAAC0';
    ctx.font = '500 18px "Manrope", sans-serif';
    ctx.fillText('TURNING DATA INTO INTELLIGENCE', 512, 530);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const IdentityBadge3D: React.FC<{ startTime: number }> = ({ startTime }) => {
  const groupRef = useRef<THREE.Group>(null);
  const sweepLightRef = useRef<THREE.PointLight>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const badgeTexture = useMemo(() => createBadgeFaceTexture(), []);

  // Rounded rectangle extruded chassis
  const { chassisGeo, glassGeo, rimGeo, particleGeo, particleMat, baseOffsets } = useMemo(() => {
    const w = 4.2;
    const h = 2.6;
    const r = 0.24;

    const shape = new THREE.Shape();
    shape.moveTo(-w / 2 + r, -h / 2);
    shape.lineTo(w / 2 - r, -h / 2);
    shape.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
    shape.lineTo(w / 2, h / 2 - r);
    shape.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
    shape.lineTo(-w / 2 + r, h / 2);
    shape.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
    shape.lineTo(-w / 2, -h / 2 + r);
    shape.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);

    const chassis = new THREE.ExtrudeGeometry(shape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.035,
      bevelSegments: 4,
    });
    chassis.center();

    const glass = new THREE.PlaneGeometry(4.02, 2.42);
    const rim = new THREE.TorusGeometry(2.65, 0.014, 12, 90);

    const count = 140;
    const pGeo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const offsets: [number, number, number][] = [];
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const rad = 2.2 + Math.random() * 3.8;
      const px = Math.cos(theta) * rad;
      const py = (Math.random() - 0.5) * 4.0;
      const pz = Math.sin(theta) * rad - 0.5;
      pos[i * 3] = px;
      pos[i * 3 + 1] = py;
      pos[i * 3 + 2] = pz;
      offsets.push([px, py, pz]);
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pMat = new THREE.PointsMaterial({
      color: '#19CFA1',
      size: 0.06,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    return {
      chassisGeo: chassis,
      glassGeo: glass,
      rimGeo: rim,
      particleGeo: pGeo,
      particleMat: pMat,
      baseOffsets: offsets,
    };
  }, []);

  useEffect(() => {
    return () => {
      badgeTexture.dispose();
      chassisGeo.dispose();
      glassGeo.dispose();
      rimGeo.dispose();
      particleGeo.dispose();
      particleMat.dispose();
    };
  }, [badgeTexture, chassisGeo, glassGeo, rimGeo, particleGeo, particleMat]);

  useFrame((state) => {
    const elapsed = (performance.now() - startTime) / 1000;

    // 0 - 0.5s: reveal environment & ambient particles
    // 0.5 - 1.2s: badge emerges from distance, rotates on Y axis, reflection sweeps
    // 1.2 - 2.0s: camera approaches badge
    // 2.0 - 3.0s: badge rotates to final angle, particles part outward

    const cameraZ =
      elapsed < 0.5
        ? 9.2
        : elapsed < 1.2
          ? THREE.MathUtils.lerp(9.2, 7.2, (elapsed - 0.5) / 0.7)
          : elapsed < 2.0
            ? THREE.MathUtils.lerp(7.2, 5.1, (elapsed - 1.2) / 0.8)
            : THREE.MathUtils.lerp(5.1, 4.4, Math.min(1, (elapsed - 2.0) / 1.0));
    state.camera.position.z = cameraZ;

    if (groupRef.current) {
      if (elapsed < 0.5) {
        groupRef.current.position.z = -9;
        groupRef.current.scale.setScalar(0.45);
        groupRef.current.rotation.y = -Math.PI * 0.85;
      } else if (elapsed < 1.2) {
        const p = (elapsed - 0.5) / 0.7;
        const ease = 1 - Math.pow(1 - p, 3);
        groupRef.current.position.z = THREE.MathUtils.lerp(-9, 0, ease);
        groupRef.current.scale.setScalar(THREE.MathUtils.lerp(0.45, 1, ease));
        groupRef.current.rotation.y = THREE.MathUtils.lerp(-Math.PI * 0.85, 0.14, ease);
      } else if (elapsed < 2.0) {
        const p = (elapsed - 1.2) / 0.8;
        groupRef.current.rotation.y = THREE.MathUtils.lerp(0.14, -0.05, p);
        groupRef.current.rotation.x = THREE.MathUtils.lerp(0.06, 0.0, p);
      } else {
        const p = Math.min(1, (elapsed - 2.0) / 1.0);
        groupRef.current.rotation.y = THREE.MathUtils.lerp(-0.05, 0.18, p);
        groupRef.current.rotation.x = THREE.MathUtils.lerp(0, -0.06, p);
      }
    }

    if (sweepLightRef.current) {
      const sweep = ((elapsed - 0.45) / 1.1) * 8 - 4;
      sweepLightRef.current.position.x = THREE.MathUtils.clamp(sweep, -4.5, 4.5);
      sweepLightRef.current.intensity = elapsed > 0.4 ? 5.5 : 0.8;
    }

    if (particlesRef.current) {
      const posAttr = particleGeo.getAttribute('position') as THREE.BufferAttribute;
      const partFactor = elapsed > 2.0 ? Math.min(1, (elapsed - 2.0) / 1.0) : 0;
      for (let i = 0; i < baseOffsets.length; i++) {
        const [bx, by, bz] = baseOffsets[i];
        const push = 1 + partFactor * 1.45;
        posAttr.setXYZ(
          i,
          bx * push,
          by * (1 + partFactor * 0.5) + Math.sin(elapsed * 2 + i) * 0.06,
          bz + partFactor * 1.8
        );
      }
      posAttr.needsUpdate = true;
      particleMat.opacity = elapsed < 0.4 ? elapsed * 2 : Math.max(0.15, 0.88 - partFactor * 0.7);
    }
  });

  return (
    <>
      <color attach="background" args={['#080C14']} />
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 5, 6]} intensity={1.8} color="#F4F6FA" />
      <pointLight ref={sweepLightRef} position={[-4, 1.5, 3.2]} intensity={4} color="#D7B77D" />
      <pointLight position={[-3, -2, 3]} intensity={2.2} color="#19CFA1" />
      <pointLight position={[3, 2, 3]} intensity={1.8} color="#5D8BFF" />

      <group ref={groupRef}>
        {/* Brushed metallic chamfered chassis */}
        <mesh geometry={chassisGeo}>
          <meshStandardMaterial color="#1D2B40" metalness={0.88} roughness={0.26} />
        </mesh>

        {/* Engraved & illuminated front face */}
        <mesh geometry={glassGeo} position={[0, 0, 0.112]}>
          <meshStandardMaterial map={badgeTexture} metalness={0.35} roughness={0.32} />
        </mesh>

        {/* Layered clearcoat glass surface */}
        <mesh geometry={glassGeo} position={[0, 0, 0.122]}>
          <meshPhysicalMaterial
            color="#ffffff"
            transparent
            opacity={0.1}
            roughness={0.08}
            metalness={0.1}
            clearcoat={1}
            clearcoatRoughness={0.06}
          />
        </mesh>

        {/* Orbital halo ring around badge */}
        <mesh geometry={rimGeo} rotation={[0.45, 0.25, 0]}>
          <meshStandardMaterial
            color="#D7B77D"
            metalness={0.9}
            roughness={0.2}
            emissive="#19CFA1"
            emissiveIntensity={0.25}
          />
        </mesh>
      </group>

      <points ref={particlesRef} geometry={particleGeo} material={particleMat} />
    </>
  );
};

export const CinematicIntro: React.FC<CinematicIntroProps> = ({ visible, onComplete }) => {
  const { reducedMotion } = useTheme();
  const [webglOk] = useState(() => isWebGLAvailable());
  const [startTime, setStartTime] = useState(() => performance.now());
  const [phase, setPhase] = useState<'enter' | 'focus' | 'exit'>('enter');

  useEffect(() => {
    if (!visible) return;
    setStartTime(performance.now());
    setPhase('enter');

    if (reducedMotion) {
      const quickTimer = setTimeout(onComplete, 900);
      return () => clearTimeout(quickTimer);
    }

    const t1 = setTimeout(() => setPhase('focus'), 1200);
    const t2 = setTimeout(() => setPhase('exit'), 2350);
    const t3 = setTimeout(onComplete, 3100);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onComplete();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [visible, reducedMotion, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="cinematic-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#080C14] text-[#F4F6FA] overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Cinematic Portfolio Introduction"
        >
          {webglOk && !reducedMotion ? (
            <div className="absolute inset-0">
              <Canvas camera={{ position: [0, 0, 9], fov: 42 }} dpr={[1, 1.75]}>
                <IdentityBadge3D startTime={startTime} />
              </Canvas>
            </div>
          ) : (
            /* Elegant lightweight fallback when WebGL is unavailable or reduced motion is active */
            <div className="relative z-10 px-6 max-w-lg w-full">
              <div className="rounded-3xl border border-[#19CFA1]/35 bg-gradient-to-br from-[#101827] to-[#080C14] p-10 text-center shadow-2xl">
                <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-[#19CFA1]/50 bg-[#19CFA1]/10 font-display text-2xl font-bold text-[#F4F6FA]">
                  AJ<span className="text-[#D7B77D]">.R</span>
                </div>
                <h2 className="font-display text-3xl font-bold tracking-tight">ARI JOTHIESH R</h2>
                <p className="mt-2 font-mono text-xs tracking-[0.22em] text-[#19CFA1]">
                  AI · DATA SCIENCE · SOFTWARE ENGINEERING
                </p>
              </div>
            </div>
          )}

          {/* Subtle synchronized typography overlay */}
          <div className="pointer-events-none relative z-10 mt-auto mb-12 flex flex-col items-center gap-3 px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{
                opacity: phase === 'exit' ? 0 : 1,
                y: phase === 'exit' ? -8 : 0,
              }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#101827]/75 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#9CAAC0] backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#19CFA1]" />
              <span>Ari Jothiesh R · Turning Data Into Intelligence</span>
            </motion.div>
          </div>

          {/* Skip Intro button */}
          <button
            type="button"
            onClick={onComplete}
            className="fixed top-5 right-5 z-[95] inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#101827]/85 px-4 py-2 text-xs font-semibold text-[#F4F6FA] backdrop-blur-md transition hover:border-[#19CFA1] hover:text-[#19CFA1]"
          >
            <span>Skip Intro</span>
            <FastForward className="h-3.5 w-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
