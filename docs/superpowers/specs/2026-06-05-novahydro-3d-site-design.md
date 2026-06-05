# NovaHydro — Premium 3D Marketing Site Design

**Date:** 2026-06-05
**Status:** Approved
**Type:** Front-end marketing showcase (no real payments)

## Goal

Build a premium, immersive 3D marketing website for **NovaHydro**, a futuristic
performance hydration drink with basic electrolytes. The site must feel 3D,
sporty, clean, and high-converting — like a premium global beverage brand ready
for launch — while still loading fast on mobile.

## Deliverable & Scope

- A single long, scroll-driven responsive page composed of multiple sections.
- "Shop NovaHydro" and "Add to Cart" buttons are **functional UI only**: they
  open/update a glassmorphic cart drawer with live line items, quantity, and
  total. **No backend, no Stripe, no checkout** — checkout button is a visual CTA.
- All marketing copy is compliance-safe: hydration / performance / lifestyle
  language only. **No medical, health, or therapeutic claims.**

## Tech Stack

- **Next.js** (App Router, TypeScript)
- **Tailwind CSS** for layout and styling
- **React Three Fiber** + **@react-three/drei** for procedural 3D
- **Framer Motion** — section reveals (fade/slide/depth), cart drawer, hover
  micro-interactions, navbar
- **GSAP + ScrollTrigger** — pinned/parallax hero, scroll-linked can rotation,
  background wave motion

## Architecture

### Reusable 3D Can
A single `<Can />` R3F component is the core 3D primitive, reused everywhere:

- Capped cylinder geometry shaped like a slim aluminium can.
- Metallic PBR material (navy / electric-blue / aqua / silver / white).
- Per-flavour **label texture generated on a 2D canvas** (no external art files).
- Condensation droplets (normal/roughness detail) + emissive rim.
- Bloom/glow via post-processing.

Two presentations of the same component:
- **HeroCan** — large; auto-rotates on load; tilts toward mouse; sits in a water-
  splash energy ring with glow backlight and floating electrolyte icons.
- **FlavourCan** — small; rotates slightly + lifts on hover; flavour-tinted glow.

### Performance Strategy ("fast on mobile")
- The 3D `<Canvas>` is **dynamically imported, client-only** (`next/dynamic`,
  `ssr: false`) and mounted via IntersectionObserver (only when in view).
- **Capability gate** → render a **static styled can image with CSS tilt + glow**
  (same visual language) instead of WebGL when any of:
  - small viewport / touch device below threshold
  - low device pixel ratio or `navigator.hardwareConcurrency` low
  - `prefers-reduced-motion: reduce`
  - WebGL unavailable
- `drei` `<AdaptiveDpr>` + capped pixel ratio; particles are GPU `Points`, not DOM.
- Lazy-load below-the-fold imagery.

### Component Boundaries
Each is independently understandable/testable:
- `layout` + `globals.css` — theme tokens, base styles
- `Navbar` (sticky glass) + `CartDrawer` + `CartContext` (client cart state)
- `Hero` (copy + HeroCan + splash ring + floating icons)
- `Benefits`, `Flavours` (FlavourCan carousel), `Ingredients`, `Lifestyle`,
  `Testimonials`, `Subscription`, `FAQ`, `Footer`
- 3D: `Can`, `WaterParticles`, `FloatingIcons`, `SceneLighting`
- hooks: `useReveal` (scroll reveal), `useDeviceCapability` (3D gate),
  `useMouseTilt`
- `data/` — flavours, benefits, testimonials, faq content

## Sections (top → bottom)

1. **Hero** — Headline "Hydration That Performs"; subhead "Clean electrolyte
   hydration designed for training, recovery, workdays, travel, and everyday
   performance."; buttons *Shop NovaHydro* / *Explore the Science*. Right: 3D can.
2. **Benefits** — glassmorphism cards, depth fade-in on scroll.
3. **Flavours** — Blue Glacier, Citrus Pulse, Tropical Surge, Berry Volt as 3D
   cans; hover rotates can, lifts card, shifts flavour glow, brightens Add to Cart.
4. **Ingredients** — electrolyte/mineral story, floating icons, parallax waves
   (compliant copy only).
5. **Lifestyle** — training / recovery / work / travel use-cases, parallax.
6. **Testimonials** — floating glass cards.
7. **Subscription** — glass "Subscribe & Save" card (visual CTA).
8. **FAQ** — animated accordion.
9. **Footer** — brand, links, newsletter signup (UI only).

Global: sticky glass **Navbar**, slide-in **Cart Drawer**.

## Color Palette

- Base dark navy `#0a1626`
- Electric blue `#1e6fff`
- Aqua `#28e0d4`
- Silver `#c9d4e0`
- White `#ffffff`
- Aqua/blue glow accents throughout; glassmorphism (blur + translucent borders).

## Animation Direction (on scroll)

- Electrolyte icons float upward; water particles drift slowly.
- Product cans slide + rotate into view.
- Benefit cards fade in with depth.
- Background waves move gently (parallax).
- Testimonials appear as floating glass cards.
- Smooth, professional easing — never cartoonish.

## Testing / Verification

- `npm run build` succeeds; `npm run lint` clean.
- Page renders with WebGL on; capability gate path renders static fallback when
  3D disabled (verified by forcing the gate).
- Responsive at mobile / tablet / desktop breakpoints.
- Cart drawer add/update/remove/total works.

## Out of Scope (YAGNI)

- Real payments, accounts, inventory, CMS, order history.
- Server-side data; all content is local static data.
- Multi-page routing beyond the single showcase page + anchors.
