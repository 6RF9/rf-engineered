// Automated QA against the static build: internal link integrity, axe-core accessibility,
// console errors and horizontal overflow at 390 px. Usage: npm run build && node scripts/check.mjs
import puppeteer from "puppeteer-core";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const axeSrc = fs.readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
const base = process.env.BASE || "http://localhost:4173";
const OUT = path.resolve("out");
const routes = ["/", "/work/", "/reliability-lab/", "/profile/", "/resume/", "/brand/",
  ...fs.readdirSync(path.join(OUT, "work"), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => `/work/${d.name}/`)];
const exists = (href) => {
  const clean = decodeURIComponent(href.split("#")[0].split("?")[0]);
  if (!clean) return true;
  const p = path.join(OUT, clean);
  return fs.existsSync(p) && (fs.statSync(p).isFile() || fs.existsSync(path.join(p, "index.html")));
};
const browser = await puppeteer.launch({ executablePath: process.env.CHROME || "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const page = await browser.newPage();
let problems = 0;
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
for (const r of routes) {
  errors.length = 0;
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(base + r, { waitUntil: "networkidle0" });
  await page.evaluate(() => document.querySelectorAll(".reveal").forEach((e) => e.classList.add("is-in")));
  await new Promise((res) => setTimeout(res, 1200));
  const hrefs = await page.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href")));
  const broken = [...new Set(hrefs.filter((h) => h.startsWith("/") && !exists(h)))];
  await page.addScriptTag({ content: axeSrc });
  const axe = await page.evaluate(async () => {
    const res = await window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21aa", "best-practice"] });
    return res.violations.map((v) => `${v.impact} ${v.id} (${v.nodes.length}): ${v.nodes.slice(0, 2).map((n) => n.target.join(" ")).join(" | ")}`);
  });
  await page.setViewport({ width: 390, height: 844 });
  await new Promise((res) => setTimeout(res, 400));
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  const bad = broken.length || axe.length || errors.length || overflow > 0;
  if (bad) problems++;
  console.log(`${bad ? "✗" : "✓"} ${r}`);
  broken.forEach((b) => console.log("   broken link:", b));
  axe.forEach((a) => console.log("   axe:", a));
  errors.forEach((e) => console.log("   console:", e));
  if (overflow > 0) console.log("   mobile overflow:", overflow, "px");
}
await browser.close();
console.log(problems ? `\n${problems} route(s) with issues` : "\nAll routes clean");
process.exit(problems ? 1 : 0);
