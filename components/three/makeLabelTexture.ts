import * as THREE from "three";
import { flavourColors, type FlavourKey } from "@/lib/colors";

/**
 * Generates a wrap-around can label as a THREE.CanvasTexture from a 2D canvas.
 * Premium aluminium-print look: deep navy field with a flavour-tinted vertical
 * band, a soft glow sweep, hairline accent rules, and a crisp NOVAHYDRO wordmark.
 * Runs in the browser (uses document.createElement) — call inside a component/effect.
 */
export function makeLabelTexture(flavour: FlavourKey, name: string): THREE.CanvasTexture {
  const w = 1024;
  const h = 512;
  const cv = document.createElement("canvas");
  cv.width = w;
  cv.height = h;
  const ctx = cv.getContext("2d")!;
  const c = flavourColors[flavour];

  // Base field: navy → flavour base → navy, so the seam (left/right edges) is dark
  // and the printed colour reads as a band wrapping the front of the can.
  const g = ctx.createLinearGradient(0, 0, w, 0);
  g.addColorStop(0, "#091324");
  g.addColorStop(0.32, "#0a1626");
  g.addColorStop(0.5, c.base);
  g.addColorStop(0.68, "#0a1626");
  g.addColorStop(1, "#091324");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // Subtle vertical sheen so the print catches light like real anodised aluminium.
  const sheen = ctx.createLinearGradient(0, 0, 0, h);
  sheen.addColorStop(0, "rgba(255,255,255,0.10)");
  sheen.addColorStop(0.5, "rgba(255,255,255,0)");
  sheen.addColorStop(1, "rgba(0,0,0,0.18)");
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, w, h);

  // Glow sweep rising from the base of the label.
  ctx.save();
  ctx.globalAlpha = 0.32;
  ctx.globalCompositeOperation = "lighter";
  const glow = ctx.createRadialGradient(w * 0.5, h * 1.05, h * 0.1, w * 0.5, h * 1.05, w * 0.7);
  glow.addColorStop(0, c.glow);
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();

  // Hairline accent rules above/below the wordmark.
  ctx.strokeStyle = c.accent;
  ctx.globalAlpha = 0.55;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(w * 0.5 - 230, h * 0.5 - 78);
  ctx.lineTo(w * 0.5 + 230, h * 0.5 - 78);
  ctx.moveTo(w * 0.5 - 200, h * 0.5 + 122);
  ctx.lineTo(w * 0.5 + 200, h * 0.5 + 122);
  ctx.stroke();
  ctx.globalAlpha = 1;

  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";

  // Wordmark with a tight aqua glow for that lit-product look.
  ctx.save();
  ctx.shadowColor = c.glow;
  ctx.shadowBlur = 24;
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 116px 'Inter', 'Helvetica Neue', Arial, sans-serif";
  ctx.fillText("NOVAHYDRO", w / 2, h / 2 + 6);
  ctx.restore();

  // Flavour name, letter-spaced caps.
  ctx.fillStyle = c.accent;
  ctx.font = "600 54px 'Inter', 'Helvetica Neue', Arial, sans-serif";
  const label = name.toUpperCase().split("").join(" ");
  ctx.fillText(label, w / 2, h / 2 + 96);

  // Small "ELECTROLYTE HYDRATION" caption.
  ctx.globalAlpha = 0.7;
  ctx.fillStyle = "#dfeaff";
  ctx.font = "500 26px 'Inter', 'Helvetica Neue', Arial, sans-serif";
  ctx.fillText("E L E C T R O L Y T E   H Y D R A T I O N", w / 2, h * 0.5 - 96);
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  // The label wraps the cylinder once; clamp so it doesn't repeat across the seam.
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}
