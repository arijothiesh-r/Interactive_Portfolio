import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CertificateItem } from '../../data/certificates';
import { getAdaptiveDpr, getDeviceTier } from '../../lib/webgl';

interface Carousel3DProps {
  certificates: CertificateItem[];
  activeIndex: number;
  onSelectIndex: (idx: number) => void;
  onOpenModal: (cert: CertificateItem) => void;
  autoRotate: boolean;
  isPaused: boolean;
  theme: 'dark' | 'light';
}

interface FrameProps {
  cert: CertificateItem;
  index: number;
  total: number;
  radius: number;
  isFocused: boolean;
  theme: 'dark' | 'light';
  onClick: () => void;
}

const CertificateFrame3D: React.FC<FrameProps> = ({
  cert,
  index,
  total,
  radius,
  isFocused,
  theme,
  onClick,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();
    loader.load(
      cert.imageFallback,
      (tex) => {
        if (!active) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        tex.needsUpdate = true;
        setTexture(tex);
      },
      undefined,
      () => {
        // Ignore load errors safely
      }
    );
    return () => {
      active = false;
      setTexture((prev) => {
        prev?.dispose();
        return null;
      });
    };
  }, [cert.imageFallback]);

  const angle = (index / Math.max(1, total)) * Math.PI * 2;
  const x = Math.sin(angle) * radius;
  const z = Math.cos(angle) * radius;

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const targetScale = isFocused ? 1.16 : 0.92;
    groupRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      Math.min(1, delta * 7)
    );
  });

  const frameColor = isFocused
    ? theme === 'dark'
      ? '#19CFA1'
      : '#087F70'
    : theme === 'dark'
      ? '#26364F'
      : '#CBD5E1';

  return (
    <group
      ref={groupRef}
      position={[x, 0, z]}
      rotation={[0, angle, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onPointerOver={() => {
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
      }}
    >
      {/* Metallic Outer Frame */}
      <mesh castShadow receiveShadow position={[0, 0, -0.05]}>
        <boxGeometry args={[2.56, 1.86, 0.08]} />
        <meshStandardMaterial
          color={frameColor}
          metalness={0.78}
          roughness={0.28}
          emissive={isFocused ? frameColor : '#000000'}
          emissiveIntensity={isFocused ? 0.18 : 0}
        />
      </mesh>

      {/* Glass Rim Layer */}
      <mesh position={[0, 0, 0.005]}>
        <planeGeometry args={[2.44, 1.74]} />
        <meshStandardMaterial color={theme === 'dark' ? '#0D1522' : '#F8FAFC'} roughness={0.5} />
      </mesh>

      {/* Certificate Image Plane */}
      <mesh position={[0, 0, 0.02]}>
        <planeGeometry args={[2.32, 1.64]} />
        {texture ? (
          <meshBasicMaterial key="cert-tex-loaded" map={texture} toneMapped={false} />
        ) : (
          <meshStandardMaterial key="cert-tex-loading" color={theme === 'dark' ? '#1A2639' : '#E2E8F0'} />
        )}
      </mesh>

      {/* Subtle Glass Reflection Rim */}
      <mesh position={[0, 0, 0.028]}>
        <planeGeometry args={[2.34, 1.66]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.04} depthWrite={false} />
      </mesh>
    </group>
  );
};

const CarouselRig: React.FC<
  Carousel3DProps & {
    dragOffsetRef: React.MutableRefObject<number>;
    isDraggingRef: React.MutableRefObject<boolean>;
    inView: boolean;
  }
> = ({
  certificates,
  activeIndex,
  onSelectIndex,
  onOpenModal,
  autoRotate,
  isPaused,
  theme,
  dragOffsetRef,
  isDraggingRef,
  inView,
}) => {
  const carouselRef = useRef<THREE.Group>(null);
  const autoAngleRef = useRef(0);
  const total = Math.max(1, certificates.length);
  const radius = total <= 3 ? 3.2 : total <= 6 ? 3.9 : 4.65;

  const targetBaseAngle = -(activeIndex / total) * Math.PI * 2;

  useEffect(() => {
    autoAngleRef.current = 0;
  }, [activeIndex, total]);

  useFrame((_, delta) => {
    if (!inView || !carouselRef.current) return;
    if (autoRotate && !isPaused && !isDraggingRef.current) {
      autoAngleRef.current -= delta * 0.14;
    }
    const desiredY = targetBaseAngle + dragOffsetRef.current + autoAngleRef.current;
    carouselRef.current.rotation.y = THREE.MathUtils.lerp(
      carouselRef.current.rotation.y,
      desiredY,
      Math.min(1, delta * 6.5)
    );
  });

  return (
    <>
      <ambientLight intensity={theme === 'dark' ? 0.95 : 1.25} />
      <directionalLight position={[5, 6, 7]} intensity={1.35} color="#ffffff" />
      <pointLight
        position={[0, 2.5, 4.5]}
        intensity={theme === 'dark' ? 2.2 : 1.2}
        color={theme === 'dark' ? '#19CFA1' : '#087F70'}
      />
      <pointLight
        position={[-4, -2, 3]}
        intensity={theme === 'dark' ? 1.4 : 0.8}
        color={theme === 'dark' ? '#5D8BFF' : '#345BD1'}
      />

      {/* Floor Exhibition Pedestal Ring */}
      <mesh position={[0, -1.42, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <ringGeometry args={[radius - 0.55, radius + 0.55, 72]} />
        <meshStandardMaterial
          color={theme === 'dark' ? '#141E2D' : '#CBD5E1'}
          metalness={0.5}
          roughness={0.4}
          transparent
          opacity={0.45}
        />
      </mesh>

      <group ref={carouselRef} position={[0, 0.05, 0]}>
        {certificates.map((cert, idx) => (
          <CertificateFrame3D
            key={cert.id}
            cert={cert}
            index={idx}
            total={total}
            radius={radius}
            isFocused={idx === activeIndex}
            theme={theme}
            onClick={() => {
              if (idx === activeIndex) {
                onOpenModal(cert);
              } else {
                dragOffsetRef.current = 0;
                onSelectIndex(idx);
              }
            }}
          />
        ))}
      </group>
    </>
  );
};

export const CertificateCarousel3D: React.FC<Carousel3DProps> = (props) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const dragOffsetRef = useRef(0);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startOffsetRef = useRef(0);
  const [draggingUi, setDraggingUi] = useState(false);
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

  const onPointerDown = (clientX: number) => {
    isDraggingRef.current = true;
    setDraggingUi(true);
    startXRef.current = clientX;
    startOffsetRef.current = dragOffsetRef.current;
  };

  const onPointerMove = (clientX: number) => {
    if (!isDraggingRef.current) return;
    const dx = clientX - startXRef.current;
    dragOffsetRef.current = startOffsetRef.current + dx * 0.0065;
  };

  const onPointerUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setDraggingUi(false);

    // Snap nearest certificate forward when dragged significantly
    const total = Math.max(1, props.certificates.length);
    const stepAngle = (Math.PI * 2) / total;
    const stepsMoved = Math.round(-dragOffsetRef.current / stepAngle);
    if (stepsMoved !== 0) {
      const nextIdx = (props.activeIndex + stepsMoved + total * 10) % total;
      dragOffsetRef.current = 0;
      props.onSelectIndex(nextIdx);
    } else {
      dragOffsetRef.current = 0;
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative h-[370px] sm:h-[430px] w-full rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/45 overflow-hidden select-none ${
        draggingUi ? 'cursor-grabbing' : 'cursor-grab'
      }`}
      onMouseDown={(e) => onPointerDown(e.clientX)}
      onMouseMove={(e) => onPointerMove(e.clientX)}
      onMouseUp={onPointerUp}
      onMouseLeave={onPointerUp}
      onTouchStart={(e) => onPointerDown(e.touches[0].clientX)}
      onTouchMove={(e) => onPointerMove(e.touches[0].clientX)}
      onTouchEnd={onPointerUp}
    >
      <Canvas
        dpr={dpr}
        camera={{ position: [0, 0.55, 8.2], fov: 42 }}
        frameloop={inView ? 'always' : 'demand'}
        gl={{ alpha: true, antialias: true }}
      >
        <CarouselRig
          {...props}
          dragOffsetRef={dragOffsetRef}
          isDraggingRef={isDraggingRef}
          inView={inView}
        />
      </Canvas>
    </div>
  );
};
