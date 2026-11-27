"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { projects, pathways, otherWork, type Pathway } from "@/content/projects";
import { ProjectShowcase } from "./ProjectShowcase";
import s from "./WorkIndex.module.css";

type Filter = "all" | Pathway;

export function WorkIndex() {
  const [filter, setFilter] = useState<Filter>("all");
  useEffect(() => {
    const read = () => {
      const h = window.location.hash.slice(1) as Filter;
      setFilter(h in pathways ? h : "all");
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  const choose = (f: Filter) => {
    setFilter(f);
    history.replaceState(null, "", f === "all" ? window.location.pathname : `#${f}`);
  };
  const list = filter === "all" ? projects : projects.filter((p) => p.pathways.includes(filter));

  return (
    <>
      <div className={`glass ${s.filters}`} role="group" aria-label="Filter by career pathway">
        <span className="mono-sm dim">Pathway</span>
        {(["all", ...Object.keys(pathways)] as Filter[]).map((f) => (
          <button key={f} type="button" aria-pressed={filter === f} onClick={() => choose(f)}>
            {f === "all" ? "All work" : pathways[f].short}
          </button>
        ))}
      </div>
      {filter !== "all" && (
        <p className={s.emph}>
          <span className="mono-sm dim">Emphasis for this pathway</span>
          {pathways[filter].emphasis.join(" · ")}
        </p>
      )}

      <div aria-live="polite"><ProjectShowcase items={list} /></div>

      <section className={s.other} aria-labelledby="other-h">
        <p className="label" id="other-h"><b>01.11</b> — Other work</p>
        <ul>
          {otherWork.map((o) => (
            <li key={o.title}>
              <span className="mono-sm dim">{o.unit}</span>
              <span className={s.oT}>{o.title}</span>
              <span className={s.oD}>{o.detail}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
