// Generates the large project showcase images from each case study's own
// evidence figure (redrawn report data). Run after `npm run build` with the site served:
//   npx serve out -l 4173 & node scripts/showcase.mjs
import puppeteer from "puppeteer-core";
const base = process.env.BASE || "http://localhost:4173";
const pick = {
  
  "hvac-system-design": "#analysis figure",
  "solar-pv-inverter-reliability": "#analysis figure",
  
  "pickanjinnie-air-quality-assessment": "#analysis figure",
  
  
};
const b = await puppeteer.launch({ executablePath: process.env.CHROME || "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const p = await b.newPage();
await p.setViewport({ width: 1200, height: 900, deviceScaleFactor: 2 });
for (const [slug, sel] of Object.entries(pick)) {
  await p.goto(`${base}/work/${slug}/`, { waitUntil: "networkidle0" });
  await p.evaluate(() => { document.querySelectorAll(".reveal").forEach((e) => e.classList.add("is-in")); document.querySelectorAll("header[data-site-header]").forEach((h) => (h.style.display = "none")); });
  await new Promise((r) => setTimeout(r, 600));
  const el = await p.$(sel);
  await el.evaluate((n) => { const cap = n.querySelector("figcaption"); if (cap) cap.style.display = "none"; n.style.padding = "28px"; n.classList.add("light"); n.style.background = "#ffffff"; n.style.setProperty("--bg", "#ffffff"); });
  await el.screenshot({ path: `public/showcase/${slug}.png` });
  console.log("shot", slug);
}
await b.close();
