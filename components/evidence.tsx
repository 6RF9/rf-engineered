/**
 * Evidence displays built from the data in Raynier's submitted reports.
 * Each figure says which report table it is redrawn from.
 */
import { rankedModes, failureModes, AGGREGATE } from "@/content/failureModes";
import c from "./charts.module.css";
import e from "./evidence.module.css";

/* ---------------- Capstone: full risk register (Tables 4.1 + 4.4) ---------------- */
export function RiskRegister() {
  return (
    <figure className={c.fig}>
      <div className={e.scroll}>
        <table className={e.table}>
          <thead>
            <tr>
              <th>FM</th><th>Failure mode</th><th className={e.n}>S</th><th className={e.n}>O</th><th className={e.n}>D</th>
              <th className={e.n}>RPN</th><th>Band</th><th className={e.n}>Post</th><th className={e.n}>Δ</th><th>Residual</th><th>Control</th>
            </tr>
          </thead>
          <tbody>
            {rankedModes.map((m) => (
              <tr key={m.code}>
                <td className={e.mono}>{m.code}</td>
                <td>{m.title}{m.S >= 9 && <em className={e.flag}>S9</em>}</td>
                <td className={e.n}>{m.S}</td><td className={e.n}>{m.O}</td><td className={e.n}>{m.D}</td>
                <td className={`${e.n} ${e.strong}`}>{m.rpn}</td>
                <td><span className={`${e.band} ${e[m.band]}`}>{m.band}</span></td>
                <td className={`${e.n} ${e.cu}`}>{m.postRpn}</td>
                <td className={e.n}>−{m.reduction}%</td>
                <td>{m.residual}</td>
                <td>{m.status}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={5}>Aggregate · mean pre-mitigation RPN {AGGREGATE.meanPre.toFixed(1)}</td>
              <td className={`${e.n} ${e.strong}`}>{AGGREGATE.pre.toLocaleString("en-AU")}</td><td />
              <td className={`${e.n} ${e.cu}`}>{AGGREGATE.post}</td><td className={e.n}>−{AGGREGATE.reductionPct}%</td>
              <td>5 Low · 5 Med</td><td>7 active · 2 planned</td>
            </tr>
          </tfoot>
        </table>
      </div>
      <figcaption className={c.cap}>Fig. — Risk register from the ENN594-2 final report (Tables 4.1 and 4.4). Bands: Critical ≥ 150, High 100–149, Medium &lt; 100. Post-mitigation values are decision-support estimates, not field results.</figcaption>
    </figure>
  );
}

/* ---------------- Capstone: severity × occurrence map (real scores) ---------------- */
export function SeverityOccurrenceMap() {
  const cells: Record<string, string[]> = {};
  failureModes.forEach((m) => { const k = `${m.S}-${m.O}`; (cells[k] ||= []).push(m.code.replace("FM-", "")); });
  const S = [10, 9, 8, 7, 6, 5], O = [3, 4, 5, 6, 7, 8];
  return (
    <figure className={c.fig}>
      <div className={e.som}>
        <span className={e.somY}>Severity →</span>
        <div className={e.somGrid} role="table" aria-label="Failure modes plotted by severity and occurrence">
          {S.map((s) => (
            <div key={s} role="row" className={e.somRow}>
              <span role="rowheader" className={e.somAx}>{s}</span>
              {O.map((o) => {
                const items = cells[`${s}-${o}`] ?? [];
                const heat = s * o;
                return (
                  <span role="cell" key={o} className={`${e.somCell} ${heat >= 48 ? e.h3 : heat >= 35 ? e.h2 : e.h1}`} aria-label={`S ${s}, O ${o}: ${items.length ? items.map((i) => "FM-" + i).join(", ") : "none"}`}>
                    {items.map((i) => <b key={i}>{i}</b>)}
                  </span>
                );
              })}
            </div>
          ))}
          <div className={e.somRow} aria-hidden>
            <span className={e.somAx} />
            {O.map((o) => <span key={o} className={e.somAx}>{o}</span>)}
          </div>
        </div>
        <span className={e.somX}>Occurrence →</span>
      </div>
      <figcaption className={c.cap}>Fig. — The ten modes by their actual Severity and Occurrence scores before mitigation (Detection not shown). FM-02, FM-04 and FM-07 sit on the S = 9 row: mandatory action whatever their RPN.</figcaption>
    </figure>
  );
}

/* ---------------- DMAIC: data from report Tables 12–16 ---------------- */
const PARETO = [
  { k: "Dimensional inaccuracy", v: 475 }, { k: "Surface defect", v: 264 }, { k: "Misalignment", v: 159 },
  { k: "Sensor / measurement error", v: 105 }, { k: "Other", v: 53 },
];
const DOWNTIME = [
  { k: "Tool wear / tool change", b: 4.4, p: 2.8 }, { k: "Sensor calibration", b: 3.35, p: 2.2 }, { k: "PLC / signal", b: 2.4, p: 2.1 },
  { k: "Setup / alignment", b: 2.05, p: 1.55 }, { k: "Robot handling jam", b: 1.35, p: 1.4 }, { k: "Other", b: 1.15, p: 1.3 },
];
const DFMEA = [
  { k: "Tool wear", s: 8, o: 7, d: 5, a: 280, b: 120 }, { k: "Sensor failure / drift", s: 7, o: 6, d: 6, a: 252, b: 112 },
  { k: "PLC malfunction", s: 9, o: 4, d: 5, a: 180, b: 144 }, { k: "Misalignment", s: 6, o: 5, d: 4, a: 120, b: 72 },
  { k: "Operator setup error", s: 6, o: 6, d: 3, a: 108, b: 48 },
];

export function DmaicEvidence() {
  const total = PARETO.reduce((a, b) => a + b.v, 0);
  let cum = 0;
  return (
    <div className={e.stack}>
      <figure className={c.fig}>
        <h3 className={e.h}>Defects by category: baseline, 1,056 defective of 8,000</h3>
        <div className={e.bars}>
          {PARETO.map((r) => {
            cum += r.v;
            return (
              <div key={r.k} className={e.barRow}>
                <span className={e.bk}>{r.k}</span>
                <span className={e.bt}><i style={{ width: `${(r.v / 475) * 100}%` }} /></span>
                <span className={e.bv}>{r.v}<small> · cum {((cum / total) * 100).toFixed(0)}%</small></span>
              </div>
            );
          })}
        </div>
        <figcaption className={c.cap}>Redrawn from report Table 12. Dimensional and surface defects make up 70%.</figcaption>
      </figure>

      <figure className={c.fig}>
        <h3 className={e.h}>Downtime by cause, hours per week</h3>
        <div className={e.legend}><span><i className={e.lb} />Baseline (14.70 h/wk)</span><span><i className={e.lp} />Pilot (11.35 h/wk)</span></div>
        <div className={e.bars}>
          {DOWNTIME.map((r) => (
            <div key={r.k} className={e.barRow}>
              <span className={e.bk}>{r.k}</span>
              <span className={e.bt2}><i style={{ width: `${(r.b / 4.4) * 100}%` }} /><u style={{ width: `${(r.p / 4.4) * 100}%` }} /></span>
              <span className={e.bv}>{r.b.toFixed(2)} → <b>{r.p.toFixed(2)}</b></span>
            </div>
          ))}
        </div>
        <figcaption className={c.cap}>Redrawn from report Table 14. Robot jams and "other" rose slightly in the pilot. Every other cause fell.</figcaption>
      </figure>

      <figure className={c.fig}>
        <h3 className={e.h}>Process FMEA: initial and revised RPN</h3>
        <div className={e.scroll}>
          <table className={e.table}>
            <thead><tr><th>Failure mode</th><th className={e.n}>S</th><th className={e.n}>O</th><th className={e.n}>D</th><th className={e.n}>RPN</th><th className={e.n}>Revised</th></tr></thead>
            <tbody>{DFMEA.map((r) => (
              <tr key={r.k}><td>{r.k}</td><td className={e.n}>{r.s}</td><td className={e.n}>{r.o}</td><td className={e.n}>{r.d}</td><td className={`${e.n} ${e.strong}`}>{r.a}</td><td className={`${e.n} ${e.cu}`}>{r.b}</td></tr>
            ))}</tbody>
          </table>
        </div>
        <figcaption className={c.cap}>Report Table 15. Revised RPNs assume the proposed controls are in place.</figcaption>
      </figure>

      <figure className={c.fig}>
        <h3 className={e.h}>Capability against 50.00 ± 0.20 mm</h3>
        <CapabilityStrip />
        <figcaption className={c.cap}>Report Table 16. Baseline mean 50.078 mm, σ 0.071 mm (Cp 0.94, Cpk 0.57). Pilot mean 50.035 mm, σ 0.056 mm (Cp 1.19, Cpk 0.98). Target Cpk &gt; 1.33. Simulated data.</figcaption>
      </figure>
    </div>
  );
}

function CapabilityStrip() {
  const lo = 49.7, hi = 50.35, x = (v: number) => `${((v - lo) / (hi - lo)) * 100}%`;
  const rows = [
    { k: "Baseline", m: 50.078, s: 0.071, cls: e.capB },
    { k: "Pilot", m: 50.035, s: 0.056, cls: e.capP },
  ];
  return (
    <div className={e.cap}>
      <div className={e.capAxis}>
        <span className={e.spec} style={{ left: x(49.8) }}><i>LSL 49.80</i></span>
        <span className={e.tgt} style={{ left: x(50.0) }}><i>Target 50.00</i></span>
        <span className={e.spec} style={{ left: x(50.2) }}><i>USL 50.20</i></span>
      </div>
      {rows.map((r) => (
        <div key={r.k} className={e.capRow}>
          <span className={e.bk}>{r.k}</span>
          <span className={e.capTrack}>
            <span className={`${e.capSpan} ${r.cls}`} style={{ left: x(r.m - 3 * r.s), width: `calc(${x(r.m + 3 * r.s)} - ${x(r.m - 3 * r.s)})` }} />
            <span className={e.capMean} style={{ left: x(r.m) }} />
            <span className={e.specLine} style={{ left: x(49.8) }} /><span className={e.specLine} style={{ left: x(50.2) }} />
          </span>
          <span className={e.bv}>μ {r.m.toFixed(3)} · ±3σ</span>
        </div>
      ))}
    </div>
  );
}

/* ---------------- Weld: load cases and method comparison ---------------- */
export function WeldEvidence() {
  return (
    <div className={e.stack}>
      <figure className={c.fig}>
        <h3 className={e.h}>Weld throat stresses by user weight (static)</h3>
        <div className={e.scroll}>
          <table className={e.table}>
            <thead><tr><th>User</th><th className={e.n}>Shear per side</th><th className={e.n}>Moment</th><th className={e.n}>Shear stress</th><th className={e.n}>Bending stress</th></tr></thead>
            <tbody>
              <tr><td>70 kg (686.7 N)</td><td className={e.n}>343.4 N</td><td className={e.n}>87.9 N·m</td><td className={e.n}>0.57 MPa</td><td className={e.n}>15.04 MPa</td></tr>
              <tr><td><b>104 kg (1,020 N): design case</b></td><td className={e.n}>510.1 N</td><td className={e.n}>130.6 N·m</td><td className={e.n}>0.85 MPa</td><td className={`${e.n} ${e.strong}`}>22.47 MPa</td></tr>
              <tr><td>130 kg (1,300 N)</td><td className={e.n}>650.0 N</td><td className={e.n}>166.4 N·m</td><td className={e.n}>1.08 MPa</td><td className={e.n}>28.48 MPa</td></tr>
            </tbody>
          </table>
        </div>
        <figcaption className={c.cap}>Report Table 1. Shear at the throat is small, so bending governs.</figcaption>
      </figure>
      <figure className={c.fig}>
        <h3 className={e.h}>Fatigue factor of safety: two methods against the 1.5 target</h3>
        <div className={e.fos}>
          {[{ k: "Hand calculation (Goodman)", v: 1.77 }, { k: "ANSYS Workbench (min., weld root)", v: 1.47 }].map((r) => (
            <div key={r.k} className={e.barRow}>
              <span className={e.bk}>{r.k}</span>
              <span className={e.bt}><i style={{ width: `${(r.v / 2) * 100}%` }} className={r.v < 1.5 ? e.warnBar : undefined} /><span className={e.target} style={{ left: "75%" }} /></span>
              <span className={e.bv}><b>{r.v.toFixed(2)}</b></span>
            </div>
          ))}
          <div className={e.fosAxis}><span style={{ left: "0%" }}>0</span><span style={{ left: "50%" }}>1.0</span><span style={{ left: "75%" }}>1.5 target</span><span style={{ left: "100%" }}>2.0</span></div>
        </div>
        <figcaption className={c.cap}>Report Table 4 and section 10. The FEA minimum sits just below the design factor. The hand calculation, which uses an average throat stress, does not.</figcaption>
      </figure>
    </div>
  );
}

/* ---------------- Gallery of the report's own figures ---------------- */
export function Gallery({ items }: { items: { src: string; alt: string; caption: string }[] }) {
  return (
    <div className={e.gallery}>
      {items.map((f) => (
        <figure key={f.src} className={e.gItem}>
          <a href={f.src} target="_blank" rel="noopener" className={e.gImg}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={f.src} alt={f.alt} loading="lazy" decoding="async" />
          </a>
          <figcaption>{f.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

/* ---------------- HVAC: zones, loads, selection, ducts (report §4, 5.5, 7) ---------------- */
const ZONES = [
  { z: "General Office", s: 17.44, w: 12.52, sys: "Daikin UAYQ-P140 packaged rooftop unit, VSD fans, economiser, BMS", duct: "500 L/s · 500 mm · 5.0 m/s" },
  { z: "Conference", s: 3.2, w: 2.49, sys: "Daikin 5.0 kW inverter split, run only when occupied", duct: "200 L/s · 300 mm · 4.0 m/s" },
  { z: "Kitchen / Lunch", s: 2.68, w: 1.57, sys: "Dedicated exhaust, small supply fan for positive pressure", duct: "150 L/s · 250 mm · 4.2 m/s" },
  { z: "Reception", s: 2.23, w: 2.16, sys: "Ducted split for fast response", duct: "100 L/s · 200 mm · 3.5 m/s" },
  { z: "Toilets", s: 0, w: 0, sys: "Continuous exhaust only: 2 × 20 L/s × 1.25 = 50 L/s", duct: "—" },
];
export function HvacEvidence() {
  return (
    <figure className={c.fig}>
      <div className={e.scroll}>
        <table className={e.table}>
          <thead><tr><th>Zone</th><th className={e.n}>Summer kW</th><th className={e.n}>Winter kW</th><th>System</th><th>Supply duct</th></tr></thead>
          <tbody>{ZONES.map((r) => (
            <tr key={r.z}>
              <td><b>{r.z}</b></td>
              <td className={e.n}>{r.s ? <span className={e.loadCell}><i style={{ width: `${(r.s / 17.44) * 100}%` }} />{r.s.toFixed(2)}</span> : "—"}</td>
              <td className={e.n}>{r.w ? r.w.toFixed(2) : "—"}</td>
              <td>{r.sys}</td>
              <td className={e.mono}>{r.duct}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
      <figcaption className={c.cap}>Report Table 5.5 (design loads including safety factor), sections 6–7 (ventilation, selection, duct sizing). Ducts targeted at 4–6 m/s for acoustic comfort and pressure loss.</figcaption>
    </figure>
  );
}

/* ---------------- Ammonia: HAZOP findings built into the P&ID (report Table 2) ---------------- */
const HAZOP = [
  ["Hydrogen leak near electrolyser / compressor", "GD-101 linked to ESDV-101", "Detect H₂ and isolate feed automatically", "High"],
  ["Reverse flow into the hydrogen line", "NRV-101 and FA-101", "Prevent backflow and flashback", "High"],
  ["Existing plant cannot accept oxygen", "DV-101 safe oxygen diversion", "Prevent O₂ overpressure or uncontrolled release", "Medium"],
  ["Oxygen back-pressure", "NRV-102, PT-102, PCV-102", "Prevent reverse flow, regulate pressure", "Medium"],
  ["Incorrect H₂:N₂ ratio", "FT-101, FT-102, FCV-101, FCV-102", "Stable feed before compression", "Medium"],
  ["Loss of nitrogen flow", "Low-flow trip on FT-102", "Prevent a hydrogen-rich reactor feed", "High"],
  ["Reactor high pressure", "PT-101, ESDV-101, PSV-101, RD-101", "Detect, isolate and relieve overpressure", "High"],
  ["Emergency reactor venting", "Relief route to S-101 scrubber", "No untreated gas discharge", "High"],
  ["Reactor high temperature", "TT-101 and TCV-101", "Control steam heating", "Medium"],
  ["Ammonia tank overfill", "LT-101 and LSHH", "Prevent liquid ammonia overflow", "High"],
  ["Refrigeration failure / tank pressure rise", "TT-102, PT-103, PSV-102", "Detect and relieve abnormal tank conditions", "High"],
  ["Ammonia leak around storage", "GD-102 and bunding", "Detect vapour, contain liquid", "High"],
  ["Scrubber underperformance", "Scrubber pH / flow monitoring", "Confirm vent treatment", "Medium"],
  ["Loss of control power", "UPS for instruments and ESD logic", "Keep shutdown and monitoring available", "Medium"],
];
export function HazopTable() {
  return (
    <figure className={c.fig}>
      <div className={e.scroll}>
        <table className={e.table}>
          <thead><tr><th>HAZOP finding</th><th>Added to the P&amp;ID</th><th>Purpose</th><th>Priority</th></tr></thead>
          <tbody>{HAZOP.map(([f, a, p, r]) => (
            <tr key={f}><td>{f}</td><td className={e.mono}>{a}</td><td>{p}</td><td><span className={`${e.band} ${r === "High" ? e.Critical : e.Medium}`}>{r}</span></td></tr>
          ))}</tbody>
        </table>
      </div>
      <figcaption className={c.cap}>Report Table 2: HAZOP recommendations incorporated into the final P&amp;ID (drawing ENN532-A3-PID-001, rev A).</figcaption>
    </figure>
  );
}

/* ---------------- Logistics: network and entry-mode model ---------------- */
export function LogisticsEvidence() {
  const nodes = [
    { k: "Perth", s: "Kewdale DC", x: 8, y: 52 }, { k: "Adelaide", s: "Gillman DC", x: 44, y: 70 },
    { k: "Melbourne", s: "Tullamarine hub", x: 58, y: 86, hub: true }, { k: "Sydney", s: "Botany DC", x: 80, y: 66 },
    { k: "Brisbane", s: "Eagle Farm DC", x: 88, y: 36 },
  ];
  const hub = nodes[2];
  return (
    <div className={e.stack}>
      <figure className={c.fig}>
        <div className={e.net}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={e.netLines} aria-hidden>
            {nodes.filter((n) => !n.hub).map((n) => <line key={n.k} x1={hub.x} y1={hub.y} x2={n.x} y2={n.y} />)}
          </svg>
          {nodes.map((n) => (
            <span key={n.k} className={`${e.node} ${n.hub ? e.hub : ""}`} style={{ left: `${n.x}%`, top: `${n.y}%` }}>
              <b>{n.k}</b><small>{n.s}</small>
            </span>
          ))}
        </div>
        <figcaption className={c.cap}>Hub-and-spoke network (schematic positions): air cargo between cities, refrigerated vans for the last mile. Report section 4.2.</figcaption>
      </figure>
      <figure className={c.fig}>
        <h3 className={e.h}>Entry-mode financial model</h3>
        <div className={e.scroll}>
          <table className={e.table}>
            <thead><tr><th>Metric</th><th className={e.n}>Joint venture</th><th className={e.n}>Wholly owned</th></tr></thead>
            <tbody>
              <tr><td>Gross profit margin</td><td className={e.n}>33.3%</td><td className={e.n}>28.6%</td></tr>
              <tr><td>EBIT margin</td><td className={e.n}>22.0%</td><td className={e.n}>7.9%</td></tr>
              <tr><td><b>Net profit margin</b></td><td className={`${e.n} ${e.cu}`}>16.5%</td><td className={`${e.n} ${e.strong}`}>−1.6%</td></tr>
            </tbody>
          </table>
        </div>
        <figcaption className={c.cap}>From the assessment spreadsheet's investment-outcome pages. The WOS case carries interest on its capital; the JV shares the investment with a local partner.</figcaption>
      </figure>
    </div>
  );
}

/* ---------------- Solar farm A3: challenge areas ---------------- */
export function SerfChallenges() {
  const cols = [
    { h: "1 · Environmental mitigation", items: ["Panels raised above flood level", "Detention basins, bio-retention cells, vegetated swales", "Permeable access roads", "Firebreaks, low-fuel buffers, non-combustible mounts", "Wildlife corridors, buffer zones, camera-trap monitoring"] },
    { h: "2 · Community engagement", items: ["Open houses and forums, multilingual material", "Workshops and school partnerships", "Monthly updates and a community liaison officer"] },
    { h: "3 · Storage & grid", items: ["Modular battery storage (13.5 kWh units proposed)", "SMA Sunny Tripower CORE2 inverters, 98.3% efficiency", "ACSR conductors and smart-grid monitoring"] },
    { h: "4 · Resources & compliance", items: ["Maxeon 7 bifacial panels (> 22%) to cut land take", "Recycled mounts, prefabrication, electric plant, dust control", "Native revegetation after construction", "EPBC approval, audits and public reporting"] },
  ];
  return (
    <figure className={c.fig}>
      <div className={e.cols4}>
        {cols.map((col) => (
          <div key={col.h}><h3>{col.h}</h3><ul>{col.items.map((i) => <li key={i}>{i}</li>)}</ul></div>
        ))}
      </div>
      <figcaption className={c.cap}>The four challenge areas assessed in the ENN544 Assessment 3 report for the SERF site, Camp Mountain QLD.</figcaption>
    </figure>
  );
}
