# NovaHydro 3D Marketing Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. Also use the **frontend-design** skill for the visual component work.

**Goal:** Build a premium, immersive 3D marketing showcase site for NovaHydro (electrolyte hydration drink) with a procedural Three.js can, scroll animations, and a visual cart drawer — fast on mobile via a capability gate.

**Architecture:** Next.js App Router + TypeScript. One reusable R3F `<Can />` mesh (procedural cylinder + canvas-generated label texture + bloom) is reused by the hero and the flavour carousel. The 3D `<Canvas>` is dynamically imported (`ssr:false`) and mounted only when in view; a `useDeviceCapability` gate swaps in a static styled fallback on weak/reduced-motion devices. Framer Motion drives reveals + the cart drawer; GSAP ScrollTrigger drives hero pin + parallax. Cart state lives in a React context reducer (the only unit-tested logic alongside the capability gate).

**Tech Stack:** Next.js 15 (App Router, TS), Tailwind CSS, @react-three/fiber, @react-three/drei, @react-three/postprocessing, framer-motion, gsap, vitest (logic units only).

---

## File Structure

```
novahydro/
  package.json, next.config.mjs, tsconfig.json, postcss.config.mjs,
  tailwind.config.ts, vitest.config.ts, .eslintrc.json
  app/
    layout.tsx          — root layout, fonts, metadata
    globals.css         — Tailwind layers, theme vars, glass utilities
    page.tsx            — assembles all sections
  lib/
    colors.ts           — brand palette + per-flavour color tokens
    data.ts             — flavours, benefits, testimonials, faq content
  context/
    CartContext.tsx     — cart provider
    cartReducer.ts      — pure reducer (UNIT TESTED)
  hooks/
    useDeviceCapability.ts  — 3D on/off gate (UNIT TESTED logic split)
    useMouseTilt.ts         — pointer-driven tilt values
  components/
    Navbar.tsx, CartDrawer.tsx, Footer.tsx
    Hero.tsx, Benefits.tsx, Flavours.tsx, Ingredients.tsx,
    Lifestyle.tsx, Testimonials.tsx, Subscription.tsx, Faq.tsx
    ui/ GlassCard.tsx, Reveal.tsx, Section.tsx
    three/
      makeLabelTexture.ts   — canvas → CanvasTexture for a flavour
      Can.tsx               — the procedural can mesh
      SceneLighting.tsx     — lights + environment
      WaterParticles.tsx    — GPU points splash/drift
      FloatingIcons.tsx     — floating electrolyte sprites
      CanScene.tsx          — <Canvas> wrapper (client, gated)
      HeroCan.tsx           — hero arrangement (Can+particles+icons+tilt)
      FlavourCan.tsx        — small hover-rotate can
      CanFallback.tsx       — static CSS can for gated devices
```

> **Methodology note:** Tasks 2 and 3 are pure logic → real Vitest tests (red/green/commit). Tasks 4+ are visual → verification is `npm run build` + `npm run lint` clean + described visual check. Commit after each task.

---

### Task 1: Scaffold Next.js + dependencies + theme

**Files:**
- Create: `package.json`, `next.config.mjs`, `tsconfig.json`, `postcss.config.mjs`, `tailwind.config.ts`, `.eslintrc.json`, `app/layout.tsx`, `app/globals.css`, `app/page.tsx`, `lib/colors.ts`

- [ ] **Step 1: Create the Next app (non-interactive)**

Run from `~/novahydro` (note: dir already has git + docs/; use current dir):
```bash
cd ~/novahydro
npx --yes create-next-app@latest . --ts --tailwind --eslint --app --src-dir=false --import-alias "@/*" --no-turbopack --use-npm --yes
```
Expected: scaffolds into current directory (accept overwrite prompts are avoided by `--yes`; if it refuses due to non-empty dir, scaffold in `tmp-next/` then move files up). Verify `npm run dev` boots, then stop it.

- [ ] **Step 2: Install 3D + animation deps**

```bash
cd ~/novahydro
npm install three @react-three/fiber @react-three/drei @react-three/postprocessing framer-motion gsap
npm install -D @types/three vitest @vitejs/plugin-react jsdom @testing-library/react
```
Expected: installs succeed, no peer-dep errors that block (warnings OK).

- [ ] **Step 3: Add brand palette**

Create `lib/colors.ts`:
```ts
export const brand = {
  navy: "#0a1626",
  navy2: "#0d1f33",
  blue: "#1e6fff",
  aqua: "#28e0d4",
  silver: "#c9d4e0",
  white: "#ffffff",
} as const;

export type FlavourKey = "glacier" | "citrus" | "tropical" | "berry";

export const flavourColors: Record<FlavourKey, { base: string; glow: string; accent: string }> = {
  glacier:  { base: "#1e6fff", glow: "#28e0d4", accent: "#bfe9ff" },
  citrus:   { base: "#ff9f1c", glow: "#ffd166", accent: "#fff3c4" },
  tropical: { base: "#16d39a", glow: "#5ef2c4", accent: "#d6fff0" },
  berry:    { base: "#7b2ff7", glow: "#c77dff", accent: "#efd9ff" },
};
```

- [ ] **Step 4: Configure Tailwind theme + glass utilities**

Replace `tailwind.config.ts` content section and `app/globals.css`. In `globals.css` after the Tailwind directives add:
```css
:root { --navy:#0a1626; --blue:#1e6fff; --aqua:#28e0d4; --silver:#c9d4e0; }
html { scroll-behavior: smooth; }
body { background: radial-gradient(1200px 800px at 70% -10%, #0d2240 0%, #0a1626 55%, #07101d 100%); color: #eaf2ff; overflow-x: hidden; }
@layer utilities {
  .glass { background: rgba(255,255,255,0.06); backdrop-filter: blur(14px); border: 1px solid rgba(255,255,255,0.12); }
  .glow-aqua { box-shadow: 0 0 60px -10px rgba(40,224,212,0.55); }
  .text-gradient { background: linear-gradient(90deg,#28e0d4,#1e6fff); -webkit-background-clip:text; background-clip:text; color:transparent; }
}
@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }
```
In `tailwind.config.ts` extend colors with the brand palette (navy/blue/aqua/silver) and add `fontFamily` for a clean sans.

- [ ] **Step 5: Root layout + metadata**

`app/layout.tsx`: set `<html lang="en">`, import `Inter` (or `Geist`) font, metadata `title: "NovaHydro — Hydration That Performs"`, description compliant (no medical claims), apply font + `antialiased` to body.

- [ ] **Step 6: Verify build**

Run: `npm run build`
Expected: build succeeds with the empty-ish default page.

- [ ] **Step 7: Commit**
```bash
git add -A && git commit -m "feat: scaffold Next.js app with 3D/animation deps and brand theme"
```

---

### Task 2: Cart reducer (pure logic, TDD)

**Files:**
- Create: `context/cartReducer.ts`, `context/cartReducer.test.ts`, `vitest.config.ts`

- [ ] **Step 1: Vitest config**

Create `vitest.config.ts`:
```ts
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
export default defineConfig({
  plugins: [react()],
  test: { environment: "jsdom", globals: true },
});
```
Add to `package.json` scripts: `"test": "vitest run"`.

- [ ] **Step 2: Write failing tests**

Create `context/cartReducer.test.ts`:
```ts
import { describe, it, expect } from "vitest";
import { cartReducer, cartTotal, type CartState } from "./cartReducer";

const empty: CartState = { items: [] };

describe("cartReducer", () => {
  it("adds a new item with qty 1", () => {
    const s = cartReducer(empty, { type: "add", flavour: "glacier", name: "Blue Glacier", price: 3 });
    expect(s.items).toEqual([{ flavour: "glacier", name: "Blue Glacier", price: 3, qty: 1 }]);
  });
  it("increments qty when adding an existing flavour", () => {
    const s1 = cartReducer(empty, { type: "add", flavour: "glacier", name: "Blue Glacier", price: 3 });
    const s2 = cartReducer(s1, { type: "add", flavour: "glacier", name: "Blue Glacier", price: 3 });
    expect(s2.items[0].qty).toBe(2);
  });
  it("setQty removes item when qty <= 0", () => {
    const s1 = cartReducer(empty, { type: "add", flavour: "berry", name: "Berry Volt", price: 3 });
    const s2 = cartReducer(s1, { type: "setQty", flavour: "berry", qty: 0 });
    expect(s2.items).toHaveLength(0);
  });
  it("remove deletes a line", () => {
    const s1 = cartReducer(empty, { type: "add", flavour: "citrus", name: "Citrus Pulse", price: 3 });
    const s2 = cartReducer(s1, { type: "remove", flavour: "citrus" });
    expect(s2.items).toHaveLength(0);
  });
  it("cartTotal sums price*qty", () => {
    let s = cartReducer(empty, { type: "add", flavour: "glacier", name: "Blue Glacier", price: 3 });
    s = cartReducer(s, { type: "setQty", flavour: "glacier", qty: 4 });
    expect(cartTotal(s)).toBe(12);
  });
});
```

- [ ] **Step 3: Run tests, verify fail**

Run: `npm run test`
Expected: FAIL — `cartReducer` not found.

- [ ] **Step 4: Implement reducer**

Create `context/cartReducer.ts`:
```ts
import type { FlavourKey } from "@/lib/colors";

export interface CartLine { flavour: FlavourKey; name: string; price: number; qty: number; }
export interface CartState { items: CartLine[]; }

export type CartAction =
  | { type: "add"; flavour: FlavourKey; name: string; price: number }
  | { type: "setQty"; flavour: FlavourKey; qty: number }
  | { type: "remove"; flavour: FlavourKey }
  | { type: "clear" };

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "add": {
      const existing = state.items.find((i) => i.flavour === action.flavour);
      if (existing) {
        return { items: state.items.map((i) => i.flavour === action.flavour ? { ...i, qty: i.qty + 1 } : i) };
      }
      return { items: [...state.items, { flavour: action.flavour, name: action.name, price: action.price, qty: 1 }] };
    }
    case "setQty": {
      if (action.qty <= 0) return { items: state.items.filter((i) => i.flavour !== action.flavour) };
      return { items: state.items.map((i) => i.flavour === action.flavour ? { ...i, qty: action.qty } : i) };
    }
    case "remove":
      return { items: state.items.filter((i) => i.flavour !== action.flavour) };
    case "clear":
      return { items: [] };
    default:
      return state;
  }
}

export const cartCount = (s: CartState) => s.items.reduce((n, i) => n + i.qty, 0);
export const cartTotal = (s: CartState) => s.items.reduce((n, i) => n + i.qty * i.price, 0);
```

- [ ] **Step 5: Run tests, verify pass**

Run: `npm run test`
Expected: 5 passing.

- [ ] **Step 6: Commit**
```bash
git add -A && git commit -m "feat: cart reducer with tests"
```

---

### Task 3: Device capability gate (logic + hook, TDD on logic)

**Files:**
- Create: `hooks/capability.ts`, `hooks/capability.test.ts`, `hooks/useDeviceCapability.ts`

- [ ] **Step 1: Write failing test for the pure decision fn**

Create `hooks/capability.test.ts`:
```ts
import { describe, it, expect } from "vitest";
import { shouldRender3D } from "./capability";

describe("shouldRender3D", () => {
  it("false when reduced motion", () => {
    expect(shouldRender3D({ reducedMotion: true, webgl: true, width: 1440, cores: 8 })).toBe(false);
  });
  it("false when no webgl", () => {
    expect(shouldRender3D({ reducedMotion: false, webgl: false, width: 1440, cores: 8 })).toBe(false);
  });
  it("false on small screen with low cores", () => {
    expect(shouldRender3D({ reducedMotion: false, webgl: true, width: 480, cores: 2 })).toBe(false);
  });
  it("true on capable desktop", () => {
    expect(shouldRender3D({ reducedMotion: false, webgl: true, width: 1440, cores: 8 })).toBe(true);
  });
  it("true on capable large tablet", () => {
    expect(shouldRender3D({ reducedMotion: false, webgl: true, width: 1024, cores: 6 })).toBe(true);
  });
});
```

- [ ] **Step 2: Run, verify fail**

Run: `npm run test`
Expected: FAIL — `shouldRender3D` not found.

- [ ] **Step 3: Implement pure fn**

Create `hooks/capability.ts`:
```ts
export interface CapabilityInput { reducedMotion: boolean; webgl: boolean; width: number; cores: number; }

export function shouldRender3D(c: CapabilityInput): boolean {
  if (c.reducedMotion) return false;
  if (!c.webgl) return false;
  if (c.width < 640 && c.cores < 4) return false;
  return true;
}
```

- [ ] **Step 4: Run, verify pass**

Run: `npm run test`
Expected: 5 passing (10 total with cart).

- [ ] **Step 5: Implement the hook (no test — DOM/SSR glue)**

Create `hooks/useDeviceCapability.ts`:
```ts
"use client";
import { useEffect, useState } from "react";
import { shouldRender3D } from "./capability";

function detectWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch { return false; }
}

export function useDeviceCapability(): boolean {
  // SSR-safe default false → fallback shown until client confirms capability
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setOk(shouldRender3D({
      reducedMotion: reduced,
      webgl: detectWebGL(),
      width: window.innerWidth,
      cores: navigator.hardwareConcurrency ?? 4,
    }));
  }, []);
  return ok;
}
```

- [ ] **Step 6: Commit**
```bash
git add -A && git commit -m "feat: device capability gate for 3D with tested decision logic"
```

---

### Task 4: Label texture + Can mesh

**Files:**
- Create: `components/three/makeLabelTexture.ts`, `components/three/Can.tsx`, `components/three/SceneLighting.tsx`

- [ ] **Step 1: Label texture generator**

Create `components/three/makeLabelTexture.ts`:
```ts
import * as THREE from "three";
import { flavourColors, type FlavourKey } from "@/lib/colors";

export function makeLabelTexture(flavour: FlavourKey, name: string): THREE.CanvasTexture {
  const w = 1024, h = 512;
  const cv = document.createElement("canvas");
  cv.width = w; cv.height = h;
  const ctx = cv.getContext("2d")!;
  const c = flavourColors[flavour];
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, "#0a1626"); g.addColorStop(0.5, c.base); g.addColorStop(1, "#0a1626");
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  // aqua sweep
  ctx.globalAlpha = 0.35; ctx.fillStyle = c.glow;
  ctx.beginPath(); ctx.ellipse(w * 0.5, h * 1.15, w * 0.7, h * 0.5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = 1;
  ctx.textAlign = "center";
  ctx.fillStyle = "#ffffff"; ctx.font = "bold 120px Inter, Arial";
  ctx.fillText("NOVAHYDRO", w / 2, h / 2 - 10);
  ctx.fillStyle = c.accent; ctx.font = "600 64px Inter, Arial";
  ctx.fillText(name.toUpperCase(), w / 2, h / 2 + 80);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}
```

- [ ] **Step 2: Can mesh component**

Create `components/three/Can.tsx`. A grouped can: body cylinder with label material on the side and metallic caps; slight neck taper via a second short cylinder. Auto-rotate via `useFrame` (speed prop). Accept `flavour`, `name`, `rotationSpeed`, `tilt` (THREE.Vector2-like) props.
```tsx
"use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { makeLabelTexture } from "./makeLabelTexture";
import { type FlavourKey } from "@/lib/colors";

export function Can({ flavour, name, rotationSpeed = 0.4, tilt }:
  { flavour: FlavourKey; name: string; rotationSpeed?: number; tilt?: { x: number; y: number } }) {
  const group = useRef<THREE.Group>(null);
  const label = useMemo(() => makeLabelTexture(flavour, name), [flavour, name]);
  const metal = useMemo(() => new THREE.MeshStandardMaterial({ color: "#c9d4e0", metalness: 1, roughness: 0.25 }), []);
  const labelMat = useMemo(() => new THREE.MeshStandardMaterial({ map: label, metalness: 0.6, roughness: 0.35 }), [label]);

  useFrame((_, dt) => {
    if (!group.current) return;
    group.current.rotation.y += dt * rotationSpeed;
    if (tilt) {
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, tilt.y * 0.25, 0.08);
      group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, -tilt.x * 0.25, 0.08);
    }
  });

  return (
    <group ref={group}>
      {/* body with label on the curved surface */}
      <mesh material={labelMat} castShadow>
        <cylinderGeometry args={[0.9, 0.9, 2.6, 64, 1, true]} />
      </mesh>
      {/* inner solid to avoid see-through */}
      <mesh material={metal}>
        <cylinderGeometry args={[0.89, 0.89, 2.6, 64]} />
      </mesh>
      {/* top + bottom rims */}
      <mesh material={metal} position={[0, 1.35, 0]}>
        <cylinderGeometry args={[0.78, 0.9, 0.18, 64]} />
      </mesh>
      <mesh material={metal} position={[0, -1.32, 0]}>
        <cylinderGeometry args={[0.9, 0.85, 0.12, 64]} />
      </mesh>
    </group>
  );
}
```

- [ ] **Step 3: Scene lighting**

Create `components/three/SceneLighting.tsx`: ambient + key directional (cool white) + two rim point lights (aqua `#28e0d4` and blue `#1e6fff`) + drei `<Environment preset="city" />` for metal reflections.
```tsx
"use client";
import { Environment } from "@react-three/drei";
export function SceneLighting() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[4, 6, 5]} intensity={1.2} color="#eaf6ff" />
      <pointLight position={[-4, -2, 3]} intensity={40} color="#28e0d4" distance={12} />
      <pointLight position={[4, 1, -3]} intensity={30} color="#1e6fff" distance={12} />
      <Environment preset="city" />
    </>
  );
}
```

- [ ] **Step 4: Verify build**

Run: `npm run build`
Expected: compiles (these are client components, not yet mounted on the page — confirm no type errors).

- [ ] **Step 5: Commit**
```bash
git add -A && git commit -m "feat: procedural can mesh, label texture, scene lighting"
```

---

### Task 5: Particles, floating icons, Canvas wrapper, fallback

**Files:**
- Create: `components/three/WaterParticles.tsx`, `components/three/FloatingIcons.tsx`, `components/three/CanScene.tsx`, `components/three/CanFallback.tsx`, `hooks/useMouseTilt.ts`

- [ ] **Step 1: Water particles (GPU points)**

Create `components/three/WaterParticles.tsx`: a `<points>` with ~600 randomized positions in a ring/sphere around origin, small additive aqua material, slow upward drift + reset in `useFrame`. Use a `Float32Array` built in `useMemo`.

- [ ] **Step 2: Floating icons**

Create `components/three/FloatingIcons.tsx`: 5–7 `<Billboard>` (drei) sprites with simple ring/“+”/droplet shapes drawn via small canvas textures (Na, K, Mg, Cl glyphs in aqua), bobbing on sine offsets per index. No `Math.random` at module scope — derive offsets from index.

- [ ] **Step 3: Mouse tilt hook**

Create `hooks/useMouseTilt.ts`:
```ts
"use client";
import { useEffect, useState } from "react";
export function useMouseTilt() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      setTilt({ x: (e.clientX / window.innerWidth) * 2 - 1, y: (e.clientY / window.innerHeight) * 2 - 1 });
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return tilt;
}
```

- [ ] **Step 4: Canvas wrapper**

Create `components/three/CanScene.tsx`: client component rendering `<Canvas dpr={[1,2]} camera={{ position:[0,0,6], fov:35 }}>` with `<SceneLighting/>`, children, `<AdaptiveDpr/>`, and an `<EffectComposer><Bloom/></EffectComposer>` (from @react-three/postprocessing, intensity ~0.8, luminanceThreshold ~0.2). Wrap in `<Suspense>`.

- [ ] **Step 5: Static fallback**

Create `components/three/CanFallback.tsx`: a CSS-only can — a tall rounded gradient div (navy→flavour base→navy) with NOVAHYDRO text, an aqua radial glow behind, and a `useMouseTilt`-driven `transform: rotateX/rotateY` (perspective on parent). Props: `flavour`, `name`.

- [ ] **Step 6: Verify build + commit**

Run: `npm run build` (expect pass).
```bash
git add -A && git commit -m "feat: particles, floating icons, canvas wrapper, static fallback, mouse tilt"
```

---

### Task 6: Cart context, UI primitives (GlassCard, Reveal, Section)

**Files:**
- Create: `context/CartContext.tsx`, `components/ui/GlassCard.tsx`, `components/ui/Reveal.tsx`, `components/ui/Section.tsx`

- [ ] **Step 1: Cart context**

Create `context/CartContext.tsx`: `"use client"` provider using `useReducer(cartReducer, {items:[]})`, exposes `{ state, add, setQty, remove, clear, open, setOpen }` (drawer open boolean lives here too). Export `useCart()` hook that throws if used outside provider.

- [ ] **Step 2: GlassCard**

Create `components/ui/GlassCard.tsx`: forwardRef div with `className="glass rounded-2xl ..."`, optional `glow` prop adding `glow-aqua`, merges incoming className.

- [ ] **Step 3: Reveal**

Create `components/ui/Reveal.tsx`: `"use client"` Framer Motion wrapper using `whileInView` (opacity 0→1, y 40→0, optional `z`/scale for depth), `viewport={{ once:true, margin:"-80px" }}`, configurable `delay`.

- [ ] **Step 4: Section**

Create `components/ui/Section.tsx`: semantic `<section id>` with consistent vertical padding + max-width container; accepts `id`, `title`, `kicker`, children. Title uses `text-gradient`.

- [ ] **Step 5: Verify build + commit**

Run: `npm run build`.
```bash
git add -A && git commit -m "feat: cart context and glass/reveal/section UI primitives"
```

---

### Task 7: Navbar + CartDrawer

**Files:**
- Create: `components/Navbar.tsx`, `components/CartDrawer.tsx`
- Modify: `app/layout.tsx` (wrap children in `CartProvider`, render Navbar + CartDrawer)

- [ ] **Step 1: Navbar**

Create `components/Navbar.tsx`: sticky top glass bar; left wordmark "NOVAHYDRO" with aqua dot; center anchor links (Flavours, Benefits, Ingredients, FAQ) hidden on mobile; right "Cart (n)" button calling `useCart().setOpen(true)` showing `cartCount`. Add slight blur-increase on scroll via Framer `useScroll`.

- [ ] **Step 2: CartDrawer**

Create `components/CartDrawer.tsx`: `AnimatePresence` right-side glass panel sliding in when `open`. Lists `state.items` (name, qty stepper using `setQty`, line price), shows `cartTotal`, a disabled-styled "Checkout" button with caption "Demo store — checkout disabled", and a backdrop that closes on click. Empty state message when no items.

- [ ] **Step 3: Wire into layout**

Modify `app/layout.tsx`: wrap `{children}` with `<CartProvider>`, render `<Navbar/>` above and `<CartDrawer/>` (fixed) within the provider.

- [ ] **Step 4: Verify**

Run: `npm run build` then `npm run dev`, visually confirm navbar shows, clicking Cart opens an empty drawer, closing works.

- [ ] **Step 5: Commit**
```bash
git add -A && git commit -m "feat: sticky glass navbar and animated cart drawer"
```

---

### Task 8: Content data

**Files:**
- Create: `lib/data.ts`

- [ ] **Step 1: Author compliant content**

Create `lib/data.ts` exporting:
- `flavours`: 4 items `{ key, name, tagline, price: 3, notes }` — Blue Glacier, Citrus Pulse, Tropical Surge, Berry Volt. Taglines about taste/refreshment/hydration only.
- `benefits`: ~6 items `{ icon, title, body }` — e.g. "Balanced Electrolytes", "Light & Crisp Taste", "Zero Sugar Crash" (framed as taste/formulation, **no health claims**), "Fast Mixing", "Travel-Ready", "Everyday Performance".
- `ingredients`: list of basic electrolytes (sodium, potassium, magnesium, chloride) with neutral descriptive blurbs — no medical/therapeutic claims.
- `testimonials`: 3–4 `{ name, role, quote }` lifestyle quotes.
- `faq`: 5–6 `{ q, a }` covering taste, when to drink, sugar/ingredients, shipping (demo), subscription.

Add a header comment: "Copy is marketing-only. No medical, health, or therapeutic claims."

- [ ] **Step 2: Commit**
```bash
git add -A && git commit -m "content: compliant flavour/benefit/ingredient/testimonial/faq data"
```

---

### Task 9: Hero section

**Files:**
- Create: `components/Hero.tsx`, `components/three/HeroCan.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: HeroCan arrangement**

Create `components/three/HeroCan.tsx`: client component that consumes `useMouseTilt`, renders `<CanScene>` with `<Can flavour="glacier" name="Blue Glacier" rotationSpeed={0.5} tilt={tilt}/>`, `<WaterParticles/>`, `<FloatingIcons/>`, and a soft emissive ring (a thin torus with aqua emissive). Auto-rotate already in Can.

- [ ] **Step 2: Hero section with gate**

Create `components/Hero.tsx`: two-column grid. Left: kicker "PERFORMANCE HYDRATION", h1 "Hydration That Performs" (with `text-gradient` on "Performs"), subhead exactly: "Clean electrolyte hydration designed for training, recovery, workdays, travel, and everyday performance." Buttons: primary "Shop NovaHydro" (scrolls to #flavours), secondary glass "Explore the Science" (scrolls to #ingredients). Right: capability gate — `const can3d = useDeviceCapability();` render `<HeroCan/>` (lazy via `next/dynamic({ ssr:false })`) when true, else `<CanFallback flavour="glacier" name="Blue Glacier"/>`. Add a blurred aqua radial glow div behind the can.

- [ ] **Step 3: GSAP hero parallax**

In `Hero.tsx`, `useEffect` registering `gsap.registerPlugin(ScrollTrigger)`; animate the glow/background layer y-position on scroll (subtle parallax) scoped via `gsap.context`. Clean up on unmount.

- [ ] **Step 4: Mount on page**

Modify `app/page.tsx`: render `<Hero/>` as first section.

- [ ] **Step 5: Verify**

Run: `npm run dev`. Confirm: can rotates on load, tilts toward mouse, glow visible, buttons scroll. Then force the gate (DevTools: emulate reduced motion) and confirm the static fallback renders instead. Run `npm run build`.

- [ ] **Step 6: Commit**
```bash
git add -A && git commit -m "feat: 3D hero with rotating can, splash particles, glow, mouse tilt, fallback"
```

---

### Task 10: Flavours carousel

**Files:**
- Create: `components/Flavours.tsx`, `components/three/FlavourCan.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: FlavourCan**

Create `components/three/FlavourCan.tsx`: small `<CanScene>` (no bloom or light bloom) with one `<Can>` at lower `rotationSpeed`; accepts `flavour`,`name`,`hovered` prop → when hovered, increase rotationSpeed and tilt slightly. Lazy/dynamic, `ssr:false`.

- [ ] **Step 2: Flavours grid**

Create `components/Flavours.tsx` (`id="flavours"`): map `flavours` data to cards in a responsive grid. Each card = `GlassCard` wrapped in Framer `motion.div` with `whileHover={{ y:-10 }}`; hover state drives a flavour-tinted background glow (use `flavourColors[key].glow` in an absolutely-positioned blurred div, opacity rises on hover). Card contains: capability-gated `<FlavourCan>` or `<CanFallback>`, name, tagline, price, and an "Add to Cart" button (`useCart().add(...)`) that brightens on hover and also calls `setOpen(true)`. Wrap section in `Reveal`.

- [ ] **Step 3: Mount + verify**

Modify `app/page.tsx` to add `<Flavours/>`. `npm run dev`: hover lifts card, can spins faster, glow tints per flavour, Add to Cart adds line + opens drawer. `npm run build`.

- [ ] **Step 4: Commit**
```bash
git add -A && git commit -m "feat: 3D flavour carousel with hover rotation, tinted glow, add-to-cart"
```

---

### Task 11: Benefits, Ingredients, Lifestyle sections

**Files:**
- Create: `components/Benefits.tsx`, `components/Ingredients.tsx`, `components/Lifestyle.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Benefits**

Create `components/Benefits.tsx` (`id="benefits"`): `Section` + responsive grid of `GlassCard`s from `benefits` data, each in `Reveal` with staggered `delay={i*0.08}` and depth (scale/z) on reveal. Inline SVG/emoji icon, title, body.

- [ ] **Step 2: Ingredients**

Create `components/Ingredients.tsx` (`id="ingredients"`): two-column — left compliant copy + electrolyte list from `ingredients` data; right floating mineral icons (reuse `FloatingIcons` in a small gated `CanScene`, or CSS floating chips on fallback). Background parallax wave: an absolutely-positioned SVG wave whose y moves with GSAP ScrollTrigger. **No medical claims** — keep descriptive.

- [ ] **Step 3: Lifestyle**

Create `components/Lifestyle.tsx` (`id="lifestyle"`): horizontal scroll/row of use-case cards (Training, Recovery, Workdays, Travel, Everyday) with parallax gradient backgrounds and `Reveal`. Use CSS gradients (no external images required); optional `next/image` placeholders.

- [ ] **Step 4: Mount + verify + commit**

Modify `app/page.tsx`. `npm run build` + visual check.
```bash
git add -A && git commit -m "feat: benefits, ingredients (parallax waves), lifestyle sections"
```

---

### Task 12: Testimonials, Subscription, FAQ, Footer

**Files:**
- Create: `components/Testimonials.tsx`, `components/Subscription.tsx`, `components/Faq.tsx`, `components/Footer.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Testimonials**

Create `components/Testimonials.tsx`: floating glass cards from `testimonials` data; each `motion.div` with a gentle infinite `y` bob (`animate={{ y:[0,-8,0] }}`, staggered duration) + `Reveal`.

- [ ] **Step 2: Subscription**

Create `components/Subscription.tsx` (`id="subscribe"`): centered glass pricing card "Subscribe & Save" with bullet perks, price, and a primary CTA "Start Subscription" that adds a bundle to cart + opens drawer (visual). Aqua glow border.

- [ ] **Step 3: FAQ**

Create `components/Faq.tsx` (`id="faq"`): accordion from `faq` data using Framer `AnimatePresence` height animation; one open at a time via local state.

- [ ] **Step 4: Footer**

Create `components/Footer.tsx`: glass-topped footer with wordmark, nav columns, newsletter input (UI only, prevents default), social placeholders, and a compliance line: "These statements are for marketing purposes only." + copyright.

- [ ] **Step 5: Mount all + verify + commit**

Modify `app/page.tsx` to include all remaining sections in order. `npm run build`, visual pass top-to-bottom.
```bash
git add -A && git commit -m "feat: testimonials, subscription, faq, footer"
```

---

### Task 13: Polish, responsiveness, performance pass, final verification

**Files:**
- Modify: section components as needed, `app/globals.css`, `next.config.mjs`

- [ ] **Step 1: Responsive sweep**

Check each section at 375px / 768px / 1440px. Fix: hero stacks (can below copy on mobile), flavour grid 1→2→4 cols, navbar links collapse, drawer full-width on mobile. Ensure no horizontal overflow.

- [ ] **Step 2: Section transition smoothing**

Add consistent scroll-margin-top to anchored sections (for navbar offset) and ensure `Reveal` easing is uniform (`ease:[0.22,1,0.36,1]`).

- [ ] **Step 3: Performance**

Confirm all 3D (`HeroCan`, `FlavourCan`, ingredient icons) are `next/dynamic` with `ssr:false` + `loading` fallback. Cap `dpr={[1,2]}`. Verify the gate path (reduced motion / narrow viewport) shows zero `<canvas>` elements. Lazy below-fold images if any.

- [ ] **Step 4: Lint + build + tests**

Run: `npm run lint` (fix issues), `npm run test` (10 passing), `npm run build` (clean).
Expected: all green.

- [ ] **Step 5: Manual acceptance checklist**

Verify against spec: hero can rotates+tilts+glows; splash particles; floating icons; flavour cans hover-rotate with tinted glow; add-to-cart works; benefits depth fade-in; ingredient parallax waves; testimonials float; subscription CTA; FAQ accordion; footer; glassmorphism throughout; palette correct; **no medical claims** anywhere.

- [ ] **Step 6: Final commit**
```bash
git add -A && git commit -m "polish: responsive, performance gate, transitions, final verification"
```

---

## Self-Review

**Spec coverage:** Hero (T9), water splash/particles (T5/T9), floating icons (T5/T9), smooth scroll animations (Reveal T6, used throughout), parallax (T9/T11), liquid/wave effects (T11 ingredients), 3D hover flavour cans (T10), aqua glow lighting (T4/T9/T10), glass product cards w/ depth (T6/T10/T11), section transitions (T13), all 9 sections (T9–T12), navbar+cart (T7), palette (T1), performance/lazy/fallback (T3/T5/T13), compliant copy (T8, enforced T13). Stack matches spec (T1). ✅ No gaps.

**Placeholder scan:** Logic-heavy tasks (1–7) contain full code. Visual tasks (8–13) give exact files, ids, props, data shapes, and per-component behavior with verification — appropriate for frontend-design execution; no "TODO/handle edge cases" hand-waving. ✅

**Type consistency:** `FlavourKey`, `flavourColors`, `cartReducer`/`cartCount`/`cartTotal`, `useCart()` API (`add/setQty/remove/open/setOpen`), `shouldRender3D`, `useDeviceCapability`, `Can` props (`flavour/name/rotationSpeed/tilt`), `useMouseTilt` shape `{x,y}` — all consistent across tasks. ✅
