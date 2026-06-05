"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { testimonials } from "@/lib/data";

/**
 * Testimonials. Lifestyle quotes in glass cards that gently bob up and down on
 * an infinite loop, each with a staggered duration + delay (derived from index)
 * so they drift out of sync and the whole cluster feels like it's floating.
 * The <Reveal> handles the on-scroll entrance; the inner motion.div owns the
 * perpetual bob.
 */
export function Testimonials() {
  return (
    <Section id="testimonials" kicker="In the Wild" title="Loved Sip by Sip">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.08} className="h-full">
            <motion.div
              className="h-full"
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 4 + (i % 3) * 0.7,
                ease: "easeInOut",
                repeat: Infinity,
                delay: i * 0.35,
              }}
            >
              <GlassCard className="flex h-full flex-col p-6">
                {/* Decorative quote mark. */}
                <span
                  aria-hidden
                  className="text-5xl leading-none text-aqua/40"
                >
                  &ldquo;
                </span>
                <p className="-mt-2 flex-1 text-sm leading-relaxed text-white/90">
                  {t.quote}
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-gradient-to-br from-aqua/30 to-blue/20 text-sm font-bold text-aqua">
                    {t.name.charAt(0)}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    <p className="text-xs text-silver">{t.role}</p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
