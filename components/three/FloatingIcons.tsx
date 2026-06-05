"use client";

import { useEffect, useMemo, useRef } from "react";
import { Billboard } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { brand } from "@/lib/colors";

/**
 * Floating electrolyte chips — drei <Billboard> sprites that always face the
 * camera, each showing an electrolyte glyph (Na, K, Mg, Cl) on a glassy aqua
 * disc. They orbit gently around the can and bob on a sine wave. All motion is
 * DETERMINISTIC, derived from the chip index — no Math.random / Date.now — so
 * server and client agree and the arrangement is stable across renders.
 */

const GLYPHS = ["Na", "K", "Mg", "Cl", "Na⁺", "K⁺", "Mg²⁺"] as const;

function makeGlyphTexture(glyph: string): THREE.CanvasTexture {
  const s = 256;
  const cv = document.createElement("canvas");
  cv.width = cv.height = s;
  const ctx = cv.getContext("2d")!;

  // Glassy aqua disc.
  ctx.beginPath();
  ctx.arc(s / 2, s / 2, s / 2 - 8, 0, Math.PI * 2);
  const fill = ctx.createRadialGradient(s * 0.4, s * 0.35, 10, s / 2, s / 2, s / 2);
  fill.addColorStop(0, "rgba(40,224,212,0.45)");
  fill.addColorStop(1, "rgba(10,22,38,0.55)");
  ctx.fillStyle = fill;
  ctx.fill();

  // Aqua ring.
  ctx.lineWidth = 6;
  ctx.strokeStyle = brand.aqua;
  ctx.stroke();

  // Glyph.
  ctx.fillStyle = "#eaf6ff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "700 96px 'Inter', 'Helvetica Neue', Arial, sans-serif";
  ctx.shadowColor = brand.aqua;
  ctx.shadowBlur = 16;
  ctx.fillText(glyph, s / 2, s / 2 + 6);

  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function Chip({
  index,
  count,
  orbitRadius,
}: {
  index: number;
  count: number;
  orbitRadius: number;
}) {
  const ref = useRef<THREE.Group>(null);
  const glyph = GLYPHS[index % GLYPHS.length];
  const tex = useMemo(() => makeGlyphTexture(glyph), [glyph]);

  const material = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        depthWrite: false,
        toneMapped: false,
      }),
    [tex],
  );

  useEffect(() => {
    return () => {
      tex.dispose();
      material.dispose();
    };
  }, [tex, material]);

  // Deterministic placement around the orbit, derived purely from the index.
  const angle = (index / count) * Math.PI * 2;
  const baseX = Math.cos(angle) * orbitRadius;
  const baseZ = Math.sin(angle) * orbitRadius;
  const baseY = ((index % 5) - 2) * 0.55; // staggered heights
  const bobPhase = index * 1.37; // deterministic phase offset
  const bobSpeed = 0.6 + (index % 3) * 0.18;
  const scale = 0.34 + ((index % 4) * 0.03);

  useFrame((state) => {
    const g = ref.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    g.position.y = baseY + Math.sin(t * bobSpeed + bobPhase) * 0.18;
  });

  return (
    <Billboard ref={ref} position={[baseX, baseY, baseZ]}>
      <mesh material={material} scale={scale}>
        <planeGeometry args={[1, 1]} />
      </mesh>
    </Billboard>
  );
}

export function FloatingIcons({
  count = 6,
  orbitRadius = 2.1,
}: {
  count?: number;
  orbitRadius?: number;
}) {
  const indices = useMemo(() => Array.from({ length: count }, (_, i) => i), [count]);
  return (
    <group>
      {indices.map((i) => (
        <Chip key={i} index={i} count={count} orbitRadius={orbitRadius} />
      ))}
    </group>
  );
}
