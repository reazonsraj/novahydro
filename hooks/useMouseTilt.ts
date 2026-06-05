"use client";

import { useEffect, useState } from "react";

/**
 * Pointer-driven tilt values in normalised device coords (-1..1 on each axis).
 * Consumed by the 3D <Can> (rotation tilt) and the CSS fallback (rotateX/Y).
 */
export function useMouseTilt() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      setTilt({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      });
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return tilt;
}
