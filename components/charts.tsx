/**
 * Technical charts and diagrams. Pure SVG/HTML, data passed in from /content.
 * Nothing here contains numbers that are not in the content files.
 */
import { rankedModes, AGGREGATE } from "@/content/failureModes";
import c from "./charts.module.css";

/* ---------- FMECA ranking (Pareto) ---------- */
export function RpnPareto({ max = 250 }: { max?: number }) {
  return (
    <figure className={c.fig}>
      <div className={c.pareto} role="table" aria-label="Failure modes ranked by pre-mitigation RPN">
        <div role="row" className={`${c.pRow} ${c.pHead}`}>
          <span role="columnheader">Rank</span><span role="columnheader">Failure mode</span>
          <span role="columnheader" className={c.axis}>
            {[0, 50, 100, 150, 200, 250].map((t) => <i key={t} style={{ left: `${(t / max) * 100}%` }}>{t}</i>)}
          </span>
          <span role="columnheader">RPN</span>
        </div>
        {rankedModes.map((m, k) => (
          <div role="row" key={m.code} className={c.pRow}>
            <span role="cell" className={c.rank}>{String(k + 1).padStart(2, "0")}</span>
            <span role="cell" className={c.name}><b>{m.code}</b> {m.title}{m.severityNote && <em className={c.sev}>S = 9</em>}</span>
            <span role="cell" className={c.track} aria-hidden>
              <span className={c.bar} style={{ width: `${(m.rpn / max) * 100}%`, transitionDelay: `${k * 60}ms` }} />
              {m.postRpn !== undefined && <span className={c.post} style={{ width: `${(m.postRpn / max) * 100}%` }} />}
            </span>
            <span role="cell" className={c.val}>{m.rpn}{m.postRpn !== undefined && <small> → {m.postRpn}</small>}</span>
          </div>
        ))}
      </div>
      <figcaption className={c.cap}>
        Fig. — Pre-mitigation RPN (bar) and post-mitigation RPN (inner copper bar) for all ten modes, ENN594-2 final report Tables 4.1 and 4.4. FM-07 is flagged for severity 9.
      </figcaption>
    </figure>
  );
}

/* ---------- aggregate before / after ---------- */
export function AggregateBars() {
  const { pre, post, reductionPct } = AGGREGATE;
  return (
    <figure className={c.fig}>
      <div className={c.agg}>
        <div className={c.aggRow}>
          <span className={c.aggK}>Pre-mitigation</span>
          <span className={c.aggTrack}><span className={c.aggBar} style={{ width: "100%" }} /></span>
          <span className={c.aggV}>{pre.toLocaleString("en-AU")}</span>
        </div>
        <div className={c.aggRow}>
          <span className={c.aggK}>Post-mitigation</span>
          <span className={c.aggTrack}><span className={`${c.aggBar} ${c.aggPost}`} style={{ width: `${(post / pre) * 100}%` }} /></span>
          <span className={c.aggV}>{post.toLocaleString("en-AU")}</span>
        </div>
        <div className={c.aggDelta}><b>−{reductionPct}%</b><span>change in aggregate RPN</span></div>
      </div>
      <figcaption className={c.cap}>Fig. — Aggregate RPN across all ten failure modes. Analytical reduction from the assessment, not a measured change in field failure rates.</figcaption>
    </figure>
  );
}

/* ---------- methodology flow ---------- */
const FLOW = [
  ["Context", "Failure cost, downtime and opportunity"],
  ["SWOT", "Strategic context per ISO 31000"],
  ["Rubric", "S, O, D scales calibrated to PCP and API 676/682"],
  ["FMECA", "10 modes · RPN = S × O × D · bands · S ≥ 9 mandatory"],
  ["Integrate", "Link SWOT dimensions to ranked modes"],
  ["Treat", "Mitigations, re-scored residual RPN"],
  ["Trace", "API 676/682 and ISO 31000 mapping"],
  ["Benchmark", "Against four published studies"],
];
export function MethodFlow() {
  return (
    <figure className={c.fig}>
      <ol className={c.flow}>
        {FLOW.map(([k, v], i) => (
          <li key={k}><span className={c.flowN}>{String(i + 1).padStart(2, "0")}</span><b>{k}</b><span>{v}</span></li>
        ))}
      </ol>
      <figcaption className={c.cap}>Fig. — The eight-stage method (report Table 3.1), with continuous review under ISO 31000 §6.6 feeding back to stage 1.</figcaption>
    </figure>
  );
}

/* ---------- standards relationship ---------- */
export function StandardsMap() {
  return (
    <figure className={c.fig}>
      <div className={c.std}>
        <div className={c.stdCol}>
          <h3>Framework — how risk is managed</h3>
          <div className={c.stdBox}><b>ISO 31000:2018</b><span>Principles and process: context, identification, analysis, evaluation, treatment, monitoring.</span></div>
        </div>
        <div className={c.stdArrow} aria-hidden>→</div>
        <div className={c.stdCol}>
          <h3>Techniques — how it is assessed</h3>
          <div className={c.stdBox}><b>IEC 31010:2019</b><span>Guidance on choosing assessment techniques for each step.</span></div>
          <div className={c.stdBox}><b>IEC 60812:2018</b><span>The FMEA / FMECA method itself.</span></div>
          <div className={c.stdBox}><b>AIAG & VDA (2019)</b><span>FMEA practice, including Action Priority.</span></div>
        </div>
        <div className={c.stdArrow} aria-hidden>→</div>
        <div className={c.stdCol}>
          <h3>Requirements — what the equipment must meet</h3>
          <div className={c.stdBox}><b>API 676</b><span>Rotary positive displacement pumps: design, materials, testing.</span></div>
          <div className={c.stdBox}><b>API 682</b><span>Shaft sealing systems: seal category, qualification and flush plans.</span></div>
          <div className={c.stdBox}><b>NACE MR0175 / ISO 15156</b><span>Materials for H₂S (sour) service.</span></div>
        </div>
      </div>
      <figcaption className={c.cap}>Fig. — The standards do different jobs. ISO 31000 frames the process, IEC 31010 and IEC 60812 supply the technique, and the API and NACE documents set the requirements mitigations are checked against.</figcaption>
    </figure>
  );
}

/* ---------- decision framework ---------- */
export function DecisionFramework() {
  return (
    <figure className={c.fig}>
      <div className={c.dec}>
        <div className={c.decBox}>Score S, O, D<br /><small>per failure mode</small></div>
        <div className={c.decLine} aria-hidden />
        <div className={`${c.decBox} ${c.decQ}`}>Severity critical?<br /><small>e.g. FM-07, S = 9</small></div>
        <div className={c.decSplit}>
          <div><span className={c.decTag}>Yes</span><div className={`${c.decBox} ${c.decHot}`}>Mandatory action<br /><small>regardless of RPN</small></div></div>
          <div><span className={c.decTag}>No</span><div className={c.decBox}>Prioritise by RPN<br /><small>highest first</small></div></div>
        </div>
        <div className={c.decLine} aria-hidden />
        <div className={c.decBox}>Mitigate → re-score<br /><small>check against API / NACE</small></div>
      </div>
      <figcaption className={c.cap}>Fig. — How prioritisation decisions were made. RPN orders the work, and severity can override it.</figcaption>
    </figure>
  );
}

/* ---------- conceptual risk matrix (method illustration only) ---------- */
export function ConceptRiskMatrix({ caption }: { caption: string }) {
  const n = 5;
  return (
    <figure className={c.fig}>
      <div className={c.matrixWrap}>
        <span className={c.mY}>Consequence →</span>
        <div className={c.matrix} aria-hidden>
          {Array.from({ length: n * n }).map((_, i) => {
            const row = n - Math.floor(i / n), col = (i % n) + 1, score = row * col;
            const band = score >= 15 ? c.b4 : score >= 8 ? c.b3 : score >= 4 ? c.b2 : c.b1;
            return <span key={i} className={band} />;
          })}
        </div>
        <span className={c.mX}>Likelihood →</span>
      </div>
      <figcaption className={c.cap}>{caption}</figcaption>
    </figure>
  );
}

/* ---------- DMAIC ---------- */
function Dumbbell({ label, a, b, min, max, unit, better }: { label: string; a: number; b: number; min: number; max: number; unit: string; better: "down" | "up" }) {
  const x = (v: number) => `${((v - min) / (max - min)) * 100}%`;
  return (
    <div className={c.db}>
      <span className={c.dbK}>{label}<small>{better === "down" ? "lower is better" : "higher is better"}</small></span>
      <span className={c.dbTrack}>
        <span className={c.dbSeg} style={{ left: x(Math.min(a, b)), width: `calc(${x(Math.max(a, b))} - ${x(Math.min(a, b))})` }} />
        <span className={c.dbA} style={{ left: x(a) }}><i>{a}{unit}</i></span>
        <span className={c.dbB} style={{ left: x(b) }}><i>{b}{unit}</i></span>
        <span className={c.dbMin}>{min}{unit}</span><span className={c.dbMax}>{max}{unit}</span>
      </span>
    </div>
  );
}
export function DmaicCharts() {
  const max = 1.6, x = (v: number) => `${(v / max) * 100}%`;
  return (
    <figure className={c.fig}>
      <Dumbbell label="Defect rate" a={13.2} b={10.3} min={8} max={15} unit="%" better="down" />
      <Dumbbell label="First-pass yield" a={86.8} b={89.7} min={84} max={92} unit="%" better="up" />
      <div className={c.cpk}>
        <span className={c.dbK}>Process capability</span>
        <div className={c.cpkScale}>
          <span className={c.cpkFail} style={{ width: x(1.0) }}><i>not capable</i></span>
          <span className={c.cpkMarg} style={{ left: x(1.0), width: `calc(${x(1.33)} - ${x(1.0)})` }}><i>marginal</i></span>
          <span className={c.cpkOk} style={{ left: x(1.33), right: 0 }}><i>capable</i></span>
          {[
            { v: 0.57, t: "Cpk initial 0.57", cls: c.mA },
            { v: 0.98, t: "Cpk pilot 0.98", cls: c.mB },
            { v: 1.19, t: "Cp pilot 1.19", cls: c.mC },
          ].map((m) => (
            <span key={m.t} className={`${c.cpkMark} ${m.cls}`} style={{ left: x(m.v) }}><i>{m.t}</i></span>
          ))}
          <span className={c.cpkBench} style={{ left: x(1.33) }}><i>1.33 benchmark</i></span>
        </div>
        <div className={c.cpkTicks}>{[0, 0.4, 0.8, 1.2, 1.6].map((t) => <i key={t} style={{ left: x(t) }}>{t.toFixed(1)}</i>)}</div>
      </div>
      <figcaption className={c.cap}>Fig. — Headline KPIs, ENN515 report (simulated production data). The gap between pilot Cp (1.19) and Cpk (0.98) shows the mean is still off target.</figcaption>
    </figure>
  );
}

/* ---------- welded connection ---------- */
export function WeldDiagram() {
  return (
    <figure className={c.fig}>
      <div className={c.two}>
        <svg viewBox="0 0 420 340" className={c.svg} role="img" aria-label="Sketch of the welded connection: slanted support arm welded to an upright post with a two-sided fillet weld; user force 1,020 N">
          <defs>
            <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="currentColor" /></marker>
          </defs>
          <g className={c.ln}>
            <rect x="70" y="20" width="44" height="300" />
            <path d="M114 150 L330 70 L344 106 L114 192 Z" />
            <path d="M114 150 l-0 -16 l16 16 Z" className={c.weld} />
            <path d="M114 192 l0 16 l16 -16 Z" className={c.weld} />
            <line x1="322" y1="160" x2="322" y2="98" markerEnd="url(#arr)" className={c.force} />
          </g>
          <text x="330" y="182" className={c.t}>F = 1,020 N</text>
          <text x="330" y="196" className={c.tDim}>≈ 104 kg user</text>
          <g className={c.dimL}>
            <line x1="40" y1="134" x2="40" y2="208" /><line x1="34" y1="134" x2="46" y2="134" /><line x1="34" y1="208" x2="46" y2="208" />
          </g>
          <text x="20" y="176" className={c.tDim} transform="rotate(-90 20 176)">weld zone</text>
          <text x="140" y="236" className={c.t}>Two-sided 45° fillet</text>
          <text x="140" y="252" className={c.tDim}>leg 5 mm · L_eff 120 mm · ASTM A36</text>
          <text x="76" y="334" className={c.tDim}>Upright post</text>
          <text x="210" y="62" className={c.tDim}>Slanted support arm</text>
        </svg>
        <ol className={c.chain}>
          {[
            ["Free-body diagram", "Load path from handle to weld"],
            ["Hand calculations", "Throat shear, bending, axial → von Mises"],
            ["Load scenarios", "Static · eccentric · fatigue"],
            ["Fatigue", "S–N curve with Goodman criterion"],
            ["ANSYS Workbench", "Mesh, boundary conditions, von Mises, fatigue FoS"],
            ["Compare", "Analytical vs FEA, against FoS 1.5"],
          ].map(([k, v], i) => (
            <li key={k}><span className={c.flowN}>{String(i + 1).padStart(2, "0")}</span><b>{k}</b><span>{v}</span></li>
          ))}
        </ol>
      </div>
      <figcaption className={c.cap}>Fig. — Connection sketch (illustrative, not to scale) and analysis chain, EGB316.</figcaption>
    </figure>
  );
}

/* ---------- green ammonia process ---------- */
export function AmmoniaFlow() {
  const dev = (x: number, y: number, n: string) => (
    <g><circle cx={x} cy={y} r="11" className={c.devDot} /><text x={x} y={y + 4} textAnchor="middle" className={c.devN}>{n}</text></g>
  );
  return (
    <figure className={c.fig}>
      <svg viewBox="0 0 980 360" className={c.svg} role="img" aria-label="Process flow: green electricity powers an electrolyser producing hydrogen and oxygen; hydrogen and nitrogen feed a 500 litre shell-and-tube reactor heated by 1,200 kPag steam; liquid ammonia goes to a 10,000 litre refrigerated tank; oxygen goes to the existing plant or a vent.">
        <defs>
          <marker id="fa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="currentColor" /></marker>
        </defs>
        <g className={c.ln}>
          <rect x="20" y="140" width="130" height="70" /><rect x="220" y="120" width="150" height="110" />
          <rect x="470" y="120" width="170" height="110" rx="40" /><rect x="740" y="130" width="200" height="90" rx="45" />
          <rect x="230" y="20" width="130" height="50" /><rect x="470" y="290" width="170" height="50" />
          <line x1="150" y1="175" x2="220" y2="175" markerEnd="url(#fa)" />
          <line x1="370" y1="160" x2="470" y2="160" markerEnd="url(#fa)" />
          <path d="M295 120 V70" markerEnd="url(#fa)" />
          <path d="M420 250 H520 V230" markerEnd="url(#fa)" />
          <path d="M555 290 V230" markerEnd="url(#fa)" />
          <line x1="640" y1="175" x2="740" y2="175" markerEnd="url(#fa)" />
        </g>
        <text x="85" y="172" textAnchor="middle" className={c.t}>Green power</text>
        <text x="85" y="188" textAnchor="middle" className={c.tDim}>electricity</text>
        <text x="295" y="166" textAnchor="middle" className={c.t}>Electrolyser</text>
        <text x="295" y="182" textAnchor="middle" className={c.tDim}>atmospheric water</text>
        <text x="295" y="50" textAnchor="middle" className={c.t}>O₂ → existing plant</text>
        <text x="295" y="64" textAnchor="middle" className={c.tDim}>or flexible vent</text>
        <text x="420" y="152" textAnchor="middle" className={c.tDim}>H₂</text>
        <text x="410" y="268" className={c.tDim}>N₂ feed</text>
        <text x="555" y="166" textAnchor="middle" className={c.t}>NH₃ reactor</text>
        <text x="555" y="182" textAnchor="middle" className={c.tDim}>500 L shell-and-tube</text>
        <text x="555" y="196" textAnchor="middle" className={c.tDim}>~200 kPag · 120 °C</text>
        <text x="555" y="320" textAnchor="middle" className={c.t}>Steam 1,200 kPag</text>
        <text x="690" y="166" textAnchor="middle" className={c.tDim}>liquid NH₃</text>
        <text x="840" y="172" textAnchor="middle" className={c.t}>Refrigerated tank</text>
        <text x="840" y="188" textAnchor="middle" className={c.tDim}>10,000 L</text>
        {dev(420, 175, "1")}{dev(330, 100, "2")}{dev(470, 250, "3")}{dev(625, 130, "4")}
        {dev(590, 290, "5")}{dev(900, 140, "6")}{dev(780, 220, "7")}{dev(940, 210, "8")}
      </svg>
      <ol className={c.devList}>
        {["Hydrogen escape", "Oxygen backflow", "Gas-ratio error", "Reactor overpressure", "Loss of steam temperature control", "Ammonia tank overflow > 90%", "Refrigeration failure", "Ammonia vapour release"].map((d, i) => (
          <li key={d}><span>{i + 1}</span>{d}</li>
        ))}
      </ol>
      <figcaption className={c.cap}>Fig. — Simplified process flow with the HAZOP deviations marked at the nodes they arise in. Redrawn for the web from the ENN532 concept. The study P&ID was prepared to BS EN ISO 10628.</figcaption>
    </figure>
  );
}

/* ---------- solar PV system ---------- */
export function PvSystem() {
  return (
    <figure className={c.fig}>
      <svg viewBox="0 0 980 250" className={c.svg} role="img" aria-label="Solar PV system: PV array strings to combiner boxes to inverters, highlighted as critical assets, to transformer and grid.">
        <defs>
          <marker id="pa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="currentColor" /></marker>
        </defs>
        <g className={c.ln}>
          {[0, 1, 2].map((r) => [0, 1, 2, 3].map((k) => <rect key={`${r}${k}`} x={20 + k * 34} y={50 + r * 44} width="28" height="36" />))}
          <rect x="230" y="80" width="110" height="80" />
          <rect x="430" y="70" width="150" height="100" className={c.hotBox} />
          <rect x="670" y="80" width="110" height="80" />
          <line x1="160" y1="120" x2="230" y2="120" markerEnd="url(#pa)" />
          <line x1="340" y1="120" x2="430" y2="120" markerEnd="url(#pa)" />
          <line x1="580" y1="120" x2="670" y2="120" markerEnd="url(#pa)" />
          <line x1="780" y1="120" x2="870" y2="120" markerEnd="url(#pa)" />
        </g>
        <text x="88" y="200" textAnchor="middle" className={c.t}>PV array</text>
        <text x="88" y="216" textAnchor="middle" className={c.tDim}>strings · DC</text>
        <text x="285" y="124" textAnchor="middle" className={c.t}>Combiner</text>
        <text x="505" y="114" textAnchor="middle" className={c.t}>Inverters</text>
        <text x="505" y="132" textAnchor="middle" className={c.tHot}>critical asset</text>
        <text x="725" y="124" textAnchor="middle" className={c.t}>Transformer</text>
        <text x="925" y="124" textAnchor="middle" className={c.t}>Grid</text>
        <text x="505" y="200" textAnchor="middle" className={c.tDim}>DC → AC conversion: an outage takes its share of output offline at once</text>
      </svg>
      <figcaption className={c.cap}>Fig. — Simplified 5 MW system boundary used in the study (illustrative).</figcaption>
    </figure>
  );
}

/* ---------- small identity glyph per project (work index artwork) ---------- */
export function ProjectGlyph({ kind }: { kind: string }) {
  const common = { viewBox: "0 0 240 160", className: c.glyph, "aria-hidden": true } as const;
  if (kind === "pcp") {
    let d = ""; for (let x = 20; x <= 220; x += 3) d += `${x === 20 ? "M" : "L"}${x} ${80 + 22 * Math.sin((x - 20) / 16)} `;
    return <svg {...common}><rect x="14" y="44" width="212" height="72" className={c.gl} /><path d={d} className={c.gHot} /><line x1="0" y1="80" x2="240" y2="80" className={c.gCl} /></svg>;
  }
  if (kind === "dmaic") {
    let d = ""; for (let x = 20; x <= 220; x += 3) { const z = (x - 132) / 26; d += `${x === 20 ? "M" : "L"}${x} ${130 - 90 * Math.exp(-z * z / 2)} `; }
    return <svg {...common}><line x1="40" y1="20" x2="40" y2="140" className={c.gCl} /><line x1="200" y1="20" x2="200" y2="140" className={c.gCl} /><line x1="10" y1="130" x2="230" y2="130" className={c.gl} /><path d={d} className={c.gHot} /><line x1="120" y1="30" x2="120" y2="130" className={c.gl} strokeDasharray="3 4" /></svg>;
  }
  if (kind === "weld") {
    return <svg {...common}><rect x="40" y="10" width="34" height="140" className={c.gl} /><path d="M74 60 L220 20 L226 44 L74 92 Z" className={c.gl} /><path d="M74 60 v-14 l14 14 Z M74 92 v14 l14 -14 Z" className={c.gHotF} /><path d="M200 90 v-40" className={c.gHot} /></svg>;
  }
  if (kind === "ammonia") {
    return <svg {...common}><circle cx="120" cy="80" r="22" className={c.gHot} /><text x="120" y="85" textAnchor="middle" className={c.gT}>N</text>{[[60, 40], [180, 40], [120, 140]].map(([x, y]) => <g key={`${x}${y}`}><line x1="120" y1="80" x2={x} y2={y} className={c.gl} /><circle cx={x} cy={y} r="12" className={c.gl} /><text x={x} y={y + 4} textAnchor="middle" className={c.gT}>H</text></g>)}</svg>;
  }
  if (kind === "hvac") {
    return <svg {...common}><rect x="20" y="20" width="150" height="120" className={c.gl} /><path d="M20 80 H170 M95 20 V140" className={c.gl} /><rect x="185" y="60" width="40" height="40" className={c.gHot} /><path d="M185 80 H30" className={c.gHot} /></svg>;
  }
  if (kind === "solarEia") {
    return <svg {...common}><path d="M10 130 Q70 90 120 110 T230 80" className={c.gl} />{[0, 1, 2, 3].map((k) => <rect key={k} x={40 + k * 40} y={60 - k * 6} width="30" height="20" className={c.gl} transform={`skewX(-20)`} />)}<path d="M10 145 Q120 120 230 140" className={c.gHot} /></svg>;
  }
  if (kind === "air") {
    return <svg {...common}><rect x="30" y="70" width="18" height="80" className={c.gl} /><path d="M48 72 C100 50 160 60 230 40 M48 80 C110 80 170 95 230 100" className={c.gHot} /><line x1="10" y1="40" x2="230" y2="40" className={c.gCl} /></svg>;
  }
  if (kind === "pmn") {
    return <svg {...common}>{[[60, 50], [180, 50], [120, 125]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="26" className={c.gl} />)}<path d="M86 50 H154 M73 73 L107 102 M167 73 L133 102" className={c.gHot} /></svg>;
  }
  if (kind === "logistics") {
    return <svg {...common}><circle cx="30" cy="80" r="10" className={c.gl} /><circle cx="120" cy="40" r="10" className={c.gHot} /><circle cx="120" cy="120" r="10" className={c.gHot} /><circle cx="210" cy="80" r="10" className={c.gl} /><path d="M40 78 L110 44 M40 82 L110 116 M130 44 L200 78 M130 116 L200 82" className={c.gl} /></svg>;
  }
  return <svg {...common}>{[0, 1, 2].map((r) => [0, 1, 2, 3, 4].map((k) => <rect key={`${r}${k}`} x={20 + k * 30} y={30 + r * 34} width="24" height="28" className={c.gl} />))}<rect x="180" y="58" width="42" height="44" className={c.gHot} /><line x1="170" y1="80" x2="180" y2="80" className={c.gl} /></svg>;
}

/* ---------- HVAC: schematic zoning and method ---------- */
export function HvacDiagram() {
  const zones = [
    { x: 40, y: 40, w: 200, h: 120 }, { x: 240, y: 40, w: 180, h: 120 }, { x: 420, y: 40, w: 160, h: 120 },
    { x: 40, y: 190, w: 260, h: 110 }, { x: 300, y: 190, w: 280, h: 110 },
  ];
  return (
    <figure className={c.fig}>
      <div className={c.stackFig}>
        <svg viewBox="0 0 700 340" className={c.svg} role="img" aria-label="Schematic of five thermal zones served by one air handling unit through a supply duct trunk">
          <g className={c.ln}>
            {zones.map((z, i) => <rect key={i} x={z.x} y={z.y} width={z.w} height={z.h} />)}
            <rect x="610" y="140" width="70" height="70" className={c.hotBox} />
            <path d="M610 175 H20 V175" strokeDasharray="0" />
            {[140, 330, 500].map((x) => <path key={x} d={`M${x} 175 V150`} />)}
            {[170, 440].map((x) => <path key={x} d={`M${x} 175 V200`} />)}
          </g>
          {zones.map((z, i) => <text key={i} x={z.x + 12} y={z.y + 24} className={c.t}>Zone {i + 1}</text>)}
          <text x="645" y="180" textAnchor="middle" className={c.tHot}>AHU</text>
          <text x="40" y="330" className={c.tDim}>Supply trunk at 4–6 m/s · schematic, not the actual floor plan</text>
        </svg>
        <ol className={c.chain}>
          {[
            ["Zone loads", "Summer peak, zone by zone"],
            ["Total", "17.44 kW peak cooling load"],
            ["Ventilation", "Outdoor air to AS 1668.2:2021"],
            ["Ducts", "Sized for 4–6 m/s velocity"],
            ["Selection", "Rooftop packaged AHU vs ducted split"],
            ["Concept", "Layout and supporting calculations"],
          ].map(([k, v], i) => (
            <li key={k}><span className={c.flowN}>{String(i + 1).padStart(2, "0")}</span><b>{k}</b><span>{v}</span></li>
          ))}
        </ol>
      </div>
      <figcaption className={c.cap}>Fig. — Five-zone system and design sequence, EGB423. Zone layout is schematic.</figcaption>
    </figure>
  );
}

/* ---------- Solar farm EIA: assessment scope by discipline ---------- */
export function SolarEiaScope() {
  const cols = [
    { h: "Site & civil", items: ["Topography across 50–100 m elevation", "Pile foundations for uneven ground", "525 m compacted access road", "Drainage and earthworks near Samford Creek"] },
    { h: "Environmental risk", items: ["Flood hazard from Moreton Bay Regional Council overlay mapping", "Low-lying zones need elevated foundations", "Bushfire hazard assessment", "Creek corridor erosion control"] },
    { h: "Generation", items: ["10,950 MWh a year (estimate)", "About 1,000 homes, Ferny Grove area"] },
  ];
  return (
    <figure className={c.fig}>
      <div className={c.scope}>
        {cols.map((col) => (
          <div key={col.h}>
            <h3>{col.h}</h3>
            <ul>{col.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        ))}
      </div>
      <figcaption className={c.cap}>Fig. — Assessment scope, Samford Ecological Research Facility, Camp Mountain QLD (ENN544).</figcaption>
    </figure>
  );
}

/* ---------- Air quality: modelled NOx against the objective ---------- */
export function AirQualityChart() {
  const max = 80, x = (v: number) => `${(v / max) * 100}%`;
  return (
    <figure className={c.fig}>
      <div className={c.aq}>
        <span className={c.dbK}>Modelled peak NOx near Roma, µg/m³<small>AUSPLUME · current 20 m stack, no controls</small></span>
        <div className={c.aqScale}>
          <span className={c.aqBand} style={{ left: x(45), width: `calc(${x(60)} - ${x(45)})` }}><i>45–60</i></span>
          <span className={c.aqLimit} style={{ left: x(62) }}><i>62 objective</i></span>
          <span className={c.aqOver} style={{ left: x(62), right: 0 }} />
        </div>
        <div className={c.cpkTicks} style={{ marginTop: 34 }}>{[0, 20, 40, 60, 80].map((t) => <i key={t} style={{ left: x(t) }}>{t}</i>)}</div>
      </div>
      <ol className={c.flow} style={{ marginTop: 36 }}>
        {[
          ["Stack", "20 m → 45 m: 30–50% lower ground-level concentration"],
          ["Burners", "Low-NOx burners cut NOx at source"],
          ["Scrubbers", "Ammonia wet scrubbers: over 90% NH₃ reduction"],
          ["Monitor", "Continuous emissions monitoring to prove compliance"],
          ["Cost", "Estimated AUD 5–8M for the package"],
          ["Verdict", "Expansion viable only with controls"],
        ].map(([k, v], i) => (
          <li key={k}><span className={c.flowN}>{String(i + 1).padStart(2, "0")}</span><b>{k}</b><span>{v}</span></li>
        ))}
      </ol>
      <figcaption className={c.cap}>Fig. — Modelled peak concentration (group study) against the Queensland EPP (Air) 2019 objective used in the assessment, and the proposed control package. The peak occurs about 800 m downwind of the stack.</figcaption>
    </figure>
  );
}

/* ---------- PMN504: three frameworks ---------- */
export function PmnFrameworks() {
  const tki = ["Competing", "Collaborating", "Compromising", "Avoiding", "Accommodating"];
  const kidder = ["Recognise the moral issue", "Identify whose issue it is", "Gather the facts", "Test right vs wrong", "Test right vs right", "Apply resolution principles", "Look for a third option", "Decide", "Reflect"];
  return (
    <figure className={c.fig}>
      <div className={c.scope}>
        <div><h3>A · Stakeholders</h3><ul><li>Identify who is affected</li><li>Match communication to each group</li><li>Applied to Cross River Rail</li></ul></div>
        <div><h3>B · Conflict (TKI)</h3><ul>{tki.map((t) => <li key={t}>{t}</li>)}</ul></div>
        <div><h3>C · Ethics (Kidder)</h3><ol className={c.kid}>{kidder.map((t) => <li key={t}>{t}</li>)}</ol></div>
      </div>
      <figcaption className={c.cap}>Fig. — The three models applied in the PMN504 report.</figcaption>
    </figure>
  );
}

/* ---------- Logistics: cold-chain network ---------- */
export function LogisticsNetwork() {
  return (
    <figure className={c.fig}>
      <svg viewBox="0 0 980 230" className={c.svg} role="img" aria-label="Cold chain: supply, air cargo between major cities, refrigerated last-mile delivery, customers">
        <defs><marker id="la" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="currentColor" /></marker></defs>
        <g className={c.ln}>
          <rect x="20" y="80" width="150" height="70" />
          <rect x="250" y="60" width="200" height="110" className={c.hotBox} />
          <rect x="530" y="60" width="200" height="110" className={c.hotBox} />
          <rect x="810" y="80" width="150" height="70" />
          <line x1="170" y1="115" x2="250" y2="115" markerEnd="url(#la)" />
          <line x1="450" y1="115" x2="530" y2="115" markerEnd="url(#la)" />
          <line x1="730" y1="115" x2="810" y2="115" markerEnd="url(#la)" />
        </g>
        <text x="95" y="120" textAnchor="middle" className={c.t}>Supply</text>
        <text x="350" y="108" textAnchor="middle" className={c.t}>Air cargo</text>
        <text x="350" y="126" textAnchor="middle" className={c.tDim}>between major centres</text>
        <text x="630" y="108" textAnchor="middle" className={c.t}>Refrigerated</text>
        <text x="630" y="126" textAnchor="middle" className={c.tDim}>last-mile delivery</text>
        <text x="885" y="120" textAnchor="middle" className={c.t}>Customers</text>
        <text x="490" y="205" textAnchor="middle" className={c.tHot}>continuous cold chain</text>
      </svg>
      <figcaption className={c.cap}>Fig. — Network concept. KPI targets: on-time delivery above 90%, 225 t a year, asset turnover 2.2, 25% net margin.</figcaption>
    </figure>
  );
}
