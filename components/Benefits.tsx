import { Section } from "@/components/ui/Section";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { benefits } from "@/lib/data";

/**
 * Benefits grid. Each benefit is a depth-revealing glass card (staggered so the
 * row cascades in) with an emoji glyph in an aqua-glow badge, a title, and a
 * descriptive, compliance-safe body. The hover state warms the card with a
 * faint aqua wash and lifts the icon badge.
 *
 * Server component — no client hooks. <Reveal> is the only client island.
 */
export function Benefits() {
  return (
    <Section id="benefits" kicker="Why NovaHydro" title="Built to Be Drunk Daily">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map((b, i) => (
          <Reveal key={b.title} delay={i * 0.08} depth>
            <GlassCard className="group relative h-full overflow-hidden p-7 transition-colors duration-300 hover:bg-white/[0.09]">
              {/* Corner glow that wakes on hover. */}
              <div
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-aqua/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
              />

              <div className="relative z-10">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-aqua/20 to-blue/10 text-2xl shadow-[0_0_30px_-12px_rgba(40,224,212,0.8)] transition-transform duration-300 group-hover:-translate-y-1">
                  <span aria-hidden>{b.icon}</span>
                </div>
                <h3 className="mt-6 text-lg font-bold tracking-tight text-white">
                  {b.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-silver">
                  {b.body}
                </p>
              </div>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
