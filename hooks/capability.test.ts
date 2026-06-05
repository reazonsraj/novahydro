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
  it("false on a phone even with many cores (avoids 6 WebGL contexts)", () => {
    expect(shouldRender3D({ reducedMotion: false, webgl: true, width: 390, cores: 8 })).toBe(false);
  });
  it("false on a wide viewport with very low cores", () => {
    expect(shouldRender3D({ reducedMotion: false, webgl: true, width: 1440, cores: 2 })).toBe(false);
  });
  it("true on capable desktop", () => {
    expect(shouldRender3D({ reducedMotion: false, webgl: true, width: 1440, cores: 8 })).toBe(true);
  });
  it("true on capable large tablet", () => {
    expect(shouldRender3D({ reducedMotion: false, webgl: true, width: 1024, cores: 6 })).toBe(true);
  });
});
