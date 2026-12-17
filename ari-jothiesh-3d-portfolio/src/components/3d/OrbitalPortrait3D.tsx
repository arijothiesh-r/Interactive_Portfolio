import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { PROFILE } from '../../data/profile';
import { useTheme } from '../../hooks/useTheme';
import { getAdaptiveDpr, getDeviceTier, isWebGLAvailable } from '../../lib/webgl';
import { haloFragmentShader, haloVertexShader } from '../../shaders/atmosphereShaders';

interface OrbitalSceneProps {
  theme: 'dark' | 'light';
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  animate: boolean;
}

const OrbitalRingsScene: React.FC<OrbitalSceneProps> = ({ theme, pointerRef, animate }) => {
  const rootRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const techGroupRef = useRef<THREE.Group>(null);

  const {
    outerRingGeo,
    midRingGeo,
    innerRingGeo,
    octaGeo,
    icoGeo,
    torusKnotGeo,
    haloGeo,
    haloMat,
    particleGeo,
    particleMat,
  } = useMemo(() => {
    const outer = new THREE.TorusGeometry(2.55, 0.022, 16, 120);
    const mid = new THREE.TorusGeometry(2.28, 0.016, 16, 100);
    const inner = new THREE.TorusGeometry(2.04, 0.012, 12, 90);
    const octa = new THREE.OctahedronGeometry(0.15, 0);
    const ico = new THREE.IcosahedronGeometry(0.14, 0);
    const tk = new THREE.TorusKnotGeometry(0.11, 0.032, 48, 8);
    const hGeo = new THREE.PlaneGeometry(5.6, 5.6);

    const hMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColorA: { value: new THREE.Color(theme === 'dark' ? '#19CFA1' : '#087F70') },
        uColorB: { value: new THREE.Color(theme === 'dark' ? '#5D8BFF' : '#345BD1') },
        uOpacity: { value: theme === 'dark' ? 0.24 : 0.16 },
      },
      vertexShader: haloVertexShader,
      fragmentShader: haloFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const pCount = 72;
    const pGeo = new THREE.BufferGeometry();
    const pos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      const a = (i / pCount) * Math.PI * 2;
      const r = 2.1 + (i % 5) * 0.24;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = Math.sin(a) * r;
      pos[i * 3 + 2] = ((i % 7) - 3) * 0.22;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pMat = new THREE.PointsMaterial({
      color: theme === 'dark' ? '#D7B77D' : '#977445',
      size: 0.055,
      transparent: true,
      opacity: 0.78,
    });

    return {
      outerRingGeo: outer,
      midRingGeo: mid,
      innerRingGeo: inner,
      octaGeo: octa,
      icoGeo: ico,
      torusKnotGeo: tk,
      haloGeo: hGeo,
      haloMat: hMat,
      particleGeo: pGeo,
      particleMat: pMat,
    };
  }, [theme]);

  useEffect(() => {
    return () => {
      outerRingGeo.dispose();
      midRingGeo.dispose();
      innerRingGeo.dispose();
      octaGeo.dispose();
      icoGeo.dispose();
      torusKnotGeo.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
    };
  }, [
    outerRingGeo,
    midRingGeo,
    innerRingGeo,
    octaGeo,
    icoGeo,
    torusKnotGeo,
    haloGeo,
    haloMat,
    particleGeo,
    particleMat,
  ]);

  useFrame((state) => {
    if (!animate) return;
    const t = state.clock.elapsedTime;
    haloMat.uniforms.uTime.value = t;

    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        pointerRef.current.x * 0.22,
        0.05
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        -pointerRef.current.y * 0.16,
        0.05
      );
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.18;
      ring1Ref.current.rotation.x = 0.42 + Math.sin(t * 0.4) * 0.06;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.24;
      ring2Ref.current.rotation.y = -0.35 + Math.cos(t * 0.35) * 0.08;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.z = t * 0.14;
      ring3Ref.current.rotation.x = -0.5 + Math.sin(t * 0.3) * 0.05;
    }
    if (techGroupRef.current) {
      techGroupRef.current.rotation.z = t * 0.16;
      techGroupRef.current.children.forEach((child, idx) => {
        child.rotation.x = t * (0.5 + idx * 0.12);
        child.rotation.y = t * (0.6 + idx * 0.08);
      });
    }
  });

  const primaryColor = theme === 'dark' ? '#19CFA1' : '#087F70';
  const secondaryColor = theme === 'dark' ? '#5D8BFF' : '#345BD1';
  const goldColor = theme === 'dark' ? '#D7B77D' : '#977445';

  return (
    <>
      <ambientLight intensity={theme === 'dark' ? 0.75 : 1.15} />
      <directionalLight position={[4, 5, 5]} intensity={1.5} color="#ffffff" />
      <pointLight position={[-3, 2, 3]} intensity={1.8} color={primaryColor} />
      <pointLight position={[3, -2, 3]} intensity={1.4} color={secondaryColor} />

      <group ref={rootRef}>
        <mesh geometry={haloGeo} material={haloMat} position={[0, 0, -0.8]} />

        <mesh ref={ring1Ref} geometry={outerRingGeo}>
          <meshStandardMaterial color={goldColor} metalness={0.85} roughness={0.22} />
        </mesh>

        <mesh ref={ring2Ref} geometry={midRingGeo}>
          <meshStandardMaterial
            color={primaryColor}
            metalness={0.65}
            roughness={0.25}
            emissive={primaryColor}
            emissiveIntensity={0.2}
          />
        </mesh>

        <mesh ref={ring3Ref} geometry={innerRingGeo}>
          <meshStandardMaterial
            color={secondaryColor}
            metalness={0.6}
            roughness={0.3}
            emissive={secondaryColor}
            emissiveIntensity={0.18}
          />
        </mesh>

        <group ref={techGroupRef}>
          <mesh geometry={octaGeo} position={[2.45, 0.45, 0.35]}>
            <meshStandardMaterial color={primaryColor} metalness={0.7} roughness={0.2} />
          </mesh>
          <mesh geometry={icoGeo} position={[-2.35, -0.55, 0.4]}>
            <meshStandardMaterial color={secondaryColor} metalness={0.7} roughness={0.2} />
          </mesh>
          <mesh geometry={torusKnotGeo} position={[0.45, -2.4, 0.25]}>
            <meshStandardMaterial color={goldColor} metalness={0.85} roughness={0.22} />
          </mesh>
          <mesh geometry={octaGeo} position={[-0.6, 2.38, 0.3]}>
            <meshStandardMaterial color={goldColor} metalness={0.8} roughness={0.25} />
          </mesh>
        </group>

        <points geometry={particleGeo} material={particleMat} />
      </group>
    </>
  );
};

export const OrbitalPortrait3D: React.FC = () => {
  const { theme, ambient3DEnabled, reducedMotion } = useTheme();
  const [webglOk] = useState(() => isWebGLAvailable());
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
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

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (tier === 'mobile' || reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    pointerRef.current = { x: nx, y: ny };
    setTilt({ x: ny * 4.5, y: nx * 5.5 });
  };

  const handlePointerLeave = () => {
    pointerRef.current = { x: 0, y: 0 };
    setTilt({ x: 0, y: 0 });
  };

  const labelPositions = [
    { top: '6%', left: '8%', depth: 1.4 },
    { top: '12%', right: '6%', depth: 1.1 },
    { top: '34%', left: '-3%', depth: 1.6 },
    { top: '38%', right: '-4%', depth: 1.2 },
    { bottom: '28%', left: '0%', depth: 1.3 },
    { bottom: '22%', right: '0%', depth: 1.5 },
    { bottom: '5%', left: '16%', depth: 1.1 },
    { bottom: '6%', right: '14%', depth: 1.4 },
  ];

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto flex h-[360px] w-full max-w-[440px] sm:h-[440px] sm:max-w-[480px] items-center justify-center select-none"
    >
      {/* Real 3D Three.js Orbital Scene */}
      {webglOk && ambient3DEnabled && !reducedMotion ? (
        <div className="pointer-events-none absolute inset-0">
          <Canvas
            dpr={dpr}
            camera={{ position: [0, 0, 6.2], fov: 44 }}
            frameloop={inView ? 'always' : 'demand'}
            gl={{ alpha: true, antialias: true }}
          >
            <OrbitalRingsScene theme={theme} pointerRef={pointerRef} animate={inView} />
          </Canvas>
        </div>
      ) : (
        /* Static concentric orbital rings fallback */
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-[320px] w-[320px] sm:h-[370px] sm:w-[370px] rounded-full border border-[var(--accent-metallic)]/40" />
          <div className="absolute h-[280px] w-[280px] sm:h-[330px] sm:w-[330px] rounded-full border border-dashed border-[var(--accent-primary)]/40" />
        </div>
      )}

      {/* Sculptural Metallic Portrait Frame — keeps uploaded photograph clear and stable */}
      <div
        className="relative z-10 h-[210px] w-[210px] sm:h-[252px] sm:w-[252px] rounded-full p-[5px] transition-transform duration-300 ease-out"
        style={{
          transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          background:
            'linear-gradient(135deg, var(--accent-metallic), var(--accent-primary), var(--accent-secondary))',
          boxShadow:
            theme === 'dark'
              ? '0 24px 60px rgba(0,0,0,0.65), 0 0 42px rgba(25, 207, 161, 0.25)'
              : '0 20px 50px rgba(17,24,39,0.18), 0 0 32px rgba(8, 127, 112, 0.18)',
        }}
      >
        <div className="relative h-full w-full overflow-hidden rounded-full bg-[var(--bg-card)] ring-2 ring-white/20">
          <picture>
            <source srcSet={PROFILE.profileImageWebp} type="image/webp" />
            <img
              src={PROFILE.profileImageFallback}
              alt="Ari Jothiesh R portrait"
              className="h-full w-full object-cover object-top"
              loading="eager"
              decoding="async"
            />
          </picture>
          <div
            className="pointer-events-none absolute inset-0 rounded-full"
            style={{
              background:
                'linear-gradient(180deg, rgba(255,255,255,0.12) 0%, transparent 32%, rgba(8,12,20,0.18) 100%)',
            }}
          />
        </div>
      </div>

      {/* Floating Technical Labels around the orbital frame */}
      {PROFILE.heroOrbitLabels.map((label, idx) => {
        const pos = labelPositions[idx % labelPositions.length];
        return (
          <div
            key={label}
            className="pointer-events-none absolute z-20 hidden sm:flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass-strong)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--text-primary)] shadow-md backdrop-blur-md transition-transform duration-300"
            style={{
              ...pos,
              transform: reducedMotion
                ? undefined
                : `translate3d(${tilt.y * pos.depth * 1.4}px, ${-tilt.x * pos.depth * 1.4}px, 0)`,
            }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{
                background:
                  idx % 3 === 0
                    ? 'var(--accent-primary)'
                    : idx % 3 === 1
                      ? 'var(--accent-secondary)'
                      : 'var(--accent-metallic)',
              }}
            />
            <span>{label}</span>
          </div>
        );
      })}
    </div>
  );
};
