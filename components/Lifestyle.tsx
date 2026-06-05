"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Lifestyle / use-case cards. Five tall cards (Training, Recovery, Workdays,
 * Travel, Everyday), each with its own CSS gradient atmosphere (no external
 * images), a faint emoji motif, and a one-line caption. On capable devices the
 * decorative inner glow layer parallaxes within each card on scroll via GSAP,
 * giving a gentle sense of depth; skipped under prefers-reduced-motion.
 *
 * COMPLIANCE: captions describe occasions and taste only — no health claims.
 */

type UseCase = {
  title: string;
  caption: string;
  emoji: string;
  gradient: string;
};

const USE_CASES: UseCase[] = [
  {
    title: "Training",
    caption: "A crisp sip between sets to keep your bottle interesting.",
    emoji: "🏋️",
    gradient:
      "linear-gradient(155deg, rgba(30,111,255,0.35), rgba(10,22,38,0.9))",
  },
  {
    title: "Recovery",
    caption: "Cool, clean flavour for the wind-down after a long effort.",
    emoji: "🧊",
    gradient:
      "linear-gradient(155deg, rgba(40,224,212,0.32), rgba(10,22,38,0.9))",
  },
  {
    title: "Workdays",
    caption: "Desk-side refreshment that makes water a little more fun.",
    emoji: "💻",
    gradient:
      "linear-gradient(155deg, rgba(123,47,247,0.3), rgba(10,22,38,0.9))",
  },
  {
    title: "Travel",
    caption: "Single-serves that ride along in any bag, anywhere you go.",
    emoji: "✈️",
    gradient:
      "linear-gradient(155deg, rgba(22,211,154,0.32), rgba(10,22,38,0.9))",
  },
  {
    title: "Everyday",
    caption: "An easy, all-day pour for whenever you reach for a glass.",
    emoji: "🌤️",
    gradient:
      "linear-gradient(155deg, rgba(255,159,28,0.28), rgba(10,22,38,0.9))",
  },
];

export function Lifestyle() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!root.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const glows =
        root.current?.querySelectorAll<HTMLElement>("[data-parallax-glow]") ??
        [];
      glows.forEach((glow, i) => {
        // Alternate parallax direction per card for a staggered drift.
        gsap.to(glow, {
          yPercent: i % 2 === 0 ? -28 : 24,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <Section id="lifestyle" kicker="Where It Fits" title="Hydration for Every Moment">
      <div
        ref={root}
        className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-5"
      >
        {USE_CASES.map((u, i) => (
          <Reveal
            key={u.title}
            delay={i * 0.07}
            depth
            // Center card spans full width on the 2-col mobile layout so the
            // odd fifth card never sits alone awkwardly.
            className={i === 4 ? "col-span-2 md:col-span-1" : undefined}
          >
            <div
              className="group relative flex h-72 flex-col justify-end overflow-hidden rounded-2xl border border-white/10 p-5 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.8)]"
              style={{ background: u.gradient }}
            >
              {/* Parallaxing inner glow. */}
              <div
                data-parallax-glow
                aria-hidden
                className="pointer-events-none absolute -top-10 left-1/2 h-44 w-44 -translate-x-1/2 rounded-full bg-white/15 blur-3xl"
              />
              {/* Large faint emoji motif. */}
              <span
                aria-hidden
                className="pointer-events-none absolute right-3 top-3 text-5xl opacity-20 transition-transform duration-500 group-hover:scale-110"
              >
                {u.emoji}
              </span>

              <div className="relative z-10">
                <h3 className="text-lg font-bold tracking-tight text-white">
                  {u.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-silver">
                  {u.caption}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
