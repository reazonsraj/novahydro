"use client";

import { Suspense, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { AdaptiveDpr } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { SceneLighting } from "./SceneLighting";

/**
 * <Canvas> wrapper for any can arrangement. Provides:
 *  - self-contained SceneLighting (no external HDR fetch — see SceneLighting.tsx)
 *  - AdaptiveDpr so the renderer dials back pixel ratio under load (perf)
 *  - a tasteful Bloom pass — only bright highlights bloom (high luminance
 *    threshold), giving the metal/label a lit glow without blowing out
 *  - Suspense so async drei work (Environment) doesn't crash the tree
 *
 * `bloom` can be tuned down (or off) by callers that want a quieter render
 * (e.g. the small flavour cards).
 */
export function CanScene({
  children,
  bloom = true,
  bloomIntensity = 0.75,
  className,
  cameraPosition = [0, 0, 6],
  fov = 35,
}: {
  children: ReactNode;
  bloom?: boolean;
  bloomIntensity?: number;
  className?: string;
  cameraPosition?: [number, number, number];
  fov?: number;
}) {
  return (
    <Canvas
      className={className}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: cameraPosition, fov }}
    >
      <Suspense fallback={null}>
        <SceneLighting />
        {children}
        {bloom && (
          <EffectComposer multisampling={4}>
            <Bloom
              intensity={bloomIntensity}
              luminanceThreshold={0.55}
              luminanceSmoothing={0.25}
              mipmapBlur
            />
          </EffectComposer>
        )}
      </Suspense>
      <AdaptiveDpr pixelated={false} />
    </Canvas>
  );
}
