"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Reveal } from "@/components/ui/Reveal";
import { useDeviceCapability } from "@/hooks/useDeviceCapability";
import { ingredients } from "@/lib/data";
import { brand } from "@/lib/colors";

/**
 * Ingredients section. Left: descriptive, compliance-safe copy + the electrolyte
 * list (symbol badge, name, neutral blurb). Right: the capability-gated mineral
 * visual — orbiting WebGL <FloatingIcons> on capable devices, else CSS floating
 * chips (no <Canvas>).
 *
 * Two absolutely-positioned SVG waves sit behind the section and parallax in
 * opposite directions on scroll via GSAP ScrollTrigger (skipped under
 * prefers-reduced-motion).
 *
 * COMPLIANCE: all copy is descriptive only — taste, formulation, blend. No
 * medical, health, or therapeutic claims.
 */

// Lazy WebGL canvas holding the orbiting mineral chips. ssr:false so the SSR
// HTML carries zero <canvas> elements; only mounted on the gated path.
const IngredientIcons = dynamic(() => import("./three/IngredientIcons"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="h-32 w-32 animate-pulse rounded-full bg-aqua/10 blur-2xl" />
    </div>
  ),
});

const CSS_CHIPS = ["Na", "K", "Mg", "Cl", "Na⁺", "K⁺"] as const;

/** Deterministic CSS-only floating chips for the gated fallback path. */
function FloatingChips() {
  // Positions derived from index — stable, no Math.random in render.
  const layout = [
    { left: "20%", top: "18%" },
    { left: "62%", top: "12%" },
    { left: "78%", top: "44%" },
    { left: "16%", top: "58%" },
    { left: "46%", top: "72%" },
    { left: "70%", top: "78%" },
  ];
  return (
    <div className="absolute inset-0">
      {CSS_CHIPS.map((chip, i) => (
        <span
          key={chip}
          className="absolute flex h-16 w-16 items-center justify-center rounded-full border border-aqua/40 bg-navy/40 text-sm font-bold text-aqua backdrop-blur-md"
          style={{
            left: layout[i].left,
            top: layout[i].top,
            boxShadow: "0 0 30px -8px rgba(40,224,212,0.6)",
            animation: `nh-float ${4 + (i % 3)}s ease-in-out ${i * 0.4}s infinite`,
          }}
        >
          {chip}
        </span>
      ))}
    </div>
  );
}

export function Ingredients() {
  const can3d = useDeviceCapability();
  const root = useRef<HTMLElement>(null);
  const waveBack = useRef<SVGSVGElement>(null);
  const waveFront = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!root.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // Two waves drift at different rates as the section scrolls through,
      // creating a layered liquid parallax behind the content.
      gsap.to(waveBack.current, {
        yPercent: -22,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(waveFront.current, {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="ingredients"
      ref={root}
      className="relative scroll-mt-24 overflow-hidden py-24 sm:py-32"
    >
      {/* Parallax wave backdrop. */}
      <svg
        ref={waveBack}
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/3 -z-10 h-72 w-full opacity-40"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <path
          fill={brand.blue}
          fillOpacity="0.25"
          d="M0,160 C240,80 480,240 720,176 C960,112 1200,200 1440,144 L1440,320 L0,320 Z"
        />
      </svg>
      <svg
        ref={waveFront}
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-72 w-full opacity-50"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <path
          fill={brand.aqua}
          fillOpacity="0.18"
          d="M0,192 C200,256 520,128 760,192 C1000,256 1240,160 1440,208 L1440,320 L0,320 Z"
        />
      </svg>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        {/* LEFT — copy + electrolyte list. */}
        <div>
          <Reveal>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-aqua/80">
              What&apos;s Inside
            </p>
            <h2 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl">
              <span className="text-gradient">A Clean Electrolyte Blend</span>
            </h2>
            <p className="mt-5 max-w-lg text-pretty text-base leading-relaxed text-silver">
              Every serving of NovaHydro is built around four familiar
              electrolytes and natural flavour — nothing heavy, nothing murky.
              It&apos;s the kind of simple, well-balanced mix that makes a glass of
              water taste worth finishing.
            </p>
          </Reveal>

          <ul className="mt-10 space-y-4">
            {ingredients.map((ing, i) => (
              <Reveal key={ing.symbol} delay={0.05 + i * 0.08}>
                <li className="flex items-start gap-4 rounded-2xl border border-white/5 bg-white/[0.03] p-4 transition-colors duration-300 hover:bg-white/[0.07]">
                  <span className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-gradient-to-br from-aqua/25 to-blue/15 text-base font-bold text-aqua shadow-[0_0_24px_-10px_rgba(40,224,212,0.9)]">
                    {ing.symbol}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-white">
                      {ing.name}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-silver">
                      {ing.blurb}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>

        {/* RIGHT — gated floating mineral visual. */}
        <Reveal delay={0.1}>
          <div className="relative h-[380px] w-full sm:h-[460px]">
            <div
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(40,224,212,0.22) 0%, rgba(30,111,255,0.12) 45%, transparent 70%)",
              }}
            />
            {can3d ? <IngredientIcons /> : <FloatingChips />}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
