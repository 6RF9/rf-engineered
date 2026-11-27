/**
 * Progressive cavity pump: general arrangement, half-section.
 * Illustrative schematic (not to scale) of the equipment class studied in the
 * ENN594-2 capstone. Pure SVG: no 3D runtime, so it loads instantly, scales
 * cleanly and degrades to a static drawing.
 *
 * Parts are <g> groups that translate from an exploded offset into alignment.
 */
import type { CSSProperties, ReactNode } from "react";
import type { Anchor, Degradation } from "@/content/failureModes";
import s from "./PumpDrawing.module.css";

export const VB = { w: 1200, h: 420 };
const CL = 210; // centreline

type PartId = "motor" | "reducer" | "coupling" | "bearing" | "seal" | "suction" | "stator" | "rotor" | "discharge";

const EXPLODE: Record<PartId, [number, number]> = {
  motor: [-34, -44],
  reducer: [-18, 56],
  coupling: [-6, -86],
  bearing: [0, 64],
  seal: [10, -96],
  suction: [20, 44],
  stator: [44, -78],
  rotor: [26, 104],
  discharge: [64, -34],
};
const ORDER: PartId[] = ["discharge", "stator", "rotor", "suction", "seal", "bearing", "coupling", "reducer", "motor"];

/** Anchor coordinates in drawing units, used for hotspots and overlays. */
export const ANCHORS: Record<Exclude<Anchor, "system">, { x: number; y: number; part: PartId }> = {
  motor: { x: 125, y: CL, part: "motor" },
  reducer: { x: 294, y: CL, part: "reducer" },
  coupling: { x: 392, y: 160, part: "coupling" },
  bearing: { x: 440, y: 150, part: "bearing" },
  seal: { x: 578, y: 150, part: "seal" },
  shaft: { x: 660, y: CL, part: "suction" },
  suction: { x: 657, y: 118, part: "suction" },
  rotor: { x: 860, y: CL, part: "rotor" },
  stator: { x: 790, y: 168, part: "stator" },
  "stator-discharge": { x: 1010, y: 252, part: "stator" },
};

function rotorPath(x0 = 734, x1 = 1046, amp = 14, period = 80) {
  let d = "";
  for (let x = x0; x <= x1; x += 4) {
    const y = CL + amp * Math.sin((2 * Math.PI * (x - x0)) / period);
    d += `${x === x0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(2)} `;
  }
  return d.trim();
}
const ROTOR_D = rotorPath();

function Part({ id, assembled, index, hot, children }: { id: PartId; assembled: boolean; index: number; hot?: boolean; children: ReactNode }) {
  const [dx, dy] = EXPLODE[id];
  const style = {
    transform: assembled ? "translate(0px, 0px)" : `translate(${dx}px, ${dy}px)`,
    transitionDelay: assembled ? `${index * 85}ms` : `${(ORDER.length - index) * 40}ms`,
  } as CSSProperties;
  return (
    <g className={`${s.part} ${hot ? s.hot : ""}`} style={style} data-part={id}>
      {children}
    </g>
  );
}

export const BALLOONS: { n: string; label: string; bx: number; by: number; tx: number; ty: number }[] = [
  { n: "01", label: "Drive motor · VFD", bx: 125, by: 54, tx: 125, ty: 112 },
  { n: "02", label: "Gear reducer", bx: 294, by: 368, tx: 294, ty: 295 },
  { n: "03", label: "Coupling", bx: 392, by: 54, tx: 392, ty: 178 },
  { n: "04", label: "Bearing frame", bx: 486, by: 368, tx: 486, ty: 260 },
  { n: "05", label: "Mechanical seal", bx: 578, by: 54, tx: 578, ty: 172 },
  { n: "06", label: "Suction housing", bx: 690, by: 368, tx: 690, ty: 275 },
  { n: "07", label: "Rotor", bx: 892, by: 368, tx: 892, ty: 224 },
  { n: "08", label: "Stator · elastomer", bx: 800, by: 54, tx: 800, ty: 160 },
  { n: "09", label: "Discharge", bx: 1100, by: 54, tx: 1100, ty: 160 },
];

export interface PumpDrawingProps {
  assembled: boolean;
  balloons?: boolean;
  highlight?: Anchor | null;
  degradation?: Degradation | null;
  className?: string;
  title?: string;
}

export function PumpDrawing({ assembled, balloons = false, highlight = null, degradation = null, className = "", title = "Progressive cavity pump, general arrangement in half-section" }: PumpDrawingProps) {
  const hotPart = highlight && highlight !== "system" ? ANCHORS[highlight].part : null;
  const i = (id: PartId) => ORDER.indexOf(id);
  const isSystem = highlight === "system";

  return (
    <svg viewBox={`0 0 ${VB.w} ${VB.h}`} className={`${s.svg} ${isSystem ? s.system : ""} ${className}`} role="img" aria-label={title} data-assembled={assembled}>
      <defs>
        <pattern id="hatch-steel" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="7" stroke="currentColor" strokeWidth="1" opacity="0.55" />
        </pattern>
        <pattern id="hatch-elast" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="0.9" fill="currentColor" opacity="0.55" />
        </pattern>
        <pattern id="hatch-hot" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
          <line x1="0" y1="0" x2="0" y2="5" stroke="var(--sig)" strokeWidth="1.4" />
        </pattern>
      </defs>

      {/* frame ticks */}
      <g className={s.thin}>
        {Array.from({ length: 25 }).map((_, k) => (
          <line key={k} x1={k * 50} y1={0} x2={k * 50} y2={k % 2 ? 5 : 10} />
        ))}
      </g>

      {/* baseplate */}
      <g className={s.base}>
        <rect x="30" y="300" width="1140" height="10" />
        <line x1="30" y1="316" x2="1170" y2="316" className={s.thin} />
      </g>

      {/* ---------- parts ---------- */}
      <Part id="motor" assembled={assembled} index={i("motor")} hot={hotPart === "motor"}>
        <path d="M40 140 Q30 140 30 152 V268 Q30 280 40 280 Z" />
        <rect x="40" y="135" width="170" height="150" />
        {Array.from({ length: 10 }).map((_, k) => (
          <line key={k} x1={56 + k * 15} y1="141" x2={56 + k * 15} y2="279" className={s.thin} />
        ))}
        <rect x="100" y="112" width="50" height="23" />
        <rect x="55" y="285" width="30" height="15" />
        <rect x="165" y="285" width="30" height="15" />
        <rect x="210" y="204" width="28" height="12" />
      </Part>

      <Part id="reducer" assembled={assembled} index={i("reducer")} hot={hotPart === "reducer"}>
        <rect x="238" y="125" width="112" height="175" />
        <circle cx="294" cy="178" r="26" className={s.hidden} />
        <circle cx="294" cy="238" r="40" className={s.hidden} />
        <rect x="350" y="204" width="22" height="12" />
      </Part>

      <Part id="coupling" assembled={assembled} index={i("coupling")} hot={hotPart === "coupling"}>
        <rect x="372" y="180" width="18" height="60" />
        <rect x="394" y="180" width="18" height="60" />
        <path d="M390 186 L394 192 L390 198 L394 204 L390 210 L394 216 L390 222 L394 228 L390 234" className={s.thin} />
        {degradation === "twist" && (
          <g className={s.deg}>
            <path d="M374 186 L410 234 M374 204 L398 236 M386 182 L410 214" />
          </g>
        )}
      </Part>

      <Part id="bearing" assembled={assembled} index={i("bearing")} hot={hotPart === "bearing"}>
        <rect x="412" y="160" width="148" height="100" />
        <rect x="412" y="204" width="188" height="12" fill="url(#hatch-steel)" />
        {[430, 528].map((bx) => (
          <g key={bx}>
            <rect x={bx} y="172" width="22" height="30" />
            <circle cx={bx + 11} cy="187" r="7" />
            <rect x={bx} y="218" width="22" height="30" />
            <circle cx={bx + 11} cy="233" r="7" />
          </g>
        ))}
        {degradation === "spall" && (
          <g className={s.deg}>
            <path d="M434 180 l4 3 l-2 4 l5 2 M446 192 l-3 3 l3 2" />
            <path d="M532 226 l4 3 l-2 4 l5 2 M544 240 l-3 3 l3 2" />
          </g>
        )}
      </Part>

      <Part id="seal" assembled={assembled} index={i("seal")} hot={hotPart === "seal"}>
        <rect x="560" y="172" width="36" height="76" />
        <line x1="574" y1="172" x2="574" y2="204" />
        <line x1="580" y1="172" x2="580" y2="204" />
        <line x1="574" y1="216" x2="574" y2="248" />
        <line x1="580" y1="216" x2="580" y2="248" />
        {degradation === "leak" && (
          <g className={`${s.deg} ${s.drip}`}>
            {[566, 578, 590].map((x, k) => (
              <path key={x} style={{ animationDelay: `${k * 0.45}s` }} d={`M${x} 256 q-4 7 0 10 q4 -3 0 -10 Z`} />
            ))}
          </g>
        )}
      </Part>

      <Part id="suction" assembled={assembled} index={i("suction")} hot={hotPart === "suction"}>
        <rect x="596" y="145" width="124" height="130" />
        <rect x="628" y="94" width="58" height="51" />
        <rect x="618" y="82" width="78" height="12" />
        <line x1="600" y1="210" x2="720" y2="210" className={s.hidden} />
        <rect x="600" y="205" width="120" height="10" fill="url(#hatch-steel)" />
        <path d="M628 145 l4 -4 l4 4 l4 -4 l4 4 l4 -4 l4 4 l4 -4 l4 4 l4 -4 l4 4 l4 -4 l4 4 l4 -4 l4 4" className={s.thin} />
        {degradation === "crack" && (
          <g className={s.deg}>
            <path d="M640 146 l6 -8 l4 6 l7 -9 l5 7" strokeWidth="2" />
          </g>
        )}
        {degradation === "pitting" && (
          <g className={s.degFill}>
            {[612, 626, 641, 655, 668, 684, 699, 711].map((x, k) => (
              <circle key={x} cx={x} cy={k % 2 ? 207 : 213} r={k % 3 ? 1.6 : 2.4} />
            ))}
          </g>
        )}
      </Part>

      <Part id="rotor" assembled={assembled} index={i("rotor")} hot={hotPart === "rotor"}>
        <g className={degradation === "offset" ? s.offset : undefined}>
          <path d={ROTOR_D} className={s.rotorOuter} />
          <path d={ROTOR_D} className={s.rotorInner} />
          <path d={ROTOR_D} className={s.rotorCore} />
        </g>
      </Part>

      <Part id="stator" assembled={assembled} index={i("stator")} hot={hotPart === "stator"}>
        {/* tube walls (steel) */}
        <rect x="724" y="158" width="332" height="9" fill="url(#hatch-steel)" />
        <rect x="724" y="253" width="332" height="9" fill="url(#hatch-steel)" />
        {/* elastomer liner */}
        <rect x="724" y="167" width="332" height="12" fill={degradation === "heat" ? "url(#hatch-hot)" : "url(#hatch-elast)"} />
        <rect x="724" y="241" width="332" height="12" fill={degradation === "heat" ? "url(#hatch-hot)" : "url(#hatch-elast)"} />
        <rect x="724" y="158" width="332" height="104" className={s.outline} />
        <line x1="724" y1="179" x2="1056" y2="179" className={s.thin} />
        <line x1="724" y1="241" x2="1056" y2="241" className={s.thin} />
        <rect x="714" y="146" width="10" height="128" />
        <rect x="1056" y="146" width="10" height="128" />
        {degradation === "heat" && (
          <g className={`${s.deg} ${s.shimmer}`}>
            {[0, 1, 2].map((k) => (
              <path key={k} d={`M${760 + k * 90} 146 q8 -8 0 -16 q-8 -8 0 -16 q8 -8 0 -16`} />
            ))}
          </g>
        )}
        {degradation === "wear" && (
          <g className={s.deg}>
            <path d="M930 241 l6 4 l5 -3 l7 5 l6 -4 l8 5 l6 -3 l7 4 l8 -5 l7 5 l9 -3 l6 4 l8 -4 l6 3 l7 -3 l8 4 l6 -3 l7 3 l6 -3" strokeWidth="1.8" />
            <path d="M930 179 l6 -4 l5 3 l7 -5 l6 4 l8 -5 l6 3 l7 -4 l8 5 l7 -5 l9 3 l6 -4 l8 4 l6 -3 l7 3 l8 -4 l6 3 l7 -3 l6 3" strokeWidth="1.8" />
          </g>
        )}
      </Part>

      <Part id="discharge" assembled={assembled} index={i("discharge")} hot={hotPart === "discharge"}>
        <rect x="1066" y="160" width="58" height="100" />
        <rect x="1124" y="186" width="36" height="48" />
        <rect x="1160" y="174" width="10" height="72" />
      </Part>

      {/* centreline — static datum the parts align to */}
      <line x1="8" y1={CL} x2="1192" y2={CL} className={s.centre} />
      <text x="1192" y={CL - 8} className={s.tiny} textAnchor="end">℄</text>

      {/* overall dimension */}
      <g className={`${s.dim} ${assembled ? s.dimOn : ""}`}>
        <line x1="30" y1="336" x2="1170" y2="336" />
        <line x1="30" y1="328" x2="30" y2="344" />
        <line x1="1170" y1="328" x2="1170" y2="344" />
        <text x="1170" y="354" textAnchor="end" className={s.tiny}>GA · NOT TO SCALE</text>
      </g>

      {balloons && (
        <g className={`${s.balloons} ${assembled ? s.balloonsOn : ""}`} aria-hidden>
          {BALLOONS.map((b, k) => (
            <g key={b.n} style={{ transitionDelay: `${1200 + k * 70}ms` }}>
              <line x1={b.bx} y1={b.by > 200 ? b.by - 13 : b.by + 13} x2={b.tx} y2={b.ty} />
              <circle cx={b.tx} cy={b.ty} r="2.5" className={s.dot} />
              <circle cx={b.bx} cy={b.by} r="13" />
              <text x={b.bx} y={b.by + 4} textAnchor="middle" className={s.bn}>{b.n}</text>
              <text x={b.bx + 20} y={b.by + 4} className={`${s.bl} pump-balloon-label`}>{b.label}</text>
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}
