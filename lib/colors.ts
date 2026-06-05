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
