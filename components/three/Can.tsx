"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { makeLabelTexture } from "./makeLabelTexture";
import { type FlavourKey } from "@/lib/colors";

type Tilt = { x: number; y: number };

/**
 * Procedural slim-aluminium can. A grouped mesh: a tall body carrying the
 * wrap-around label, brushed-metal shoulders/neck/base, a recessed lid with a
 * pull-tab, and a faint top-edge highlight ring. Auto-rotates on Y and lerps
 * toward a pointer-driven tilt each frame for a lively, premium feel.
 */
export function Can({
  flavour,
  name,
  rotationSpeed = 0.4,
  tilt,
}: {
  flavour: FlavourKey;
  name: string;
  rotationSpeed?: number;
  tilt?: Tilt;
}) {
  const group = useRef<THREE.Group>(null);

  const label = useMemo(() => makeLabelTexture(flavour, name), [flavour, name]);

  // Brushed/polished aluminium for the structural parts.
  const metal = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#dfe6ef",
        metalness: 1,
        roughness: 0.22,
        envMapIntensity: 1.1,
      }),
    [],
  );

  // Darker satin metal for the lid/base recesses so they read as separate parts.
  const darkMetal = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#9fb0c2",
        metalness: 1,
        roughness: 0.38,
        envMapIntensity: 0.9,
      }),
    [],
  );

  // Printed label band: slightly metallic so highlights catch the artwork.
  const labelMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: label,
        metalness: 0.55,
        roughness: 0.34,
        envMapIntensity: 0.7,
      }),
    [label],
  );

  // Dispose GPU resources when flavour/name changes or the can unmounts.
  useEffect(() => {
    return () => {
      label.dispose();
      labelMat.dispose();
    };
  }, [label, labelMat]);

  useEffect(() => {
    return () => {
      metal.dispose();
      darkMetal.dispose();
    };
  }, [metal, darkMetal]);

  // The wordmark sits at texture u=0.5, which on a default cylinder faces -Z
  // (away from the +Z camera). Start the can turned 180° so the NOVAHYDRO band
  // faces the viewer at load, then auto-rotate from there.
  useEffect(() => {
    if (group.current) group.current.rotation.y = Math.PI;
  }, []);

  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    // Clamp dt so a tab-out / slow frame doesn't fling the can.
    const d = Math.min(dt, 0.05);
    g.rotation.y += d * rotationSpeed;
    if (tilt) {
      g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, tilt.y * 0.22, 0.08);
      g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, -tilt.x * 0.22, 0.08);
    }
  });

  return (
    <group ref={group} dispose={null}>
      {/* Solid inner body so the open-ended label shell never looks see-through. */}
      <mesh material={metal} castShadow receiveShadow>
        <cylinderGeometry args={[0.84, 0.84, 2.62, 96]} />
      </mesh>

      {/* Open-ended label shell wrapping the curved surface. */}
      <mesh material={labelMat} castShadow position={[0, -0.02, 0]}>
        <cylinderGeometry args={[0.845, 0.845, 2.5, 96, 1, true]} />
      </mesh>

      {/* Upper shoulder taper into the neck. */}
      <mesh material={metal} position={[0, 1.42, 0]} castShadow>
        <cylinderGeometry args={[0.6, 0.845, 0.24, 96]} />
      </mesh>

      {/* Neck ring just below the lid. */}
      <mesh material={metal} position={[0, 1.58, 0]} castShadow>
        <cylinderGeometry args={[0.6, 0.6, 0.1, 96]} />
      </mesh>

      {/* Recessed lid. */}
      <mesh material={darkMetal} position={[0, 1.66, 0]}>
        <cylinderGeometry args={[0.56, 0.6, 0.08, 96]} />
      </mesh>

      {/* Lid top surface. */}
      <mesh material={metal} position={[0, 1.705, 0]}>
        <cylinderGeometry args={[0.56, 0.56, 0.02, 96]} />
      </mesh>

      {/* Pull-tab: a thin ring offset toward the rim. */}
      <mesh material={darkMetal} position={[0.18, 1.72, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.16, 0.022, 16, 48]} />
      </mesh>
      {/* Tab rivet at centre. */}
      <mesh material={metal} position={[0, 1.722, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.02, 24]} />
      </mesh>

      {/* Bright top rim highlight (catches the rim light). */}
      <mesh material={metal} position={[0, 1.61, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.6, 0.018, 16, 96]} />
      </mesh>

      {/* Lower shoulder taper into the base. */}
      <mesh material={metal} position={[0, -1.42, 0]} castShadow>
        <cylinderGeometry args={[0.845, 0.7, 0.22, 96]} />
      </mesh>

      {/* Concave base disc. */}
      <mesh material={darkMetal} position={[0, -1.55, 0]}>
        <cylinderGeometry args={[0.7, 0.66, 0.08, 96]} />
      </mesh>
    </group>
  );
}
