"use client";

import { Can } from "./Can";
import { CanScene } from "./CanScene";
import { WaterParticles } from "./WaterParticles";
import { FloatingIcons } from "./FloatingIcons";
import { useMouseTilt } from "@/hooks/useMouseTilt";
import { brand } from "@/lib/colors";

/**
 * The hero's 3D arrangement: the flagship Blue Glacier can auto-rotating inside
 * a self-contained <CanScene> (lighting + bloom + adaptive dpr), wrapped in a
 * soft emissive aqua "energy ring" (a thin torus tilted toward the viewer),
 * with drifting water particles and orbiting electrolyte chips. The whole scene
 * leans toward the pointer via useMouseTilt for a lively, premium feel.
 *
 * Client-only: this file is dynamically imported (ssr:false) by <Hero/> and
 * mounted only when the device capability gate allows WebGL.
 */
export default function HeroCan() {
  const tilt = useMouseTilt();

  return (
    <CanScene
      className="!absolute inset-0"
      cameraPosition={[0, 0, 5.6]}
      fov={36}
      bloomIntensity={0.95}
    >
      {/* Soft emissive aqua energy ring behind/around the can. Tilted so it
          reads as an orbit; emissive so Bloom gives it a glowing halo. */}
      <mesh position={[0, -0.05, -0.5]} rotation={[Math.PI * 0.46, 0, 0]}>
        <torusGeometry args={[2.35, 0.045, 24, 180]} />
        <meshStandardMaterial
          color={brand.aqua}
          emissive={brand.aqua}
          emissiveIntensity={3}
          metalness={0.2}
          roughness={0.35}
          toneMapped={false}
        />
      </mesh>

      {/* Faint second halo ring further back for added depth/drama. */}
      <mesh position={[0, -0.05, -1.1]} rotation={[Math.PI * 0.46, 0, 0]}>
        <torusGeometry args={[2.95, 0.02, 16, 160]} />
        <meshStandardMaterial
          color={brand.blue}
          emissive={brand.blue}
          emissiveIntensity={1.8}
          toneMapped={false}
        />
      </mesh>

      <WaterParticles />
      <FloatingIcons />

      {/* Scale the can up so it commands the hero. */}
      <group scale={1.08}>
        <Can flavour="glacier" name="Blue Glacier" rotationSpeed={0.5} tilt={tilt} />
      </group>
    </CanScene>
  );
}
