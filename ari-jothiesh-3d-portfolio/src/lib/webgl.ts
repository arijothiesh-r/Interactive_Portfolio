export function isWebGLAvailable(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl') || canvas.getContext('webgl2'))
    );
  } catch {
    return false;
  }
}

export type DeviceTier = 'desktop' | 'tablet' | 'mobile';

export function getDeviceTier(): DeviceTier {
  if (typeof window === 'undefined') return 'desktop';
  const w = window.innerWidth;
  if (w < 680) return 'mobile';
  if (w < 1024) return 'tablet';
  return 'desktop';
}

export function getAdaptiveDpr(tier: DeviceTier): [number, number] {
  if (tier === 'mobile') return [1, 1.35];
  if (tier === 'tablet') return [1, 1.6];
  return [1, 2];
}
