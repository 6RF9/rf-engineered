import type { Metadata } from "next";
import { Monogram } from "@/components/Monogram";
import s from "./brand.module.css";

export const metadata: Metadata = {
  title: "Identity system",
  description: "The RF / ENGINEERED identity: monogram construction, lockups, colour and type.",
  robots: { index: false },
};

const ASSETS = [
  ["Primary monogram, dark", "/brand/rf-monogram-dark.svg"],
  ["Primary monogram, light", "/brand/rf-monogram-light.svg"],
  ["Monogram, transparent", "/brand/rf-monogram.svg"],
  ["Navigation mark / favicon", "/brand/rf-nav-mark.svg"],
  ["Horizontal lockup, dark", "/brand/rf-lockup-horizontal-dark.svg"],
  ["Horizontal lockup, light", "/brand/rf-lockup-horizontal-light.svg"],
  ["Monogram 512 px (PNG)", "/brand/rf-monogram-512.png"],
  ["Social sharing card 1200×630", "/og.png"],
  ["LinkedIn banner 1584×396", "/brand/linkedin-banner.png"],
];
const COLOURS = [
  ["Obsidian", "#0B0D10"], ["Deep graphite", "#15191E"], ["Titanium", "#7E8791"],
  ["Technical silver", "#C5C9CD"], ["Warm white", "#F3F1EC"], ["Engineered copper", "#D08A57"],
];

export default function Brand() {
  return (
    <div className="frame" style={{ paddingTop: "clamp(28px,5vw,64px)", paddingBottom: "clamp(48px,7vw,100px)" }}>
      <p className="label"><b>Appendix</b> — Identity system</p>
      <h1 className="h-section" style={{ marginBottom: 40 }}>RF / ENGINEERED</h1>
      <div className={s.hero}>
        <div className={s.construct}><Monogram size={360} showConstruction title="RF monogram with construction lines" /></div>
        <div className={s.notes}>
          <h2 className="h-sub">Construction</h2>
          <p>The mark is Raynier's own hand-drawn signature symbol, redrawn as a clean vector. The R is built as a triangle, its stem running down into a base bar like a datum line, with the leg crossing through and a small F set beside it.</p>
          <p>Drawn as a monoline on a 48-unit grid with round caps and joins, so it keeps the feel of a pen stroke and stays legible at 16 px. On the copper tile it is set in near-black.</p>
          <div className={s.sizes} aria-label="Monogram at small sizes">
            {[16, 24, 32, 48].map((n) => <span key={n}><Monogram size={n} title="" /><i>{n}px</i></span>)}
          </div>
        </div>
      </div>

      <h2 className={s.h}>Colour</h2>
      <ul className={s.colours}>
        {COLOURS.map(([n, h]) => (
          <li key={h}><span style={{ background: h }} /><b>{n}</b><code>{h}</code></li>
        ))}
      </ul>

      <h2 className={s.h}>Type</h2>
      <div className={s.type}>
        <p className={s.typeA}>Archivo <span>variable · wdth 62–125</span></p>
        <p className={s.typeM}>IBM Plex Mono — annotation, data, labels</p>
        <p className="mono-sm dim">Both open-source (SIL Open Font License), self-hosted via Fontsource.</p>
      </div>

      <h2 className={s.h}>Assets</h2>
      <ul className={s.assets}>
        {ASSETS.map(([n, href]) => (
          <li key={href}>
            <a href={href} download>
              <span className={s.thumb}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={href} alt="" loading="lazy" />
              </span>
              <span>{n}</span>
              <span className="mono-sm dim">{href.split(".").pop()?.toUpperCase()} ↓</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mono-sm dim" style={{ marginTop: 20 }}>The résumé uses the same monogram, typeface and copper rule. See the PDF on the profile page.</p>
    </div>
  );
}
