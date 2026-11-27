// Visual review: full-page screenshots of every route at desktop and mobile widths.
// Usage: node scripts/shots.mjs [baseUrl] [outDir]
import puppeteer from "puppeteer-core";
import fs from "node:fs";
const base = process.argv[2] || "http://localhost:4173";
const out = process.argv[3] || "/tmp/shots";
fs.mkdirSync(out, { recursive: true });
import path from "node:path";
const routes = ["/", "/work/", "/reliability-lab/", "/profile/", "/resume/", "/brand/",
  ...fs.readdirSync(path.resolve("out/work"), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => `/work/${d.name}/`)];
const browser = await puppeteer.launch({ executablePath: process.env.CHROME || "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const page = await browser.newPage();
page.on("pageerror", (e) => console.log("PAGE ERROR", e.message));
page.on("console", (m) => m.type() === "error" && console.log("CONSOLE", m.text()));
for (const [w, h, tag] of [[1440, 900, "d"], [390, 844, "m"]]) {
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 1 });
  for (const r of routes) {
    await page.goto(base + r, { waitUntil: "networkidle0" });
    await new Promise((res) => setTimeout(res, 2600));
    await page.evaluate(() => document.querySelectorAll(".reveal").forEach((e) => e.classList.add("is-in")));
    const name = `${tag}-${r.replace(/\//g, "_") || "home"}.png`;
    await page.screenshot({ path: `${out}/${name}`, fullPage: true });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (overflow > 0) console.log("H-OVERFLOW", tag, r, overflow);
  }
}
await browser.close();
console.log("done");
