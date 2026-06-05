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
    // One-time client-only capability measurement; cannot be derived during
    // render (needs window/navigator), so setting state in the effect is correct.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOk(shouldRender3D({
      reducedMotion: reduced,
      webgl: detectWebGL(),
      width: window.innerWidth,
      cores: navigator.hardwareConcurrency ?? 4,
    }));
  }, []);
  return ok;
}
