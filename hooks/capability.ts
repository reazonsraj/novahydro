export interface CapabilityInput { reducedMotion: boolean; webgl: boolean; width: number; cores: number; }

export function shouldRender3D(c: CapabilityInput): boolean {
  if (c.reducedMotion) return false;
  if (!c.webgl) return false;
  if (c.width < 640 && c.cores < 4) return false;
  return true;
}
