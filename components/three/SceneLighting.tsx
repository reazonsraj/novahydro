"use client";

import { Environment, Lightformer } from "@react-three/drei";

/**
 * Scene lighting for the product render.
 *
 * Environment choice: we deliberately AVOID `<Environment preset="city" />`,
 * which fetches a multi-megabyte HDR from a remote CDN at runtime (slow, and
 * fails offline). Instead the environment is self-contained — built from inline
 * `<Lightformer>` panels rendered once (`frames={1}`) into an off-screen cube
 * map. This gives the aluminium crisp, controllable specular reflections (a
 * bright key strip, soft fill, and aqua/blue rim glints) with zero network I/O.
 *
 * Explicit scene lights (ambient + key directional + two coloured rim points)
 * layer on top for diffuse shaping and the brand glow.
 */
export function SceneLighting() {
  return (
    <>
      {/* Diffuse base + cool key + brand rim lights. */}
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 5]} intensity={1.15} color="#eaf6ff" />
      <pointLight position={[-4, -2, 3]} intensity={38} color="#28e0d4" distance={14} decay={2} />
      <pointLight position={[4, 1, -3]} intensity={28} color="#1e6fff" distance={14} decay={2} />

      {/* Self-contained reflection environment — no external HDR fetch. */}
      <Environment frames={1} resolution={256}>
        {/* Long vertical key strip → the main streak down the metal. */}
        <Lightformer
          form="rect"
          intensity={3.2}
          color="#ffffff"
          position={[3, 1, 4]}
          rotation={[0, -Math.PI / 4, 0]}
          scale={[2, 6, 1]}
        />
        {/* Soft cool fill on the opposite side. */}
        <Lightformer
          form="rect"
          intensity={1.4}
          color="#cfe6ff"
          position={[-4, 0, 2]}
          rotation={[0, Math.PI / 3, 0]}
          scale={[3, 5, 1]}
        />
        {/* Aqua rim glint. */}
        <Lightformer
          form="circle"
          intensity={2.4}
          color="#28e0d4"
          position={[-3, -2, 3]}
          scale={2.5}
        />
        {/* Blue rim glint. */}
        <Lightformer
          form="circle"
          intensity={1.8}
          color="#1e6fff"
          position={[4, 2, -3]}
          scale={2.2}
        />
        {/* Overhead bounce for the lid/top rim. */}
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#ffffff"
          position={[0, 5, 1]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[4, 4, 1]}
        />
      </Environment>
    </>
  );
}
