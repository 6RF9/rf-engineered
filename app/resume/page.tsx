import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { education, experience, software, standards, tickets, skills } from "@/content/profile";
import { resumeSummary, resumeProjects, resumeAlso } from "@/content/resume";
import { PrintButton } from "@/components/ProfileTools";
import { Monogram } from "@/components/Monogram";
import s from "./resume.module.css";

export const metadata: Metadata = {
  title: "Résumé",
  description: "Master résumé of Raynier Rohit Fernando: graduate mechanical engineer, reliability and maintenance. Master of Professional Engineering, QUT 2026. Brisbane, full Australian work rights.",
};

export default function Resume() {
  return (
    <div className={s.page}>
      <div className="frame no-print"><div className={`glass ${s.bar}`}>
        <p className="label" style={{ margin: 0 }}><b>Sheet 04</b> — Master résumé</p>
        <div className={s.actions}>
          <a className="btn" href={site.resumeHref} download={site.resumeFileName}>Designed PDF <span className="arrow" aria-hidden>↓</span></a>
          <a className="btn btn--ghost" href="/Raynier%20Fernando%20Resume%20-%20ATS.pdf" download="Raynier Fernando Resume - ATS.pdf">ATS PDF <span className="arrow" aria-hidden>↓</span></a>
          <a className="btn btn--ghost" href="/Raynier%20Fernando%20Resume%20-%20ATS.docx" download="Raynier Fernando Resume - ATS.docx">ATS Word <span className="arrow" aria-hidden>↓</span></a>
          <PrintButton />
        </div>
      </div></div>

      <article className={`light ${s.sheet}`} aria-label="Résumé">
        <header className={s.head}>
          <div className={s.mark}><Monogram size={46} title="" /></div>
          <div>
            <h1 className={s.name}>Raynier Rohit Fernando</h1>
            <p className={s.role}>Graduate Mechanical Engineer · Reliability, maintenance &amp; asset management</p>
            <p className={s.contact}>
              <span>{site.location}</span>
              <span>{site.workRights}</span>
              <span>Open to FIFO / DIDO &amp; relocation</span>
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <a href={site.linkedin} target="_blank" rel="noopener">{site.linkedinLabel}</a>
              {site.showPhone && <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>}
            </p>
          </div>
        </header>

        <section className={s.sec}>
          <h2><span>01</span>Profile</h2>
          <p>{resumeSummary}</p>
        </section>

        <section className={s.sec}>
          <h2><span>02</span>Education</h2>
          {education.map((e) => (
            <div key={e.award} className={s.entry}>
              <div className={s.row}><h3>{e.award}</h3><span className={s.date}>{e.dates}</span></div>
              <p className={s.meta}>{e.institution}</p>
              <p>{e.detail}</p>
            </div>
          ))}
        </section>

        <section className={s.sec}>
          <h2><span>03</span>Engineering projects</h2>
          {resumeProjects.map((p) => (
            <div key={p.title} className={s.entry}>
              <div className={s.row}>
                <h3>{p.slug ? <Link href={`/work/${p.slug}/`}>{p.title}</Link> : p.title}</h3>
              </div>
              <p className={s.meta}>{p.meta}</p>
              <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
          <p className={s.also}><b>Also:</b> {resumeAlso}</p>
        </section>

        <section className={s.sec}>
          <h2><span>04</span>Experience</h2>
          {experience.map((x) => (
            <div key={x.id} className={s.entry}>
              <div className={s.row}><h3>{x.role}</h3><span className={s.date}>{x.dates}</span></div>
              <p className={s.meta}>{x.org} · {x.place}</p>
              {x.relevance === "engineering" && <ul>{x.points.map((p) => <li key={p}>{p}</li>)}</ul>}
            </div>
          ))}
        </section>

        <section className={s.sec}>
          <h2><span>05</span>Skills, standards &amp; credentials</h2>
          <dl className={s.skills}>
            {skills.map((g) => (
              <div key={g.group}><dt>{g.group}</dt><dd>{g.items.map((i) => i.name).join(", ")}</dd></div>
            ))}
            <div><dt>Software</dt><dd>{software.map((x) => x.name + (x.note ? ` (${x.note})` : "")).join(", ")}</dd></div>
            <div><dt>Standards applied</dt><dd>{standards.join(", ")}</dd></div>
            <div><dt>Licences &amp; tickets</dt><dd>{tickets.join(" · ")}</dd></div>
          </dl>
        </section>

        <footer className={s.foot}>
          <span>RF / ENGINEERED: {site.philosophy}</span>
          {!site.url.includes(".example") && <span>Full case studies: {site.url.replace("https://", "")}</span>}
        </footer>
      </article>
    </div>
  );
}
