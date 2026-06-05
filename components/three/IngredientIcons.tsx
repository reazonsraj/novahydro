"use client";

import { CanScene } from "./CanScene";
import { FloatingIcons } from "./FloatingIcons";

/**
 * Gated WebGL visual for the Ingredients section: a quiet <CanScene> (Bloom off
 * — the section's CSS glow handles atmosphere) holding the orbiting, bobbing
 * electrolyte chips. No can here, just the minerals drifting in space.
 *
 * Client-only: dynamically imported (ssr:false) by <Ingredients/> on the
 * capability-gated path, so the SSR HTML contains zero <canvas> elements.
 */
export default function IngredientIcons() {
  return (
    <CanScene
      className="!absolute inset-0"
      bloom={false}
      cameraPosition={[0, 0, 6.5]}
      fov={38}
    >
      <FloatingIcons count={6} orbitRadius={2.2} />
    </CanScene>
  );
}
