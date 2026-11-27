import { toneFor } from "@/content/palette";
import { takeaways } from "@/content/takeaways";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProject, pathways, type Project } from "@/content/projects";
import { site } from "@/content/site";
import { PumpDrawing } from "@/components/PumpDrawing";
import { ReviewFlag } from "@/components/ReviewFlag";
import { Reveal } from "@/components/Reveal";
import { RiskRegister, SeverityOccurrenceMap, DmaicEvidence, WeldEvidence, Gallery, HvacEvidence, HazopTable, LogisticsEvidence, SerfChallenges } from "@/components/evidence";
import {
  RpnPareto, AggregateBars, MethodFlow, StandardsMap, DecisionFramework, ConceptRiskMatrix,
  WeldDiagram, AmmoniaFlow, PvSystem, ProjectGlyph,
  HvacDiagram, SolarEiaScope, AirQualityChart, PmnFrameworks, LogisticsNetwork,
} from "@/components/charts";
import s from "./case.module.css";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return { title: p.title, description: p.dek, alternates: { canonical: `/work/${p.slug}/` } };
}

const SECTIONS = [
  ["overview", "Project overview"], ["challenge", "Engineering challenge"], ["context", "Context and importance"],
  ["objectives", "Objectives"], ["contribution", "Contribution"], ["method", "Methodology"],
  ["standards", "Tools and standards"], ["analysis", "Engineering analysis"], ["results", "Results"],
  ["judgement", "Engineering judgement"], ["limitations", "Limitations"], ["recommendations", "Recommendations"],
  ["takeaways", "Real site & lessons"], ["evidence", "Technical evidence"], ["related", "Related work"],
] as const;

const LIGHT_HERO = new Set(["dmaic", "ammonia", "solarEia", "pmn"]);

function Sec({ id, n, title, flag, children }: { id: string; n: number; title: string; flag?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} className={s.sec} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`} className={s.secH}><span>{String(n).padStart(2, "0")}</span>{title}<ReviewFlag on={flag} /></h2>
      <div className={s.secB}>{children}</div>
    </section>
  );
}

function Analysis({ p }: { p: Project }) {
  switch (p.evidence) {
    case "pcp":
      return (
        <div className={s.stack}>
          <p>Each failure mode was scored for severity, occurrence and detection against a rubric calibrated to PCP service. RPNs ranked the register, and severity was then checked separately: any S ≥ 9 is a mandatory action.</p>
          <RiskRegister />
          <RpnPareto />
          <SeverityOccurrenceMap />
          <DecisionFramework />
          <p className={s.more}>Explore each mode, with its mechanism, cost and mitigation, in the <Link href="/reliability-lab/" className="link-rule">Reliability Lab →</Link></p>
        </div>
      );
    case "dmaic": return <DmaicEvidence />;
    case "weld": return <div className={s.stack}><WeldDiagram /><WeldEvidence /></div>;
    case "ammonia": return <div className={s.stack}><AmmoniaFlow /><HazopTable /></div>;
    case "hvac": return <HvacEvidence />;
    case "solarEia": return <SerfChallenges />;
    case "air": return <AirQualityChart />;
    case "pmn": return <PmnFrameworks />;
    case "logistics": return <LogisticsEvidence />;
    case "pv":
      return (
        <div className={s.stack}>
          <PvSystem />
          <ConceptRiskMatrix caption="Fig. — Asset criticality framework (consequence × likelihood), shown as a method illustration. No site data is plotted." />
        </div>
      );
  }
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const rv = new Set(p.review ?? []);
  const related = p.related.map((r) => getProject(r)).filter(Boolean) as Project[];
  const idx = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(idx + 1) % projects.length];
  const light = LIGHT_HERO.has(p.evidence);

  return (
    <article className={s.case} style={{ ["--signal" as string]: toneFor(p.slug), ["--tone" as string]: toneFor(p.slug) } as React.CSSProperties}>
      {/* ---------- hero ---------- */}
      <header className={`${s.hero} ${light ? "light" : ""}`}>
        <div className="frame">
          <nav aria-label="Breadcrumb" className={s.crumb}>
            <Link href="/work/">Work</Link> <span aria-hidden>/</span> <span>Sheet {p.sheet}</span>
          </nav>
          <div className={s.heroGrid}>
            <div>
              <p className={s.heroMeta}>
                <span>{p.unit}</span>
                {p.grade && <span>{p.grade}</span>}
                {p.year && <span>{p.year}</span>}
              </p>
              <h1 className={s.title}>{p.title}</h1>
              <p className={s.dek}>{p.dek}</p>
            </div>
            {p.evidence !== "pcp" && (
              <div className={s.heroGlyph} aria-hidden><ProjectGlyph kind={p.evidence} /></div>
            )}
          </div>
          {p.evidence === "pcp" && (
            <figure className={s.heroDrawing}>
              <PumpDrawing assembled balloons />
              <figcaption className="mono-sm dim">Progressive cavity pump, general arrangement, half-section. Illustrative, not to scale.</figcaption>
            </figure>
          )}
          <dl className={s.figs}>
            {p.keyFigures.map((f) => (
              <div key={f.label}><dd>{f.value}</dd><dt>{f.label}</dt></div>
            ))}
          </dl>
        </div>
      </header>

      {/* ---------- body ---------- */}
      <div className={`frame ${s.body}`}>
        <nav className={`glass ${s.toc}`} aria-label="Case study sections">
          <p className="mono-sm dim">Contents</p>
          <ol>
            {SECTIONS.map(([id, t], i) => (
              <li key={id}><a href={`#${id}`}><span>{String(i + 1).padStart(2, "0")}</span>{t}</a></li>
            ))}
          </ol>
          <a className={s.tocCta} href={site.resumeHref} download={site.resumeFileName}>Résumé PDF ↓</a>
        </nav>

        <div className={s.content}>
          <Sec id="overview" n={1} title="Project overview">
            <dl className={s.facts}>
              <div><dt>Classification</dt><dd>{p.kind}</dd></div>
              <div><dt>Unit</dt><dd>{p.unit}<ReviewFlag on={rv.has("unit")} /></dd></div>
              <div><dt>Disciplines</dt><dd>{p.domain.join(" · ")}</dd></div>
              <div><dt>Relevant pathways</dt><dd>{p.pathways.map((k) => <Link key={k} href={`/work/#${k}`} className="link-rule" style={{ marginRight: 12 }}>{pathways[k].short}</Link>)}</dd></div>
              <div><dt>Status</dt><dd>Academic work. Not implemented or validated in the field.</dd></div>
              <div><dt>Source</dt><dd>{p.source}<ReviewFlag on={!p.sourceSupplied} /></dd></div>
            </dl>
          </Sec>
          <Sec id="challenge" n={2} title="Engineering challenge" flag={rv.has("problem")}><p className={s.lead}>{p.problem}</p></Sec>
          <Sec id="context" n={3} title="Context and importance"><p>{p.whyItMatters}</p></Sec>
          <Sec id="objectives" n={4} title="Objectives"><ol className={s.num}>{p.objectives.map((x) => <li key={x}>{x}</li>)}</ol></Sec>
          <Sec id="contribution" n={5} title="My contribution" flag={rv.has("contribution")}>
            <p>{p.contribution}</p>
          </Sec>
          <Sec id="method" n={6} title="Methodology">
            {p.evidence === "pcp" ? <MethodFlow /> : null}
            <ul className={s.ticks}>{p.methods.map((x) => <li key={x}>{x}</li>)}</ul>
          </Sec>
          <Sec id="standards" n={7} title="Tools and standards">
            {p.evidence === "pcp" && <StandardsMap />}
            <ul className={s.stdList}>{p.standards.map((x) => <li key={x}>{x}</li>)}</ul>
            {p.software && <p className={s.sw}><span className="mono-sm dim">Software</span> {p.software.map((x) => <span key={x} className="tag">{x}</span>)}</p>}
          </Sec>
          <Sec id="analysis" n={8} title="Engineering analysis"><Analysis p={p} /></Sec>
          <Sec id="results" n={9} title="Results" flag={rv.has("findings")}>
            {p.evidence === "pcp" && <AggregateBars />}
            <ol className={s.findings}>{p.findings.map((x) => <li key={x}>{x}</li>)}</ol>
          </Sec>
          <Sec id="judgement" n={10} title="Engineering judgement" flag={rv.has("assumptions")}>
            <p className="mono-sm dim" style={{ marginBottom: 10 }}>Assumptions and trade-offs</p>
            <ul className={s.ticks}>{p.assumptions.map((x) => <li key={x}>{x}</li>)}</ul>
          </Sec>
          <Sec id="limitations" n={11} title="Limitations" flag={rv.has("limitations")}>
            <ul className={s.warn}>{p.limitations.map((x) => <li key={x}>{x}</li>)}</ul>
          </Sec>
          <Sec id="recommendations" n={12} title="Recommendations" flag={rv.has("industrial")}>
            <ul className={s.ticks}>{p.recommendations.map((x) => <li key={x}>{x}</li>)}</ul>
          </Sec>
          <Sec id="takeaways" n={13} title="On a real site, and what I learned" flag={rv.has("industrial")}>
            {(() => {
              const t = takeaways[p.slug];
              const real = t ? t.realSite : p.industrial.slice(0, 3);
              const learned = t ? t.learned : [p.lessons];
              return (
                <div className={s.takeaways}>
                  <div className={s.tkCard}>
                    <p className={s.tkHead}>On a real site, I would</p>
                    <ol className={s.tkList}>{real.map((x) => <li key={x}>{x}</li>)}</ol>
                  </div>
                  <div className={`${s.tkCard} ${s.tkLearned}`}>
                    <p className={s.tkHead}>What I learned</p>
                    <ol className={s.tkList}>{learned.map((x) => <li key={x}>{x}</li>)}</ol>
                  </div>
                </div>
              );
            })()}
          </Sec>
          <Sec id="evidence" n={14} title="Technical evidence">
            {p.figures && p.figures.length > 0 && (
              <div style={{ marginBottom: 28 }}>
                <p className="mono-sm dim" style={{ marginBottom: 12 }}>Figures from the submitted report</p>
                <Gallery items={p.figures} />
              </div>
            )}
            <ul className={s.docs}>
              <li><span>{p.source}</span><span className="mono-sm dim">{p.sourceSupplied ? "Available on request" : "Pending"}</span></li>
              {p.evidence === "pcp" && <li><span>Presentation and defence slides (16 slides)</span><span className="mono-sm dim">Available on request</span></li>}
              <li><span>Charts and tables on this page</span><span className="mono-sm dim">Redrawn from the report's own data</span></li>
            </ul>
            <p style={{ marginTop: 18 }}>
              <a className="btn btn--ghost" href={`mailto:${site.email}?subject=${encodeURIComponent(`Report request: ${p.title}`)}`}>
                Request the full report <span className="arrow" aria-hidden>→</span>
              </a>
            </p>
          </Sec>
          <Sec id="related" n={15} title="Related work">
            <ul className={s.related}>
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/work/${r.slug}/`}>
                    <span className="mono-sm dim">{r.sheet} · {r.unit}</span>
                    <span className={s.relT}>{r.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Sec>

          <Reveal className={s.next}>
            <Link href={`/work/${next.slug}/`}>
              <span className="mono-sm dim">Next sheet · {next.sheet}</span>
              <span className={s.nextT}>{next.title} <span aria-hidden>→</span></span>
            </Link>
          </Reveal>
        </div>
      </div>
    </article>
  );
}
