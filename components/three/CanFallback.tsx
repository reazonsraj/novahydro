"use client";

import { flavourColors, type FlavourKey } from "@/lib/colors";
import { useMouseTilt } from "@/hooks/useMouseTilt";

/**
 * CSS-only product can shown on gated devices (reduced-motion, no WebGL, weak
 * hardware). No <canvas>, no Three.js — a layered gradient cylinder with an
 * aqua glow halo and a pointer-driven 3D tilt so it still feels alive and
 * on-brand. Mirrors the proportions/label of the real 3D can.
 */
export function CanFallback({
  flavour,
  name,
}: {
  flavour: FlavourKey;
  name: string;
}) {
  const tilt = useMouseTilt();
  const c = flavourColors[flavour];

  return (
    <div
      className="relative flex items-center justify-center"
      style={{ perspective: "900px" }}
    >
      {/* Aqua glow halo behind the can. */}
      <div
        aria-hidden
        className="absolute h-[280px] w-[280px] rounded-full blur-3xl"
        style={{ background: `radial-gradient(circle, ${c.glow}66 0%, transparent 70%)` }}
      />

      {/* Can body, tilting toward the pointer. */}
      <div
        className="relative"
        style={{
          width: 168,
          height: 360,
          transformStyle: "preserve-3d",
          transform: `rotateX(${tilt.y * 8}deg) rotateY(${tilt.x * -12}deg)`,
          transition: "transform 120ms ease-out",
        }}
      >
        {/* Metallic shell with curved highlight. */}
        <div
          className="absolute inset-0 overflow-hidden rounded-[26px]"
          style={{
            background: `linear-gradient(180deg, #0b1830 0%, ${c.base} 50%, #091224 100%)`,
            boxShadow:
              "inset 14px 0 26px rgba(0,0,0,0.45), inset -14px 0 26px rgba(0,0,0,0.45), inset 0 0 0 1px rgba(255,255,255,0.10), 0 30px 60px -20px rgba(0,0,0,0.7)",
          }}
        >
          {/* Vertical specular streak. */}
          <div
            aria-hidden
            className="absolute inset-y-0 left-[22%] w-[14%]"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)",
            }}
          />
          {/* Glow sweep from the base. */}
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-1/2"
            style={{
              background: `radial-gradient(120% 80% at 50% 120%, ${c.glow}88, transparent 65%)`,
            }}
          />

          {/* Label text. */}
          <div className="absolute inset-0 flex flex-col items-center justify-center px-3 text-center">
            <span className="text-[10px] font-medium tracking-[0.35em] text-[#dfeaff]/70">
              ELECTROLYTE
            </span>
            <span
              className="mt-1 text-[19px] font-extrabold tracking-tight text-white"
              style={{ textShadow: `0 0 14px ${c.glow}` }}
            >
              NOVAHYDRO
            </span>
            <span
              className="mt-1 text-[11px] font-semibold tracking-[0.3em]"
              style={{ color: c.accent }}
            >
              {name.toUpperCase()}
            </span>
          </div>
        </div>

        {/* Top lid rim. */}
        <div
          aria-hidden
          className="absolute -top-2 left-1/2 h-4 w-[78%] -translate-x-1/2 rounded-[50%]"
          style={{
            background: "linear-gradient(180deg, #eef3fa, #9fb0c2)",
            boxShadow: "0 2px 6px rgba(0,0,0,0.4)",
          }}
        />
        {/* Bottom base rim. */}
        <div
          aria-hidden
          className="absolute -bottom-1 left-1/2 h-3 w-[80%] -translate-x-1/2 rounded-[50%]"
          style={{ background: "linear-gradient(180deg, #6f8095, #0a1424)" }}
        />
      </div>
    </div>
  );
}
