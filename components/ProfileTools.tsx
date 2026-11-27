"use client";
import Link from "next/link";
import { useState } from "react";
import { skills } from "@/content/profile";
import { projects } from "@/content/projects";
import s from "@/app/profile/profile.module.css";

export function PrintButton() {
  return (
    <button type="button" className="btn btn--ghost" onClick={() => window.print()}>
      Print résumé view <span className="arrow" aria-hidden>⎙</span>
    </button>
  );
}

const label = (id: string) => (id === "teja" ? "Mechanical Engineer Trainee, Teja Drilling (2023)" : projects.find((p) => p.slug === id)?.title ?? id);
const href = (id: string) => (id === "teja" ? "#experience" : `/work/${id}/`);

/** Select a competency to see the evidence behind it. */
export function SkillExplorer() {
  const all = skills.flatMap((g) => g.items.map((i) => ({ ...i, group: g.group })));
  const [sel, setSel] = useState(all[0].name);
  const item = all.find((i) => i.name === sel)!;
  return (
    <div className={`${s.explorer} no-print`}>
      <div className={s.chips} role="group" aria-label="Competencies">
        {skills.map((g) => (
          <div key={g.group} className={s.chipGroup}>
            <span className="mono-sm dim">{g.group}</span>
            <div>
              {g.items.map((i) => (
                <button key={i.name} type="button" aria-pressed={sel === i.name} onClick={() => setSel(i.name)}>{i.name}</button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className={`glass ${s.evidence}`} aria-live="polite">
        <span className="mono-sm dim">Evidence for</span>
        <h3>{item.name}</h3>
        <ul>
          {item.evidence.map((e) => (
            <li key={e}><Link href={href(e)}>{label(e)} <span aria-hidden>→</span></Link></li>
          ))}
        </ul>
      </div>
    </div>
  );
}
