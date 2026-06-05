"use client";

import { useState } from "react";

/**
 * Site footer. Glass-topped slab with the wordmark + tagline, three nav columns
 * (anchor links into the page), a newsletter signup (UI only — onSubmit prevents
 * default and shows a local "thanks" state; nothing is sent), social placeholders,
 * a marketing-compliance line, and the copyright.
 */

const NAV = [
  {
    heading: "Product",
    links: [
      { label: "Flavours", href: "#flavours" },
      { label: "Benefits", href: "#benefits" },
      { label: "Ingredients", href: "#ingredients" },
      { label: "Subscribe", href: "#subscribe" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "Lifestyle", href: "#lifestyle" },
      { label: "Reviews", href: "#testimonials" },
      { label: "FAQ", href: "#faq" },
      { label: "Top", href: "#top" },
    ],
  },
];

const SOCIALS = ["IG", "X", "YT", "TT"] as const;

export function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="glass mt-12 border-x-0 border-b-0 border-t border-white/10 px-6 pb-10 pt-16">
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Wordmark + tagline. */}
          <div>
            <a href="#top" className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-aqua shadow-[0_0_14px_2px_rgba(40,224,212,0.9)]" />
              <span className="text-lg font-bold tracking-tight text-white">
                NOVAHYDRO
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-silver">
              Clean electrolyte hydration designed for training, recovery,
              workdays, travel, and everyday performance.
            </p>
          </div>

          {/* Nav columns. */}
          {NAV.map((col) => (
            <div key={col.heading}>
              <h4 className="text-xs font-semibold uppercase tracking-[0.25em] text-aqua/80">
                {col.heading}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-sm text-silver transition-colors duration-200 hover:text-white"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter (UI only). */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.25em] text-aqua/80">
              Stay in the Loop
            </h4>
            <p className="mt-4 text-sm text-silver">
              New flavours and drops, straight to your inbox.
            </p>
            <form
              className="mt-4 flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                setSubscribed(true);
              }}
            >
              <input
                type="email"
                required
                placeholder="you@email.com"
                aria-label="Email address"
                className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-silver/60 focus:border-aqua/60 focus:outline-none"
              />
              <button
                type="submit"
                className="flex-none rounded-full bg-gradient-to-r from-aqua to-blue px-5 py-2.5 text-sm font-semibold text-navy transition-transform duration-200 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua"
              >
                Join
              </button>
            </form>
            {subscribed && (
              <p className="mt-3 text-xs text-aqua" role="status">
                Thanks! You&apos;re on the list (demo — nothing was sent).
              </p>
            )}

            {/* Social placeholders. */}
            <div className="mt-6 flex gap-2.5">
              {SOCIALS.map((s) => (
                <span
                  key={s}
                  aria-hidden
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-xs font-semibold text-silver transition-colors duration-200 hover:border-aqua/50 hover:text-aqua"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Compliance + copyright. */}
        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-silver/70 sm:flex-row sm:items-center sm:justify-between">
          <p>These statements are for marketing purposes only.</p>
          <p>&copy; {new Date().getFullYear()} NovaHydro. Demo store.</p>
        </div>
      </div>
    </footer>
  );
}
