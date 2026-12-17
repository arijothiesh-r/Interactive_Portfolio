import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useTheme } from '../../hooks/useTheme';
import { getAdaptiveDpr, getDeviceTier, isWebGLAvailable } from '../../lib/webgl';
import { particleFragmentShader, particleVertexShader } from '../../shaders/atmosphereShaders';

interface ParticleSceneProps {
  theme: 'dark' | 'light';
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  particleCount: number;
  nodeCount: number;
  animate: boolean;
}

const ParticleField: React.FC<ParticleSceneProps> = ({
  theme,
  pointerRef,
  particleCount,
  nodeCount,
  animate,
}) => {
  const { gl, camera } = useThree();
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const nodesRef = useRef<THREE.InstancedMesh>(null);
  const smoothPointer = useRef(new THREE.Vector2(0, 0));

  const { geometry, material } = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    const phases = new Float32Array(particleCount);
    const layers = new Float32Array(particleCount);
    const colors = new Float32Array(particleCount * 3);

    const paletteDark = [
      new THREE.Color('#19CFA1'),
      new THREE.Color('#5D8BFF'),
      new THREE.Color('#D7B77D'),
      new THREE.Color('#7EE8CE'),
    ];
    const paletteLight = [
      new THREE.Color('#087F70'),
      new THREE.Color('#345BD1'),
      new THREE.Color('#977445'),
      new THREE.Color('#2B9A8B'),
    ];
    const palette = theme === 'dark' ? paletteDark : paletteLight;

    for (let i = 0; i < particleCount; i++) {
      const layer = (i % 3) / 2; // 0, 0.5, 1
      const z = -14 + layer * 13 + (Math.random() - 0.5) * 3;
      const spreadX = 16 + (1 - layer) * 12;
      const spreadY = 12 + (1 - layer) * 8;
      positions[i * 3] = (Math.random() - 0.5) * spreadX;
      positions[i * 3 + 1] = (Math.random() - 0.5) * spreadY;
      positions[i * 3 + 2] = z;

      sizes[i] = 1.6 + Math.random() * 2.8 + (layer === 1 ? 0.9 : 0);
      phases[i] = Math.random() * Math.PI * 2;
      layers[i] = layer;

      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geo.setAttribute('aLayer', new THREE.BufferAttribute(layers, 1));
    geo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
        uPointer: { value: new THREE.Vector2(0, 0) },
      },
      vertexShader: particleVertexShader,
      fragmentShader: particleFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: theme === 'dark' ? THREE.AdditiveBlending : THREE.NormalBlending,
    });

    return { geometry: geo, material: mat };
  }, [particleCount, theme]);

  // Connected neural nodes network
  const neuralData = useMemo(() => {
    const baseNodes: THREE.Vector3[] = [];
    const velocities: THREE.Vector3[] = [];
    for (let i = 0; i < nodeCount; i++) {
      baseNodes.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 18,
          (Math.random() - 0.5) * 11,
          -6 + (Math.random() - 0.5) * 6
        )
      );
      velocities.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 0.22,
          (Math.random() - 0.5) * 0.18,
          (Math.random() - 0.5) * 0.08
        )
      );
    }

    const pairs: [number, number][] = [];
    const maxDist = 4.6;
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        if (baseNodes[i].distanceTo(baseNodes[j]) < maxDist) {
          pairs.push([i, j]);
        }
      }
    }

    const lineGeo = new THREE.BufferGeometry();
    const linePos = new Float32Array(pairs.length * 6);
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePos, 3));

    const lineMat = new THREE.LineBasicMaterial({
      color: theme === 'dark' ? '#3675D8' : '#087F70',
      transparent: true,
      opacity: theme === 'dark' ? 0.17 : 0.12,
      depthWrite: false,
    });

    const nodeGeo = new THREE.SphereGeometry(0.055, 10, 10);
    const nodeMat = new THREE.MeshBasicMaterial({
      color: theme === 'dark' ? '#19CFA1' : '#345BD1',
      transparent: true,
      opacity: theme === 'dark' ? 0.65 : 0.45,
    });

    return { baseNodes, velocities, pairs, lineGeo, lineMat, nodeGeo, nodeMat };
  }, [nodeCount, theme]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
      neuralData.lineGeo.dispose();
      neuralData.lineMat.dispose();
      neuralData.nodeGeo.dispose();
      neuralData.nodeMat.dispose();
    };
  }, [geometry, material, neuralData]);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state, delta) => {
    if (!animate) return;
    const t = state.clock.elapsedTime;
    material.uniforms.uTime.value = t;
    material.uniforms.uPixelRatio.value = gl.getPixelRatio();

    smoothPointer.current.lerp(
      new THREE.Vector2(pointerRef.current.x, pointerRef.current.y),
      Math.min(1, delta * 3.5)
    );
    material.uniforms.uPointer.value.copy(smoothPointer.current);

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, smoothPointer.current.x * 0.65, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, smoothPointer.current.y * 0.4, 0.04);
    camera.lookAt(0, 0, -2);

    if (nodesRef.current && linesRef.current) {
      const posAttr = neuralData.lineGeo.getAttribute('position') as THREE.BufferAttribute;
      const currentPositions: THREE.Vector3[] = [];

      for (let i = 0; i < neuralData.baseNodes.length; i++) {
        const b = neuralData.baseNodes[i];
        const v = neuralData.velocities[i];
        const p = new THREE.Vector3(
          b.x + Math.sin(t * 0.35 + i) * 0.45 + v.x * Math.sin(t * 0.2),
          b.y + Math.cos(t * 0.3 + i * 1.1) * 0.35 + v.y * Math.cos(t * 0.2),
          b.z
        );
        currentPositions.push(p);
        dummy.position.copy(p);
        const s = 0.8 + Math.sin(t * 1.5 + i) * 0.25;
        dummy.scale.setScalar(s);
        dummy.updateMatrix();
        nodesRef.current.setMatrixAt(i, dummy.matrix);
      }
      nodesRef.current.instanceMatrix.needsUpdate = true;

      for (let k = 0; k < neuralData.pairs.length; k++) {
        const [aIdx, bIdx] = neuralData.pairs[k];
        const a = currentPositions[aIdx];
        const b = currentPositions[bIdx];
        posAttr.setXYZ(k * 2, a.x, a.y, a.z);
        posAttr.setXYZ(k * 2 + 1, b.x, b.y, b.z);
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <>
      <ambientLight intensity={theme === 'dark' ? 0.5 : 0.9} />
      <pointLight
        position={[4, 3, 4]}
        intensity={theme === 'dark' ? 1.4 : 0.8}
        color={theme === 'dark' ? '#19CFA1' : '#345BD1'}
      />
      <pointLight
        position={[-5, -3, 2]}
        intensity={theme === 'dark' ? 1.1 : 0.6}
        color={theme === 'dark' ? '#D7B77D' : '#087F70'}
      />

      <points ref={pointsRef} geometry={geometry} material={material} />
      <lineSegments ref={linesRef} geometry={neuralData.lineGeo} material={neuralData.lineMat} />
      <instancedMesh
        ref={nodesRef}
        args={[neuralData.nodeGeo, neuralData.nodeMat, nodeCount]}
      />
    </>
  );
};

export const GlobalBackground3D: React.FC = () => {
  const { theme, ambient3DEnabled, reducedMotion } = useTheme();
  const [webglOk] = useState(() => isWebGLAvailable());
  const [isVisible, setIsVisible] = useState(true);
  const pointerRef = useRef({ x: 0, y: 0 });
  const tier = useMemo(() => getDeviceTier(), []);
  const dpr = useMemo(() => getAdaptiveDpr(tier), [tier]);

  const particleCount = tier === 'desktop' ? 280 : tier === 'tablet' ? 150 : 85;
  const nodeCount = tier === 'desktop' ? 32 : tier === 'tablet' ? 20 : 12;

  useEffect(() => {
    const onVisibility = () => setIsVisible(!document.hidden);
    const onPointerMove = (e: PointerEvent) => {
      if (tier === 'mobile') return;
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [tier]);

  const shouldRender3D = webglOk && ambient3DEnabled && !reducedMotion;

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Soft atmospheric depth gradients */}
      <div
        className="absolute -top-40 -left-32 w-[34rem] h-[34rem] rounded-full blur-[120px] transition-colors duration-700"
        style={{
          background:
            theme === 'dark'
              ? 'radial-gradient(circle, rgba(25, 207, 161, 0.14), transparent 70%)'
              : 'radial-gradient(circle, rgba(8, 127, 112, 0.11), transparent 70%)',
        }}
      />
      <div
        className="absolute top-1/3 -right-32 w-[36rem] h-[36rem] rounded-full blur-[130px] transition-colors duration-700"
        style={{
          background:
            theme === 'dark'
              ? 'radial-gradient(circle, rgba(93, 139, 255, 0.14), transparent 70%)'
              : 'radial-gradient(circle, rgba(52, 91, 209, 0.10), transparent 70%)',
        }}
      />
      <div
        className="absolute bottom-0 left-1/3 w-[28rem] h-[28rem] rounded-full blur-[130px] transition-colors duration-700"
        style={{
          background:
            theme === 'dark'
              ? 'radial-gradient(circle, rgba(215, 183, 125, 0.08), transparent 70%)'
              : 'radial-gradient(circle, rgba(151, 116, 69, 0.08), transparent 70%)',
        }}
      />

      <div className="absolute inset-0 bg-architect-grid opacity-55" />

      {shouldRender3D && (
        <Canvas
          dpr={dpr}
          camera={{ position: [0, 0, 8], fov: 50 }}
          frameloop={isVisible ? 'always' : 'demand'}
          gl={{ alpha: true, antialias: tier === 'desktop', powerPreference: 'high-performance' }}
          style={{ width: '100%', height: '100%' }}
        >
          <ParticleField
            theme={theme}
            pointerRef={pointerRef}
            particleCount={particleCount}
            nodeCount={nodeCount}
            animate={isVisible}
          />
        </Canvas>
      )}
    </div>
  );
};
