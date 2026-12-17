export const particleVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec2 uPointer;
  attribute float aSize;
  attribute float aPhase;
  attribute float aLayer;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;

    vec3 pos = position;
    float driftSpeed = 0.14 + aLayer * 0.12;
    pos.y += sin(uTime * driftSpeed + aPhase) * (0.28 + aLayer * 0.18);
    pos.x += cos(uTime * (driftSpeed * 0.8) + aPhase * 1.3) * (0.22 + aLayer * 0.12);

    // Depth-dependent pointer parallax
    pos.x += uPointer.x * (0.35 + aLayer * 0.55);
    pos.y += uPointer.y * (0.25 + aLayer * 0.4);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float dist = max(1.5, -mvPosition.z);
    gl_PointSize = clamp(aSize * uPixelRatio * (18.0 / dist), 1.5, 22.0);

    float twinkle = 0.68 + 0.32 * sin(uTime * 1.4 + aPhase * 2.5);
    vAlpha = twinkle * clamp(1.15 - dist / 28.0, 0.2, 0.92);
  }
`;

export const particleFragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    float core = smoothstep(0.5, 0.05, d);
    float glow = pow(1.0 - d * 2.0, 2.2);
    float alpha = (core * 0.55 + glow * 0.45) * vAlpha;

    gl_FragColor = vec4(vColor, alpha);
  }
`;

export const haloVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const haloFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;
  varying vec2 vUv;

  void main() {
    vec2 centered = vUv - 0.5;
    float r = length(centered) * 2.0;
    float ring = smoothstep(1.0, 0.25, r);
    float wave = 0.5 + 0.5 * sin(uTime * 0.9 + centered.x * 4.0 - centered.y * 3.0);
    vec3 col = mix(uColorA, uColorB, wave);
    gl_FragColor = vec4(col, ring * uOpacity);
  }
`;
