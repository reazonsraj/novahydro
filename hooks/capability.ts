export interface CapabilityInput { reducedMotion: boolean; webgl: boolean; width: number; cores: number; }

/**
 * Decide whether to mount WebGL (vs. the static CSS fallback).
 *
 * The page mounts up to 6 simultaneous WebGL contexts (hero + 4 flavour cans +
 * ingredient icons). That is fine on desktop but crashes phones with
 * CONTEXT_LOST_WEBGL, so anything below the large-tablet/desktop breakpoint
 * (1024px) takes the lightweight CSS fallback regardless of reported core count
 * — modern phones report 8 cores, so a cores-only check is not enough.
 * Very-low-core machines are also excluded even on wide viewports.
 */
export function shouldRender3D(c: CapabilityInput): boolean {
  if (c.reducedMotion) return false;
  if (!c.webgl) return false;
  if (c.cores < 4) return false;
  if (c.width < 1024) return false;
  return true;
}
