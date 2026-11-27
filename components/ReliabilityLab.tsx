"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { PumpDrawing, ANCHORS, VB } from "./PumpDrawing";
import { failureModes, rankedModes, components, systemModes, AGGREGATE, BANDS, type FailureMode, type Anchor } from "@/content/failureModes";
import s from "./ReliabilityLab.module.css";

const byCode = Object.fromEntries(failureModes.map((m) => [m.code, m])) as Record<string, FailureMode>;
const rankOf = (code: string) => rankedModes.findIndex((m) => m.code === code) + 1;
const CAPSTONE = "/work/progressive-cavity-pump-risk-assessment/";

export function ReliabilityLab() {
  const [compId, setCompId] = useState<string | null>(null);
  const [fmCode, setFmCode] = useState<string | null>(null);
  const [showFailure, setShowFailure] = useState(true);

  // deep link: /reliability-lab/#FM-05
  useEffect(() => {
    const read = () => {
      const h = decodeURIComponent(window.location.hash.slice(1));
      if (byCode[h]) selectMode(h, false);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function selectMode(code: string, push = true) {
    setFmCode(code);
    setCompId((cur) => {
      const current = components.find((c) => c.id === cur);
      if (current?.modes.includes(code)) return cur;
      if (systemModes.includes(code)) return "system";
      return components.find((c) => c.modes.includes(code))?.id ?? null;
    });
    setShowFailure(true);
    if (push) history.replaceState(null, "", `#${code}`);
  }
  function selectComponent(id: string) {
    const comp = components.find((c) => c.id === id)!;
    setCompId(id);
    setFmCode(comp.modes[0]);
    setShowFailure(true);
    history.replaceState(null, "", `#${comp.modes[0]}`);
  }

  const fm = fmCode ? byCode[fmCode] : null;
  const comp = compId && compId !== "system" ? components.find((c) => c.id === compId) : null;
  const anchor = fm ? fm.anchor : null;

  const hotspots = useMemo(
    () => components.map((c) => ({ ...c, pos: ANCHORS[c.id] })),
    []
  );

  return (
    <div className={s.lab}>
      {/* ---------------- exhibit ---------------- */}
      <section className={s.exhibit} aria-label="Interactive pump exhibit">
        <div className={`glass ${s.stage}`}>
          <div className={s.stageBar}>
            <span className="mono-sm">Exhibit A — PC pump, half-section</span>
            <div className={s.seg} role="group" aria-label="Condition shown">
              <button type="button" aria-pressed={!showFailure || !fm} onClick={() => setShowFailure(false)}>Pristine</button>
              <button type="button" aria-pressed={showFailure && !!fm} disabled={!fm} onClick={() => setShowFailure(true)}>Failure mode</button>
            </div>
          </div>
          <div className={s.drawing}>
            <PumpDrawing
              assembled
              highlight={fm && showFailure ? anchor : (comp?.id as Anchor | undefined) ?? null}
              degradation={showFailure && fm ? fm.degradation : null}
              title={fm ? `Pump schematic highlighting ${fm.component}: ${fm.title}` : "Pump schematic, pristine condition"}
            />
            {hotspots.map((h) => {
              const active = compId === h.id;
              return (
                <button
                  key={h.id}
                  type="button"
                  className={`${s.hot} ${active ? s.hotOn : ""}`}
                  style={{ left: `${(h.pos.x / VB.w) * 100}%`, top: `${(h.pos.y / VB.h) * 100}%` }}
                  onClick={() => selectComponent(h.id)}
                  aria-pressed={active}
                  aria-label={`${h.name}: ${h.modes.length} failure mode${h.modes.length > 1 ? "s" : ""}`}
                >
                  <span className={s.hotRing} aria-hidden />
                  <span className={s.hotLabel}>{h.name}</span>
                </button>
              );
            })}
          </div>
          <div className={s.compRow} role="group" aria-label="Select a component">
            {components.map((c) => (
              <button key={c.id} type="button" aria-pressed={compId === c.id} onClick={() => selectComponent(c.id)}>{c.name}</button>
            ))}
            <span className={s.compSep} aria-hidden />
            {systemModes.map((code) => (
              <button key={code} type="button" className={s.sys} aria-pressed={fmCode === code} onClick={() => selectMode(code)}>
                {code} {byCode[code].short}
              </button>
            ))}
          </div>
          <p className={s.note}>
            Schematic is conceptual and not to scale. S, O, D, RPN, mitigation and cost figures are from the ENN594-2 final report (manufacturer's perspective, PCM Moineau A reference case). Post-mitigation values are the report's decision-support estimates, not field-validated results. This is not a digital twin.
          </p>
        </div>

        {/* ---------------- panel ---------------- */}
        <aside className={`glass ${s.panel}`} aria-live="polite" aria-label="Selected component and failure mode">
          {!fm ? (
            <div className={s.empty}>
              <p className="label"><b>Start here</b></p>
              <h2 className={s.pTitle}>Select a component to see how it fails, how the risk was ranked and what reduces it.</h2>
              <dl className={s.kpis}>
                <div><dt>Failure modes assessed</dt><dd>10</dd></div>
                <div><dt>Aggregate RPN</dt><dd>{AGGREGATE.pre.toLocaleString("en-AU")} → {AGGREGATE.post}</dd></div>
                <div><dt>Analytical reduction</dt><dd className={s.cu}>−{AGGREGATE.reductionPct}%</dd></div>
              </dl>
              <button type="button" className="btn btn--copper" onClick={() => selectMode(rankedModes[0].code)}>
                Open the highest-ranked mode <span className="arrow" aria-hidden>→</span>
              </button>
            </div>
          ) : (
            <article key={fm.code} className={s.detail}>
              <header>
                <p className="mono-sm dim">{comp ? comp.name : "System level"}</p>
                {comp && <p className={s.fn}>{comp.fn}</p>}
                {comp && comp.modes.length > 1 && (
                  <div className={s.tabs} role="tablist" aria-label={`Failure modes for ${comp.name}`}>
                    {comp.modes.map((code) => (
                      <button key={code} role="tab" type="button" aria-selected={code === fm.code} onClick={() => selectMode(code)}>{code}</button>
                    ))}
                  </div>
                )}
                <h2 className={s.pTitle}><span className={s.code}>{fm.code}</span>{fm.title}</h2>
              </header>

              <div className={s.score}>
                <div>
                  <span className={s.k}>Pre-mitigation RPN</span>
                  <span className={s.big}>{fm.rpn}</span>
                  <span className={s.k}>Rank {rankOf(fm.code)} of 10 · {fm.band}</span>
                </div>
                <div className={s.sod} aria-label={`Severity ${fm.S}, Occurrence ${fm.O}, Detection ${fm.D}`}>
                  <span><i>S</i>{fm.S}</span><b>×</b><span><i>O</i>{fm.O}</span><b>×</b><span><i>D</i>{fm.D}</span>
                </div>
                <div className={s.meter} aria-hidden>
                  <span style={{ width: `${(fm.rpn / 250) * 100}%` }} />
                  <span className={s.meterPost} style={{ width: `${(fm.postRpn / 250) * 100}%` }} />
                </div>
                <p className={s.post}>After mitigation <b>{fm.postRpn}</b> (−{fm.reduction}%) · residual {fm.residual} · control {fm.status.toLowerCase()}</p>
                {fm.severityNote && <p className={s.post}><b>{fm.severityNote}</b></p>}
              </div>

              <p className={s.src}>From the report</p>
              <Block n="01" t="Assessment finding"><p>{fm.finding}</p></Block>
              <Block n="02" t="Mitigation proposed">
                <p>{fm.mitigation}</p>
                {fm.standards.length > 0 && <p className={s.stds}>{fm.standards.map((x) => <span key={x} className="tag">{x}</span>)}</p>}
              </Block>
              {fm.cost && <Block n="03" t="Indicative consequence cost"><p>{fm.cost}</p></Block>}
              <p className={s.src}>How it fails (general explanation)</p>
              <Block n={fm.cost ? "04" : "03"} t="Mechanism"><p>{fm.mechanism}</p></Block>
              <Block n={fm.cost ? "05" : "04"} t="Causes"><ul>{fm.causes.map((x) => <li key={x}>{x}</li>)}</ul></Block>
              <Block n={fm.cost ? "06" : "05"} t="Consequences"><p>{fm.consequences}</p></Block>
              <Block n={fm.cost ? "07" : "06"} t="How it is detected"><ul>{fm.identify.map((x) => <li key={x}>{x}</li>)}</ul></Block>
              <Link href={CAPSTONE} className={s.related}>
                <span className="mono-sm dim">Related project</span>
                <span>ENN594-2 capstone: PC pump risk assessment <span aria-hidden>→</span></span>
              </Link>
            </article>
          )}
        </aside>
      </section>

      {/* ---------------- ranking ---------------- */}
      <section className={s.rank} aria-labelledby="rank-h">
        <div className={s.rankHead}>
          <p className="label"><b>02.2</b> — FMECA ranking</p>
          <h2 id="rank-h" className="h-sub">All ten failure modes, ranked by pre-mitigation RPN, with the residual RPN after mitigation. Select a row to open it in the exhibit.</h2>
          <p className="mono-sm dim" style={{ gridColumn: "1 / -1", margin: 0 }}>{BANDS}</p>
        </div>
        <ol className={s.rankList}>
          {rankedModes.map((m, k) => (
            <li key={m.code}>
              <button type="button" aria-pressed={fmCode === m.code} onClick={() => { selectMode(m.code); document.getElementById("lab-top")?.scrollIntoView({ behavior: "smooth", block: "start" }); }}>
                <span className={s.rN}>{String(k + 1).padStart(2, "0")}</span>
                <span className={s.rName}><b>{m.code}</b>{m.title}{m.severityNote && <em>S 9</em>}</span>
                <span className={s.rBar} aria-hidden><i style={{ width: `${(m.rpn / 250) * 100}%` }} /><u style={{ width: `${(m.postRpn / 250) * 100}%` }} /></span>
                <span className={s.rV}>{m.rpn}<small> → {m.postRpn}</small></span>
              </button>
            </li>
          ))}
        </ol>
      </section>

      <RpnExplainer />
    </div>
  );
}

function Block({ n, t, children }: { n: string; t: string; children: React.ReactNode }) {
  return (
    <section className={s.block}>
      <h3><span>{n}</span>{t}</h3>
      {children}
    </section>
  );
}

/* ---------- conceptual RPN explainer ---------- */
const PRESETS = [
  { name: "A — rare but severe", S: 10, O: 2, D: 3 },
  { name: "B — common, minor", S: 4, O: 6, D: 4 },
];

function RpnExplainer() {
  const [S, setS] = useState(7), [O, setO] = useState(5), [D, setD] = useState(4);
  const rpn = S * O * D;
  return (
    <section className={`light ${s.explain}`} aria-labelledby="rpn-h">
      <div className={s.explainInner}>
        <div>
          <p className="label"><b>02.3</b> — How an RPN is built</p>
          <h2 id="rpn-h" className="h-section">RPN = S × O × D</h2>
          <p className={s.explainText}>
            Each failure mode is rated 1–10 for <b>Severity</b> of its effect, <b>Occurrence</b> (how likely the cause is) and <b>Detection</b> (how unlikely it is to be caught before it causes harm; 10 means it is almost never detected). The product ranks modes for attention.
          </p>
          <p className={s.explainText}>
            RPN is a prioritisation aid, not a complete measure of risk. The scales are ordinal, so multiplying them hides what matters. Compare the two conceptual cases: the severe mode scores lower than the minor one. This is why the capstone treated severity separately (FM-07), and why AIAG–VDA practice adds Action Priority.
          </p>
        </div>
        <div className={`glass ${s.calc}`}>
          <p className="mono-sm dim">Conceptual calculator, not report data</p>
          {([["Severity", S, setS], ["Occurrence", O, setO], ["Detection", D, setD]] as const).map(([label, v, set]) => (
            <label key={label} className={s.slider}>
              <span>{label}</span>
              <input type="range" min={1} max={10} step={1} value={v} onChange={(e) => set(Number(e.target.value))} aria-valuetext={`${label} ${v}`} />
              <output>{v}</output>
            </label>
          ))}
          <div className={s.result}>
            <span className="mono-sm dim">RPN</span>
            <span className={s.resultV}>{rpn}</span>
            <span className="mono-sm dim">of 1,000 max{S >= 9 ? " · severity ≥ 9: review regardless" : ""}</span>
          </div>
          <div className={s.presets}>
            {PRESETS.map((p) => (
              <button key={p.name} type="button" onClick={() => { setS(p.S); setO(p.O); setD(p.D); }}>
                <span>{p.name}</span>
                <span className="mono-sm">S{p.S} × O{p.O} × D{p.D} = {p.S * p.O * p.D}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
