"use client";

import { Can } from "./Can";
import { CanScene } from "./CanScene";
import { type FlavourKey } from "@/lib/colors";

/**
 * Small product can for a flavour card. A minimal <CanScene> (Bloom OFF — the
 * card's CSS glow does the atmospheric work, and four blooming canvases would
 * be needlessly heavy) holding a single auto-rotating <Can>.
 *
 * `hovered` lifts the energy: the can spins faster and leans into a fixed,
 * slightly-toward-viewer tilt so it reads as "alive" on hover, then settles
 * back to a slow idle spin (the Can lerps the tilt, so the change is smooth).
 *
 * Client-only: dynamically imported (ssr:false) by <Flavours/> and mounted
 * only on the capability-gated path.
 */
export default function FlavourCan({
  flavour,
  name,
  hovered = false,
}: {
  flavour: FlavourKey;
  name: string;
  hovered?: boolean;
}) {
  return (
    <CanScene
      className="!absolute inset-0"
      bloom={false}
      cameraPosition={[0, 0, 6.6]}
      fov={32}
    >
      <Can
        flavour={flavour}
        name={name}
        rotationSpeed={hovered ? 0.95 : 0.22}
        tilt={hovered ? { x: 0.45, y: -0.35 } : { x: 0, y: 0 }}
      />
    </CanScene>
  );
}
