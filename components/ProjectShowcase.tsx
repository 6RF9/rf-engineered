"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/content/projects";
import { PumpDrawing } from "./PumpDrawing";
import { ProjectGlyph } from "./charts";
import { toneFor } from "@/content/palette";
import s from "./ProjectShowcase.module.css";

/** Cover visuals: real report figures where they read well, a figure card otherwise. */
type Cover = { src: string; kind: "diagram" | "photo" } | "pump" | "figures";
/** Covers: the real figures from each report. Diagrams sit on tinted paper and multiply into it; photos bleed to the edge. */
const COVER: Record<string, Cover> = {
  "progressive-cavity-pump-risk-assessment": "pump",
  "welded-connection-fatigue-audit": { src: "/showcase/welded-connection-fatigue-audit.jpg", kind: "photo" },
  "green-ammonia-hazop": { src: "/evidence/ammonia/pid.png", kind: "diagram" },
  "lean-six-sigma-dmaic": { src: "/showcase/lean-six-sigma-dmaic.jpg", kind: "diagram" },
  "logistics-cold-chain-network-design": { src: "/showcase/logistics-cold-chain-network-design.jpg", kind: "diagram" },
  "pickanjinnie-air-quality-assessment": { src: "/showcase/pickanjinnie-air-quality-assessment.jpg", kind: "diagram" },
  "solar-pv-inverter-reliability": { src: "/showcase/solar-pv-inverter-reliability.jpg", kind: "diagram" },
  "solar-farm-environmental-impact-assessment": { src: "/showcase/solar-farm-environmental-impact-assessment.jpg", kind: "photo" },
  "cross-river-rail-project-team-management": "figures",
  "hvac-system-design": "figures",
};

function PumpCover() {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) { setOn(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <div ref={ref} className={s.pump}><PumpDrawing assembled={on} balloons /></div>;
}

function FiguresCover({ p }: { p: Project }) {
  return (
    <div className={s.figCover}>
      <div className={s.figGlyph} aria-hidden><ProjectGlyph kind={p.evidence} /></div>
      <dl className={s.figList}>
        {p.keyFigures.map((f) => (
          <div key={f.label}><dd>{f.value}</dd><dt>{f.label}</dt></div>
        ))}
      </dl>
    </div>
  );
}

export function ProjectShowcase({ items, startIndex = 0 }: { items: Project[]; startIndex?: number }) {
  return (
    <div className={s.stack}>
      {items.map((p, i) => {
        const cover = COVER[p.slug] ?? "figures";
        const tone = toneFor(p.slug, i);
                return (
          <article key={p.slug} className={s.card} aria-labelledby={`sc-${p.slug}`}
            style={{ ["--tone" as string]: tone, ["--i" as string]: i } as React.CSSProperties}>
            <div className={s.copy}>
              <p className={s.kicker}>
                <span className={s.num}>{String(startIndex + i + 1).padStart(2, "0")}</span>
                <span>{p.domain[0]}</span>
                <span className={s.dot} aria-hidden>·</span>
                <span>{p.unit.split(" · ")[0]}</span>
              </p>
              <h3 id={`sc-${p.slug}`} className={s.title}>{p.title}</h3>
              <p className={s.dek}>{p.dek}</p>
              <div className={s.chips}>
                {p.grade && <span className={`${s.chip} ${s.chipSolid}`}>{p.grade}</span>}
                {p.year && <span className={s.chip}>{p.year}</span>}
              </div>
              <div className={s.ctas}>
                <Link href={`/work/${p.slug}/`} className={s.cta}>View case study <span className={s.ctaDot} aria-hidden>→</span></Link>
                {p.evidence === "pcp" && <Link href="/reliability-lab/" className={s.ctaGhost}>Open the Lab</Link>}
              </div>
            </div>
            <Link href={`/work/${p.slug}/`} className={`${s.media} ${typeof cover === "object" && cover.kind === "photo" ? s.mediaPhoto : s.mediaPaper}`} aria-label={`${p.title}: view case study`} tabIndex={-1}>
              {cover === "pump" ? <PumpCover /> : cover === "figures" ? <FiguresCover p={p} /> : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={cover.src} alt="" loading="eager" decoding="async" />
              )}
              <span className={s.figTag}>{p.keyFigures[0].value} <em>{p.keyFigures[0].label}</em></span>
            </Link>
          </article>
        );
      })}
    </div>
  );
}
