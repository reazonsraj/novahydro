// Throwaway visual-verification script.
// Launches headless Chromium with software WebGL (SwiftShader) so the R3F
// canvas actually renders, then captures key states of the NovaHydro site.
//
// Usage: node scripts/shoot.mjs
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const BASE = process.env.BASE_URL || "http://localhost:3000";
const OUT = "screenshots";
mkdirSync(OUT, { recursive: true });

const GL_ARGS = [
  "--use-gl=angle",
  "--use-angle=swiftshader",
  "--enable-unsafe-swiftshader",
  "--ignore-gpu-blocklist",
  "--enable-webgl",
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function wireLogs(page, tag) {
  page.on("console", (m) => {
    const t = m.type();
    if (t === "error" || t === "warning") console.log(`[${tag} console.${t}] ${m.text()}`);
  });
  page.on("pageerror", (e) => console.log(`[${tag} pageerror] ${e.message}`));
}

async function countCanvas(page) {
  return page.evaluate(() => document.querySelectorAll("canvas").length);
}
// Scroll the whole page in steps so every framer-motion whileInView reveal
// fires before a full-page screenshot (otherwise off-screen sections stay
// opacity:0 and capture as black).
async function scrollThrough(page) {
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 500) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await sleep(140);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await sleep(500);
}
async function noOverflow(page) {
  return page.evaluate(() => ({
    docW: document.documentElement.scrollWidth,
    winW: window.innerWidth,
    overflow: document.documentElement.scrollWidth - window.innerWidth,
  }));
}

const browser = await chromium.launch({ args: GL_ARGS });

try {
  // ---- Desktop, 3D enabled ----
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
  });
  const page = await ctx.newPage();
  wireLogs(page, "desktop");
  await page.goto(BASE, { waitUntil: "networkidle" });
  await sleep(3800); // let R3F mount + can spin + bloom settle

  const cv = await countCanvas(page);
  const of = await noOverflow(page);
  console.log(`[desktop] canvas count = ${cv}`);
  console.log(`[desktop] overflow = ${of.overflow}px (doc ${of.docW} / win ${of.winW})`);

  await page.screenshot({ path: `${OUT}/hero-desktop.png` });
  await scrollThrough(page); // trigger all whileInView reveals
  await page.evaluate(() => window.scrollTo(0, 0));
  await sleep(600);
  await page.screenshot({ path: `${OUT}/full-desktop.png`, fullPage: true });

  // Flavour hover
  await page.evaluate(() => document.querySelector("#flavours")?.scrollIntoView());
  await sleep(1200);
  const card = page.locator("#flavours .group").first();
  if ((await card.count()) > 0) {
    await card.hover();
    await sleep(1500);
    await page.locator("#flavours").screenshot({ path: `${OUT}/flavour-hover.png` }).catch(() => {});
  } else {
    console.log("[desktop] no .group card found; screenshotting #flavours");
    await page.locator("#flavours").screenshot({ path: `${OUT}/flavour-hover.png` }).catch(() => {});
  }

  // Add to cart -> drawer
  const addBtn = page.getByRole("button", { name: /add to cart/i }).first();
  if ((await addBtn.count()) > 0) {
    await addBtn.click();
    await sleep(1200);
    await page.screenshot({ path: `${OUT}/cart.png` });
    console.log("[desktop] clicked Add to Cart");
  } else {
    console.log("[desktop] no Add to Cart button found");
  }
  await ctx.close();

  // ---- Mobile, 3D state depends on gate ----
  const mctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  const mpage = await mctx.newPage();
  wireLogs(mpage, "mobile");
  await mpage.goto(BASE, { waitUntil: "networkidle" });
  await sleep(3000);
  const mof = await noOverflow(mpage);
  console.log(`[mobile] canvas count = ${await countCanvas(mpage)}`);
  console.log(`[mobile] overflow = ${mof.overflow}px (doc ${mof.docW} / win ${mof.winW})`);
  await mpage.screenshot({ path: `${OUT}/hero-mobile.png` });
  // Full-page mobile capture can be flaky on the headless-shell build; never
  // let it abort the rest of the run.
  await mpage
    .screenshot({ path: `${OUT}/full-mobile.png`, fullPage: true })
    .catch((e) => console.log(`[mobile] full-page screenshot skipped: ${e.message.split("\n")[0]}`));
  await mctx.close();

  // ---- Reduced motion -> gated CSS fallback, NO canvas ----
  const rctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
  });
  const rpage = await rctx.newPage();
  wireLogs(rpage, "fallback");
  await rpage.goto(BASE, { waitUntil: "networkidle" });
  await sleep(2500);
  const fcv = await countCanvas(rpage);
  console.log(`[fallback] canvas count = ${fcv} (expect 0)`);
  await rpage.screenshot({ path: `${OUT}/hero-fallback.png` });
  await rctx.close();

  console.log("DONE");
} finally {
  await browser.close();
}
