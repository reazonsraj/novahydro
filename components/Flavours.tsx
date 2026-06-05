"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { CanFallback } from "@/components/three/CanFallback";
import { useDeviceCapability } from "@/hooks/useDeviceCapability";
import { useCart } from "@/context/CartContext";
import { flavours } from "@/lib/data";
import { flavourColors, type FlavourKey } from "@/lib/colors";

/**
 * Lazy WebGL can, split out so the Three.js bundle is fetched only on capable
 * devices (the gate decides per render). ssr:false — never server-rendered, so
 * the SSR HTML contains zero <canvas> elements.
 */
const FlavourCan = dynamic(() => import("@/components/three/FlavourCan"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="h-28 w-28 animate-pulse rounded-full bg-aqua/10 blur-2xl" />
    </div>
  ),
});

type FlavourCardData = (typeof flavours)[number];

/**
 * Single flavour card. Owns its own `hovered` state (kept per-card so the hook
 * never runs in a loop) which drives: the lift, the can's spin-up, the
 * brightening flavour-tinted glow, and the Add-to-Cart button glow.
 *
 * `can3d` is computed once by the section and passed down so the gate isn't
 * re-evaluated per card.
 */
function FlavourCard({
  flavour,
  can3d,
  delay,
}: {
  flavour: FlavourCardData;
  can3d: boolean;
  delay: number;
}) {
  const [hovered, setHovered] = useState(false);
  const { add, setOpen } = useCart();
  const c = flavourColors[flavour.key as FlavourKey];

  return (
    <Reveal delay={delay} depth>
      <motion.div
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        whileHover={{ y: -10 }}
        transition={{ type: "spring", stiffness: 320, damping: 26 }}
        className="h-full"
      >
        <GlassCard className="group relative flex h-full flex-col overflow-hidden p-6">
          {/* Flavour-tinted background glow — brightens on hover. */}
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-12 -z-0 rounded-full blur-3xl transition-opacity duration-500"
            style={{
              background: `radial-gradient(circle at 50% 30%, ${c.glow}, transparent 60%)`,
              opacity: hovered ? 0.5 : 0.16,
            }}
          />
          {/* Hairline top accent in the flavour colour. */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-px transition-opacity duration-500"
            style={{
              background: `linear-gradient(90deg, transparent, ${c.glow}, transparent)`,
              opacity: hovered ? 1 : 0.4,
            }}
          />

          {/* Product visual — gated 3D or CSS fallback. */}
          <div className="relative z-10 mb-5 flex h-56 items-center justify-center">
            {can3d ? (
              <FlavourCan
                flavour={flavour.key as FlavourKey}
                name={flavour.name}
                hovered={hovered}
              />
            ) : (
              <div className="scale-[0.6]">
                <CanFallback flavour={flavour.key as FlavourKey} name={flavour.name} />
              </div>
            )}
          </div>

          {/* Copy. */}
          <div className="relative z-10 flex flex-1 flex-col">
            <h3
              className="text-xl font-bold tracking-tight text-white"
              style={{ textShadow: hovered ? `0 0 18px ${c.glow}80` : "none" }}
            >
              {flavour.name}
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-silver">
              {flavour.tagline}
            </p>

            <div className="mt-5 flex items-center justify-between gap-3">
              <span className="text-lg font-semibold text-white">
                ${flavour.price.toFixed(2)}
              </span>
              <button
                type="button"
                onClick={() => {
                  add(flavour.key as FlavourKey, flavour.name, flavour.price);
                  setOpen(true);
                }}
                className="inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold text-navy transition-all duration-200 hover:scale-[1.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua"
                style={{
                  background: `linear-gradient(90deg, ${c.glow}, ${c.base})`,
                  boxShadow: hovered
                    ? `0 0 28px -6px ${c.glow}`
                    : `0 0 14px -8px ${c.glow}`,
                }}
              >
                Add to Cart
              </button>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </Reveal>
  );
}

/**
 * Flavours carousel/grid. Maps the four flavours to depth-revealing glass cards
 * that hover-lift, spin their can faster, and bloom a flavour-tinted glow.
 *
 * Multi-canvas perf decision: the simplest correct version — one gated
 * <FlavourCan> per card (so up to four lightweight, Bloom-off canvases on
 * capable desktops only; the gate already excludes weak/mobile/reduced-motion
 * devices, which get the CSS <CanFallback> instead). No over-engineering with
 * mount-on-hover juggling.
 */
export function Flavours() {
  const can3d = useDeviceCapability();

  return (
    <Section id="flavours" kicker="Four Flavours" title="Pick Your Pour">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {flavours.map((flavour, i) => (
          <FlavourCard
            key={flavour.key}
            flavour={flavour}
            can3d={can3d}
            delay={i * 0.09}
          />
        ))}
      </div>
    </Section>
  );
}
