import { Monogram } from "./Monogram";
import s from "./Emblem.module.css";

/** Gear outline for the blueprint layer: 18 trapezoid teeth, computed once. */
function gearPath(cx: number, cy: number, rRoot: number, rTip: number, teeth: number) {
  const pts: string[] = [];
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const seq: [number, number][] = [[a - step * 0.30, rRoot], [a - step * 0.17, rTip], [a + step * 0.17, rTip], [a + step * 0.30, rRoot]];
    for (const [ang, r] of seq) pts.push(`${(cx + r * Math.cos(ang)).toFixed(2)} ${(cy + r * Math.sin(ang)).toFixed(2)}`);
  }
  return `M${pts.join(" L")} Z`;
}
const GEAR = gearPath(50, 50, 39, 44, 18);

/** Faint mechanical drawing behind the mark: gear, pitch circle, bore, centrelines, dimension ticks. */
function Blueprint() {
  return (
    <svg className={s.bp} viewBox="0 0 100 100" aria-hidden focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="0.45">
        <path d={GEAR} />
        <circle cx="50" cy="50" r="33" strokeDasharray="5 1.4 0.8 1.4" />
        <circle cx="50" cy="50" r="27" />
        <circle cx="50" cy="50" r="6" />
        <path d="M2 50 H98 M50 2 V98" strokeDasharray="6 1.6 1 1.6" />
      </g>
      <g fill="none" stroke="currentColor" strokeWidth="0.35">
        <path d="M6 94 H94 M6 92 V96 M94 92 V96" />
        {Array.from({ length: 23 }, (_, i) => <path key={i} d={`M${6 + i * 4} 94 V${i % 5 === 0 ? 91.6 : 92.8}`} />)}
      </g>
    </svg>
  );
}

/** RF emblem tile: copper tile carrying Raynier's signature mark. */
export function Emblem({ size = "sm", label = "RF / ENGINEERED" }: { size?: "sm" | "lg"; label?: string }) {
  return (
    <span className={`${s.tile} ${size === "lg" ? s.lg : s.sm}`} role="img" aria-label={label}>
      {size === "lg" && <Blueprint />}
      <span className={s.mark}><Monogram size={size === "lg" ? 260 : 30} title="" weight={size === "lg" ? 3.6 : 4.6} /></span>
      {size === "lg" && <span className={s.shine} aria-hidden />}
    </span>
  );
}
