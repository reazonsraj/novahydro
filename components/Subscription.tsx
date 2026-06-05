"use client";

import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { useCart } from "@/context/CartContext";
import { flavours } from "@/lib/data";

/**
 * Subscribe & Save card. A single centered glass panel with an aqua glow border,
 * bullet perks, a headline price, and a primary CTA. "Start Subscription" drops
 * a glacier bundle into the cart and opens the drawer (visual demo — no real
 * billing). The aqua-glow border is a gradient ring behind the glass.
 *
 * COMPLIANCE: perks describe convenience and value only — no health claims.
 */

const PERKS = [
  "Your favourite flavours delivered on repeat",
  "Save 20% on every recurring box",
  "Skip, swap, or pause anytime",
  "Free shipping on subscription orders",
  "Early access to new seasonal flavours",
];

export function Subscription() {
  const { add, setOpen } = useCart();
  const glacier = flavours[0]; // Blue Glacier — the signature pour.

  const startSubscription = () => {
    // Drop a small bundle (visual demo): a few cans of the signature flavour.
    add(glacier.key, glacier.name, glacier.price);
    add(glacier.key, glacier.name, glacier.price);
    add(glacier.key, glacier.name, glacier.price);
    setOpen(true);
  };

  return (
    <Section id="subscribe" kicker="Never Run Dry" title="Subscribe & Save">
      <Reveal depth>
        <div className="relative mx-auto max-w-xl">
          {/* Aqua glow border: a blurred gradient ring behind the glass. */}
          <div
            aria-hidden
            className="absolute -inset-[1.5px] rounded-[1.6rem] bg-gradient-to-br from-aqua via-blue to-aqua opacity-70 blur-[2px]"
          />
          <div className="glass glow-aqua relative rounded-3xl p-8 text-center sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-aqua">
              Monthly Box
            </p>

            <div className="mt-5 flex items-end justify-center gap-2">
              <span className="text-6xl font-bold tracking-tight text-white">
                $36
              </span>
              <span className="pb-2 text-sm text-silver">/ month</span>
            </div>
            <p className="mt-2 text-sm text-silver">
              12 single-serves &middot; mix any flavours &middot; cancel anytime
            </p>

            <ul className="mx-auto mt-8 max-w-sm space-y-3 text-left">
              {PERKS.map((perk) => (
                <li key={perk} className="flex items-start gap-3">
                  <span
                    aria-hidden
                    className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-aqua/20 text-xs font-bold text-aqua"
                  >
                    ✓
                  </span>
                  <span className="text-sm leading-relaxed text-white/90">
                    {perk}
                  </span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={startSubscription}
              className="mt-9 inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-aqua to-blue px-8 py-4 text-sm font-semibold text-navy shadow-[0_0_40px_-8px_rgba(40,224,212,0.7)] transition-transform duration-200 hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua"
            >
              Start Subscription
            </button>
            <p className="mt-4 text-xs text-silver/70">
              Demo store — subscriptions are not actually charged.
            </p>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
