"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useDeviceCapability } from "@/hooks/useDeviceCapability";
import { CanFallback } from "@/components/three/CanFallback";

/**
 * 3D hero. Left: brand copy + CTAs that smooth-scroll to anchored sections.
 * Right: the capability-gated product visual — the WebGL <HeroCan> when the
 * device can handle it, otherwise a CSS-only <CanFallback> (no <Canvas>).
 * A large blurred aqua radial glow sits behind the can and parallaxes on scroll
 * via GSAP ScrollTrigger.
 */

// Client-only: the 3D canvas must never be server-rendered. Lazy-loaded so the
// Three.js bundle is split out and only fetched on capable devices.
const HeroCan = dynamic(() => import("@/components/three/HeroCan"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="h-40 w-40 animate-pulse rounded-full bg-aqua/10 blur-2xl" />
    </div>
  ),
});

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Hero() {
  const can3d = useDeviceCapability();
  const root = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!root.current) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // Subtle parallax: the glow layer drifts slower than the page as the
      // hero scrolls away, adding depth between copy and product.
      gsap.to(glowRef.current, {
        yPercent: 24,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      className="relative flex min-h-[88vh] items-center overflow-hidden px-6 py-20 lg:min-h-screen lg:py-0"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-6">
        {/* LEFT — copy */}
        <div className="relative z-10 text-center lg:text-left">
          <p className="text-xs font-semibold tracking-[0.35em] text-aqua sm:text-sm">
            PERFORMANCE HYDRATION
          </p>
          <h1 className="mt-5 text-balance text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Hydration That <span className="text-gradient">Performs</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-pretty text-base text-silver sm:text-lg lg:mx-0">
            Clean electrolyte hydration designed for training, recovery,
            workdays, travel, and everyday performance.
          </p>

          <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <button
              type="button"
              onClick={() => scrollToId("flavours")}
              className="group relative inline-flex items-center justify-center rounded-full bg-gradient-to-r from-aqua to-blue px-8 py-3.5 text-sm font-semibold text-navy shadow-[0_0_40px_-8px_rgba(40,224,212,0.7)] transition-transform duration-200 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua"
            >
              Shop NovaHydro
            </button>
            <button
              type="button"
              onClick={() => scrollToId("ingredients")}
              className="glass inline-flex items-center justify-center rounded-full px-8 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua"
            >
              Explore the Science
            </button>
          </div>
        </div>

        {/* RIGHT — capability-gated product visual */}
        <div className="relative flex h-[460px] items-center justify-center sm:h-[580px] lg:h-[720px] lg:-mr-4">
          {/* Large blurred aqua radial glow behind the can (parallax target). */}
          <div
            ref={glowRef}
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 h-[680px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(40,224,212,0.42) 0%, rgba(30,111,255,0.20) 42%, transparent 70%)",
            }}
          />

          {can3d ? (
            <HeroCan />
          ) : (
            <CanFallback flavour="glacier" name="Blue Glacier" />
          )}
        </div>
      </div>
    </section>
  );
}
