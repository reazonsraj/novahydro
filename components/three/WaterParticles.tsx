"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * GPU point cloud forming a soft aqua "spritz" around the can — fine droplets
 * scattered in a tall cylindrical column that drift slowly upward and wrap back
 * to the bottom, like rising condensation/effervescence. Additive blending +
 * round soft sprite keeps it ethereal rather than dotty.
 *
 * The Float32Array is built in a useMemo with Math.random — that runs at render
 * time in the browser, which is fine (no module-scope randomness / SSR drift).
 */
export function WaterParticles({
  count = 600,
  radius = 2.2,
  height = 5,
  color = "#28e0d4",
  speed = 0.35,
}: {
  count?: number;
  radius?: number;
  height?: number;
  color?: string;
  speed?: number;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  // Positions + per-particle drift speed, scattered in a cylindrical shell.
  // Built once via a lazy useState initializer: random scatter must be computed
  // a single time (not re-derived on every render), and a lazy initializer is
  // the React-pure way to do that — it runs in the browser, outside the render
  // idempotency contract, so it satisfies the react-hooks/purity rule.
  const [{ positions, speeds }] = useState(() => {
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      // Bias toward the outer shell so the centre (where the can sits) stays clear.
      const r = radius * (0.45 + Math.random() * 0.55);
      positions[i * 3 + 0] = Math.cos(angle) * r;
      positions[i * 3 + 1] = (Math.random() - 0.5) * height;
      positions[i * 3 + 2] = Math.sin(angle) * r;
      speeds[i] = 0.3 + Math.random() * 0.7;
    }
    return { positions, speeds };
  });

  // Soft circular sprite drawn once, so points read as round droplets not squares.
  const sprite = useMemo(() => {
    const size = 64;
    const cv = document.createElement("canvas");
    cv.width = cv.height = size;
    const ctx = cv.getContext("2d")!;
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.35, "rgba(255,255,255,0.7)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  const material = useMemo(
    () =>
      new THREE.PointsMaterial({
        size: 0.06,
        map: sprite,
        color,
        transparent: true,
        opacity: 0.75,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true,
      }),
    [sprite, color],
  );

  useEffect(() => {
    return () => {
      sprite.dispose();
      material.dispose();
    };
  }, [sprite, material]);

  useFrame((_, dt) => {
    const pts = pointsRef.current;
    if (!pts) return;
    const d = Math.min(dt, 0.05);
    const attr = pts.geometry.getAttribute("position") as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    const top = height / 2;
    for (let i = 0; i < count; i++) {
      const yi = i * 3 + 1;
      arr[yi] += d * speed * speeds[i];
      if (arr[yi] > top) arr[yi] = -top;
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} material={material} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
    </points>
  );
}
